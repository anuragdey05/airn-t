import { useEffect, useRef, useState } from "react";
import { Dialog } from "./components/Dialog";
import { CityEdition } from "./components/CityEdition";
import { LocationGlobe } from "./components/LocationGlobe";
import { EditionSearch } from "./components/EditionSearch";
import { EditionShare } from "./components/EditionShare";
import {
  ExploreEdition,
  destinations,
  type Page,
} from "./components/ExploreEdition";
import {
  detectUserLocation,
  fetchAirQualityByCityName,
  fetchAirQualityForCoords,
  getPackPriceForCountry,
  type CityAirQualityData,
} from "./lib/aqiService";
import {
  ACADEMIC_CITATIONS,
  ACTIVITY_LEVELS,
  calculateCigaretteEconomics,
  type ActivityLevel,
  pm25ToUsAqi,
} from "./lib/economics";
import { safeStorage } from "./lib/safeStorage";
import {
  activities,
  defaults,
  describeProfile,
  editionUrl,
  readProfile,
} from "./lib/profile";
import "./paper.css";

const tokenKey = "aqi_to_cig_waqi_token";
const params = () => new URLSearchParams(location.search);
function route(): Page {
  const key = params().get("tab") ?? "";
  return ["pack", "explore", "science", ...Object.keys(destinations)].includes(
    key,
  )
    ? (key as Page)
    : "pack";
}
const paperNotes = [
  "Berkeley Earth gives the rough conversion used here: 22 µg/m³ of daily PM2.5 per cigarette equivalent. The app applies its own exposure adjustment first.",
  "Pope and colleagues studied the shape of the cardiovascular exposure–response relationship. The economics screen uses an illustrative curve inspired by that shape.",
  "Prospect theory describes decisions relative to a reference point. The economics screen uses the current exposure as its reference for an added cigarette.",
  "Becker and Murphy model how consumption over time affects utility. The app borrows that idea for the craving control. Its index and coefficients are illustrative.",
];
const paperTitles = [
  "Air pollution and cigarette equivalence",
  "Cardiovascular mortality and particulate exposure",
  "Prospect theory",
  "A theory of rational addiction",
];

export default function App() {
  const [phase, setPhase] = useState<
    "welcome" | "loading" | "located" | "closed" | "opening" | "ready"
  >("welcome");
  const [city, setCity] = useState<CityAirQualityData | null>(null),
    [page, setPage] = useState<Page>(route);
  const [profile, setProfile] = useState(() => readProfile(params())),
    [craving, setCraving] = useState(55),
    [priceOverride, setPriceOverride] = useState<number | null>(null);
  const [modal, setModal] = useState<"" | "city" | "exposure" | "share">(""),
    [error, setError] = useState(""),
    [modelOpen, setModelOpen] = useState(false),
    [sourcesOpen, setSourcesOpen] = useState(false);
  const [token, setToken] = useState(() => safeStorage.get(tokenKey) ?? ""),
    [draft, setDraft] = useState(token),
    [simulation, setSimulation] = useState<number | null>(null);
  const request = useRef(0);
  const currentCity = useRef("");
  async function load(
    loader: () => Promise<CityAirQualityData | null>,
    destination: Page = "pack",
    keepEditionOnFailure = false,
  ) {
    const id = ++request.current;
    setError("");
    if (!keepEditionOnFailure) {
      setCity(null);
      setSimulation(null);
    }
    setPhase("loading");
    setModal("");
    setPage(destination);
    try {
      const result = await loader();
      if (id !== request.current) return;
      if (!result) throw Error("City unavailable. Choose another city.");
      currentCity.current = result.city;
      setCity(result);
      setSimulation(null);
      setPhase("located");
    } catch (e) {
      if (id === request.current) {
        setError(
          e instanceof Error
            ? e.message
            : "Location unavailable. Choose a city.",
        );
        setPhase(keepEditionOnFailure ? "ready" : "welcome");
      }
    }
  }
  useEffect(() => {
    const shared = params().get("city");
    if (shared)
      void load(() => fetchAirQualityByCityName(shared, token), route());
    const back = () => {
      const next = params().get("city");
      setProfile(readProfile(params()));
      if (next && next !== currentCity.current) {
        void load(
          () =>
            fetchAirQualityByCityName(next, safeStorage.get(tokenKey) ?? ""),
          route(),
        );
      } else setPage(route());
    };
    window.addEventListener("popstate", back);
    return () => {
      request.current++;
      window.removeEventListener("popstate", back);
    };
  }, []);
  useEffect(() => {
    if (phase !== "located" && phase !== "opening") return;
    const timer = setTimeout(
      () => setPhase(phase === "located" ? "closed" : "ready"),
      matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : phase === "located"
          ? 1080
          : 1450,
    );
    return () => clearTimeout(timer);
  }, [phase]);
  useEffect(() => {
    if (city && phase === "ready") {
      history.replaceState(
        { resolvedCity: city.city },
        "",
        editionUrl(city.city, profile, page),
      );
      document.title =
        city.city +
        " · " +
        (page === "pack"
          ? "Your air"
          : page === "science"
            ? "The science"
            : page === "explore"
              ? "Explore"
              : destinations[page]) +
        " · airn’t";
    }
  }, [city, profile, page, phase]);
  function go(next: Page) {
    if (!city) return;
    setSourcesOpen(false);
    setModelOpen(false);
    if (next !== page)
      history.pushState(
        { resolvedCity: city.city },
        "",
        editionUrl(city.city, profile, next),
      );
    setPage(next);
    window.scrollTo(0, 0);
  }
  const packPrice = priceOverride ?? getPackPriceForCountry(city?.countryCode);
  const reading =
    simulation !== null && city
      ? {
          ...city,
          pm25: simulation,
          usAqi: pm25ToUsAqi(simulation),
          source: "Manual Simulator" as const,
        }
      : city;
  const econ = calculateCigaretteEconomics({
      ...profile,
      baselineCravingUtility: craving,
      pm25: reading?.pm25 ?? 0,
    }),
    count = econ.effectiveCigsPerDay;
  const enter =
    phase === "welcome" || phase === "loading" || phase === "located";
  const station = reading?.stationName ? " · " + reading.stationName : "";
  return (
    <div className="paper-app">
      <header className="mast">
        <span className="brand">
          airn’t<span>.</span>
        </span>
        {city && phase === "ready" ? (
          <button onClick={() => setModal("city")}>{city.city} ⇄</button>
        ) : (
          <span>City edition</span>
        )}
      </header>
      <main>
        {enter ? (
          <section className="entry">
            <LocationGlobe
              target={phase === "located" && city ? city : undefined}
              moving={phase === "loading"}
            />
            <div aria-live="polite">
              <h1>
                {phase === "welcome"
                  ? "What’s in your air?"
                  : phase === "located"
                    ? city?.city
                    : "Finding your edition…"}
              </h1>
              <p>
                {phase === "welcome"
                  ? "Use your location to turn the air around you into a cigarette equivalent."
                  : phase === "located"
                    ? city?.country
                    : "Locating your city and its air reading."}
              </p>
              {error && <p role="alert">{error}</p>}
            </div>
            {phase === "welcome" && (
              <button
                className="primary"
                onClick={() => load(() => detectUserLocation(token))}
              >
                Use my location <span>↗</span>
              </button>
            )}
            <button
              className="text-link"
              onClick={() => {
                if (phase !== "welcome") {
                  request.current++;
                  setCity(null);
                  setPhase("welcome");
                }
                setModal("city");
              }}
            >
              Choose a city instead
            </button>
            {phase === "welcome" && (
              <a className="text-link faq-link" href="/faq/">
                How it works &amp; FAQ
              </a>
            )}
          </section>
        ) : (
          city &&
          reading &&
          (phase !== "ready" || page === "pack" ? (
            <section className="your-air">
              <CityEdition
                city={city.city}
                country={city.country}
                count={count}
                aqi={reading.usAqi}
                open={phase === "opening" || phase === "ready"}
                onOpen={() => {
                  if (phase === "closed") setPhase("opening");
                }}
              />
              <div className="reading" aria-live="polite">
                {phase !== "ready" ? (
                  <>
                    <h1>
                      {city.city}
                      {city.country ? ", " + city.country : ""}
                    </h1>
                    <button
                      className="text-link"
                      disabled={phase === "opening"}
                      onClick={() => setPhase("opening")}
                    >
                      {phase === "opening"
                        ? "Opening…"
                        : "Tap to open your edition"}
                    </button>
                  </>
                ) : (
                  <>
                    <h1>
                      ≈ {count.toFixed(1)}{" "}
                      <span>cigarette equivalents / day</span>
                    </h1>
                    <p>{describeProfile(profile)}</p>
                    <small>
                      {reading.source === "Reference estimate"
                        ? "Reference estimate · live reading unavailable"
                        : reading.source === "Manual Simulator"
                          ? "Simulated reading"
                          : reading.source}{" "}
                    </small>
                    <div className="actions">
                      <button onClick={() => setModal("exposure")}>
                        Adjust exposure
                      </button>
                      <button onClick={() => setModal("share")}>
                        Share edition ↗
                      </button>
                    </div>
                    {error && <p role="alert">{error}</p>}
                    <div className="minor">
                      <button onClick={() => setPhase("closed")}>Replay</button>
                    </div>
                  </>
                )}
              </div>
            </section>
          ) : page === "science" ? (
            <section className="page">
              <h1>The science</h1>
              <p>
                How the air in {city.city} becomes a daily cigarette equivalent.
              </p>
              <details>
                <summary>Your calculation</summary>
                <p>
                  {reading.pm25.toFixed(1)} µg/m³ PM2.5 × your exposure
                  weighting = {econ.effectivePm25.toFixed(1)} µg/m³. Divide by
                  22 for approximately {count.toFixed(2)} equivalents/day.
                </p>
                <p>{describeProfile(profile)}</p>
                <button onClick={() => setModal("exposure")}>
                  Adjust exposure
                </button>
              </details>
              <details>
                <summary>Inputs and assumptions</summary>
                <p>
                  {reading.source}
                  {station} · retrieved {reading.updatedAt}. The calculation
                  uses a trailing daily mean when available. A station override
                  uses a current station estimate.
                </p>
                <p>
                  Outdoor hours use an activity multiplier of{" "}
                  {ACTIVITY_LEVELS[profile.activityLevel].ventilationMultiplier}
                  . Indoor hours use {profile.indoorPurifier ? "15%" : "55%"} of
                  outdoor PM2.5. These are model assumptions. Individual
                  exposure varies.
                </p>
                <p>
                  Weather can influence the underlying air model. This
                  calculator has no separate weather adjustment.
                </p>
              </details>
              <details open={modelOpen} onToggle={(e) => setModelOpen(e.currentTarget.open)}>
                <summary>How the smoking model works</summary>
                <p>
                  The app combines your air exposure, the modeled change from one
                  extra cigarette, and the craving setting into a satirical score
                  from 0 to 100. The verdict uses the original thresholds: below
                  35 is low temptation, 35–59 is borderline, and 60 or above is
                  higher temptation. These thresholds are app choices.
                </p>
                <p>
                  The comparison uses the increase in the app’s fitted relative-risk
                  curve at two baselines: zero exposure and your current cigarette
                  equivalents. Pope and colleagues studied population-level outcomes.
                </p>
                <details>
                  <summary>Equations and model assumptions</summary>
                  <p>
                    For C cigarette equivalents per day, the app uses
                    RR(C) = 1 + 0.26 × ((C + 0.15)^0.42 − 0.15^0.42).
                    The bars show RR(C + 1) − RR(C) at C = 0 and at your
                    current estimate. The coefficients belong to the app’s fitted curve.
                  </p>
                  <p>
                    The score weights the risk increment relative to zero
                    exposure at 65% and the salience of an added cigarette at
                    35%. It combines that deterrence with the craving setting
                    through a logistic function.
                  </p>
                </details>
                <button onClick={() => setSourcesOpen(true)}>Show research sources ↓</button>
                <button onClick={() => go("economics")}>
                  Explore the model →
                </button>
              </details>
              <details open={sourcesOpen} onToggle={(e) => setSourcesOpen(e.currentTarget.open)}>
                <summary>Research and model documentation</summary>
                {ACADEMIC_CITATIONS.map((paper, i) => (
                  <details key={paper.id}>
                    <summary>
                      {paperTitles[i]} · {paper.year}
                    </summary>
                    <p>{paper.authors}</p>
                    <p>{paperNotes[i]}</p>
                    <a href={paper.doiOrUrl} target="_blank" rel="noreferrer">
                      Read original source ↗
                    </a>
                  </details>
                ))}
              </details>
              <details>
                <summary>Air-quality data and settings</summary>
                <p>
                  Global air-quality estimates come from Copernicus CAMS via
                  Open-Meteo. Reference estimates appear when live data is
                  unavailable.
                </p>
                <a
                  href="https://open-meteo.com/en/docs/air-quality-api"
                  target="_blank"
                  rel="noreferrer"
                >
                  API documentation ↗
                </a>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    safeStorage.set(tokenKey, draft.trim());
                    setToken(draft.trim());
                    void load(
                      () =>
                        fetchAirQualityForCoords({
                          ...city,
                          waqiToken: draft.trim(),
                          fallbackPm25: city.pm25,
                        }),
                      "science",
                    );
                  }}
                >
                  <label>
                    Optional WAQI station token
                    <input
                      type="password"
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                    />
                  </label>
                  <button>Save and refresh</button>
                </form>
                <label>
                  Simulate PM2.5 (µg/m³)
                  <input
                    type="number"
                    min="0"
                    max="1000"
                    placeholder={String(city.pm25)}
                    value={simulation ?? ""}
                    onChange={(e) =>
                      setSimulation(
                        e.target.value === ""
                          ? null
                          : Math.min(1000, Math.max(0, +e.target.value)),
                      )
                    }
                  />
                </label>
                {simulation !== null && (
                  <button onClick={() => setSimulation(null)}>
                    Restore city reading
                  </button>
                )}
              </details>
            </section>
          ) : (
            <ExploreEdition
              page={page}
              go={go}
              city={reading}
              profile={profile}
              price={packPrice}
              customPrice={priceOverride !== null}
              setPrice={setPriceOverride}
              adjustExposure={() => setModal("exposure")}
              explainModel={() => {
                go("science");
                setModelOpen(true);
                setSourcesOpen(true);
              }}
              craving={craving}
              setCraving={setCraving}
              token={token}
              useCity={(c) => load(async () => c)}
            />
          ))
        )}
      </main>
      {phase === "ready" && (
        <nav aria-label="Main navigation">
          {(["pack", "explore", "science"] as const).map((id, i) => (
            <button
              key={id}
              aria-current={
                id === page || (id === "explore" && page in destinations)
                  ? "page"
                  : undefined
              }
              onClick={() => go(id)}
            >
              {["Your air", "Explore", "The science"][i]}
            </button>
          ))}
        </nav>
      )}
      {modal === "city" && (
        <Dialog open sheet onClose={() => setModal("")} label="Choose a city">
          <div className="sheet">
            <header>
              <h2>Choose a city</h2>
              <button aria-label="Close" onClick={() => setModal("")}>
                ×
              </button>
            </header>
            <button
              className="text-link"
              onClick={() => load(() => detectUserLocation(token), "pack", phase === "ready")}
            >
              Use my location
            </button>
            <EditionSearch
              onSelect={(p, fallbackPm25) =>
                load(() =>
                  fetchAirQualityForCoords({
                    city: p.name,
                    country: p.country,
                    countryCode: p.country_code,
                    region: p.admin1,
                    latitude: p.latitude,
                    longitude: p.longitude,
                    waqiToken: token,
                    fallbackPm25,
                  }),
                )
              }
            />
          </div>
        </Dialog>
      )}
      {modal === "exposure" && (
        <Dialog open sheet onClose={() => setModal("")} label="Adjust exposure">
          <div className="sheet">
            <header>
              <h2>Adjust exposure</h2>
              <button onClick={() => setModal("")}>Done</button>
            </header>
            <label>
              Hours outside · {profile.hoursOutdoors}h
              <input
                type="range"
                min="0"
                max="24"
                value={profile.hoursOutdoors}
                onChange={(e) =>
                  setProfile({ ...profile, hoursOutdoors: +e.target.value })
                }
              />
            </label>
            <label>
              Outdoor activity
              <select
                value={profile.activityLevel}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    activityLevel: e.target.value as ActivityLevel,
                  })
                }
              >
                {Object.entries(activities).map(([id, name]) => (
                  <option value={id} key={id}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={profile.indoorPurifier}
                onChange={(e) =>
                  setProfile({ ...profile, indoorPurifier: e.target.checked })
                }
              />{" "}
              Indoor air purifier
            </label>
            <small>Applies during the hours you spend inside.</small>
            <p aria-live="polite">≈ {count.toFixed(1)} equivalents / day</p>
            <button onClick={() => setProfile(defaults)}>
              Reset to defaults
            </button>
          </div>
        </Dialog>
      )}
      {modal === "share" && reading && (
        <EditionShare
          city={reading}
          count={count}
          price={packPrice}
          profile={profile}
          onClose={() => setModal("")}
        />
      )}
    </div>
  );
}
