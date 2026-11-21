import { useEffect, useRef, useState } from "react";
import { EditionSearch } from "./EditionSearch";
import {
  fetchGlobalBenchmarksLive,
  fetchAirQualityForCoords,
  type CityAirQualityData,
  type GeocodingResult,
} from "../lib/aqiService";
import { calculateCigaretteEconomics } from "../lib/economics";
import { describeProfile, type Profile } from "../lib/profile";

export const destinations = {
  compare: "Compare cities",
  rankings: "Global rankings",
  trends: "Exposure trends",
  costs: "Cigarette costs",
  economics: "Smoking economics",
};
const destinationDescriptions: Record<keyof typeof destinations, string> = {
  compare: "Compare daily exposure in two cities using the same assumptions.",
  rankings: "See how benchmark cities rank by fine-particle pollution.",
  trends: "See recent exposure estimates and the forecast for your city.",
  costs: "Put a pack-price equivalent on a week, month, or year of exposure.",
  economics: "See what one more cigarette adds and how the model scores the temptation.",
};
export type Page = "pack" | "science" | "explore" | keyof typeof destinations;
const usd = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });
type Props = {
  page: Page;
  go: (page: Page) => void;
  city: CityAirQualityData;
  profile: Profile;
  price: number;
  customPrice: boolean;
  setPrice: (price: number | null) => void;
  adjustExposure: () => void;
  explainModel: () => void;
  craving: number;
  setCraving: (v: number) => void;
  token: string;
  useCity: (city: CityAirQualityData) => void;
};
export function ExploreEdition({
  page,
  go,
  city,
  profile,
  price,
  customPrice,
  setPrice,
  adjustExposure,
  explainModel,
  craving,
  setCraving,
  token,
  useCity,
}: Props) {
  const [other, setOther] = useState<CityAirQualityData | null>(null),
    [busy, setBusy] = useState(""),
    [swap, setSwap] = useState(false);
  const [ranks, setRanks] = useState<
    Awaited<ReturnType<typeof fetchGlobalBenchmarksLive>>
  >([]);
  const [period, setPeriod] = useState("Month"),
    [editing, setEditing] = useState(false),
    [draft, setDraft] = useState(""),
    [err, setErr] = useState("");
  const [day, setDay] = useState(""),
    [extra, setExtra] = useState(false);
  const request = useRef(0);
  useEffect(() => {
    let active = true;
    if (page === "rankings")
      fetchGlobalBenchmarksLive().then((rows) => {
        if (active) setRanks(rows.sort((a, b) => b.livePm25 - a.livePm25));
      });
    return () => {
      active = false;
      request.current++;
      setBusy("");
    };
  }, [page]);
  const calc = (pm25: number) =>
    calculateCigaretteEconomics({
      ...profile,
      pm25,
      baselineCravingUtility: craving,
    });
  const econ = calc(city.pm25),
    equiv = econ.effectiveCigsPerDay;
  const days = period === "Week" ? 7 : period === "Month" ? 30.44 : 365;
  async function choose(p: GeocodingResult, fallbackPm25?: number) {
    const id = ++request.current;
    setBusy("Looking up " + p.name + "…");
    try {
      const data = await fetchAirQualityForCoords({
        city: p.name,
        country: p.country,
        region: p.admin1,
        countryCode: p.country_code,
        latitude: p.latitude,
        longitude: p.longitude,
        waqiToken: token,
        fallbackPm25,
      });
      if (id === request.current) {
        setOther(data);
        setSwap(false);
        setBusy("");
      }
    } catch {
      if (id === request.current) setBusy("City unavailable. Try another.");
    }
  }
  const timeline = city.dailyTimeline,
    selected =
      timeline.find((d) => d.date === day) ??
      timeline.find((d) => d.label === "Today") ??
      timeline[0];
  const peak = Math.max(
    1,
    ...timeline.map((d) => calc(d.pm25Avg).effectiveCigsPerDay),
  );
  const pair = other ? (swap ? [other, city] : [city, other]) : [city];
  const difference = other
    ? Number((calc(pair[1].pm25).effectiveCigsPerDay - calc(pair[0].pm25).effectiveCigsPerDay).toFixed(2))
    : 0;
  const temptation = econ.smokingPropensityPct;
  const verdict = temptation >= 60
    ? '“Might as well light up?”'
    : temptation >= 35 ? "The model is on the fence" : "Low temptation";
  return (
    <section className="page">
      {page !== "explore" && (
        <button className="back" onClick={() => go("explore")}>
          ← Explore
        </button>
      )}
      <h1>
        {page === "explore"
          ? "Explore"
          : destinations[page as keyof typeof destinations]}
      </h1>
      {page === "explore" &&
        (Object.keys(destinations) as (keyof typeof destinations)[]).map((id) => (
          <button className="row explore-row" key={id} onClick={() => go(id)}>
            <span>
              <span>{destinations[id]}</span>
              <small>{destinationDescriptions[id]}</small>
            </span>
            <span aria-hidden="true">↗</span>
          </button>
        ))}
      {page === "compare" && (
        <>
          <p>{describeProfile(profile)} in both cities.</p>
          {pair.map((c, i) => (
            <div className="comparison" key={i}>
              <h2>{c.city}</h2>
              <strong>
                {calc(c.pm25).effectiveCigsPerDay.toFixed(1)}
              </strong>{" "}
              equivalents / day<small>{c.source}</small>
            </div>
          ))}
          {other && (
            <>
              <p>
                {difference === 0
                  ? `${pair[0].city} and ${pair[1].city} have the same estimated daily exposure at this precision.`
                  : `${pair[1].city} is ${Math.abs(difference).toFixed(2)} equivalents/day ${difference > 0 ? "higher" : "lower"} than ${pair[0].city}.`}
              </p>
              <button onClick={() => setSwap(!swap)}>Swap order ⇄</button>
              <details>
                <summary>Cost and model details</summary>
                {pair.map((c, i) => (
                  <p key={i}>
                    {c.city} · {usd(calc(c.pm25).packsPerYear * price)} per year
                    at {usd(price)}/pack · model index{" "}
                    {calc(c.pm25).smokingPropensityPct.toFixed(0)}/100.
                  </p>
                ))}
              </details>
            </>
          )}
          <h2>{other ? "Change comparison city" : "Choose a second city"}</h2>
          <EditionSearch onSelect={choose} />
          <p role="status">{busy}</p>
        </>
      )}
      {page === "rankings" && (
        <>
          <p>Benchmark cities by ambient PM2.5, in µg/m³.</p>
          {!ranks.length && <p>Loading cities…</p>}
          {ranks.map((s) => (
            <button
              className="row"
              key={s.id}
              onClick={async () => {
                const id = ++request.current;
                setBusy("Opening " + s.city + "…");
                const data = await fetchAirQualityForCoords({
                  ...s,
                  waqiToken: token,
                });
                if (id === request.current) useCity(data);
              }}
            >
              {s.city}
              <small>
                {s.livePm25.toFixed(1)} · {s.isReference ? "reference" : "CAMS"}
              </small>
            </button>
          ))}
          <p role="status">{busy}</p>
        </>
      )}
      {page === "costs" && (
        <>
          <p>
            {city.city} · {city.source}
          </p>
          <button onClick={adjustExposure}>Adjust exposure</button>
          <div className="seg">
            {["Week", "Month", "Year"].map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                aria-pressed={period === p}
              >
                {p}
              </button>
            ))}
          </div>
          <strong className="number">
            {usd(((equiv * days) / 20) * price)}
          </strong>
          <p>
            Purchase price of {((equiv * days) / 20).toFixed(2)} equivalent
            packs per {period.toLowerCase()}. Actual spending depends on
            purchases.
          </p>
          {editing ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const n = Number(draft);
                if (!Number.isFinite(n) || n <= 0) {
                  setErr("Enter a price above zero.");
                  return;
                }
                setPrice(n);
                setEditing(false);
              }}
            >
              <label>
                USD per pack of 20
                <input
                  type="number"
                  step="any"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                />
              </label>
              <p role="status">{err}</p>
              <button>Save</button>{" "}
              <button type="button" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </form>
          ) : (
            <button
              onClick={() => {
                setDraft(String(price));
                setErr("");
                setEditing(true);
              }}
            >
              {customPrice ? "Your pack price" : "Estimated pack price"} · {usd(price)} USD · Edit
            </button>
          )}
          {customPrice && !editing && (
            <button onClick={() => setPrice(null)}>Use local price estimate</button>
          )}
          <details>
            <summary>How this is calculated</summary>
            <p>
              {equiv.toFixed(2)} equivalents/day × {days} days ÷ 20 per pack ×{" "}
              {usd(price)}.
            </p>
          </details>
          <details>
            <summary>Ten-year equivalent</summary>
            <p>
              {usd(econ.packsPerYear * price * 10)} assuming today’s exposure
              and price stay constant for ten years.
            </p>
          </details>
          <button onClick={() => go("trends")}>View exposure trends →</button>
        </>
      )}
      {page === "trends" && (
        <>
          <p>{city.city} · cigarette equivalents per day</p>
          {selected ? (
            <>
              <div className="bars">
                {timeline.map((d) => (
                  <button
                    key={d.date}
                    className={d.isForecast ? "forecast" : ""}
                    aria-pressed={d.date === selected.date}
                    aria-label={
                      d.date +
                      " " +
                      calc(d.pm25Avg).effectiveCigsPerDay.toFixed(1) +
                      " equivalents"
                    }
                    onClick={() => setDay(d.date)}
                  >
                    <i
                      style={{
                        height: Math.max(
                          2,
                          (calc(d.pm25Avg).effectiveCigsPerDay / peak) * 125,
                        ),
                      }}
                    />
                    <small>{d.date.slice(-2)}</small>
                  </button>
                ))}
              </div>
              <small>Solid = history / today · Striped = forecast</small>
              <p>
                {selected.date} ·{" "}
                {calc(selected.pm25Avg).effectiveCigsPerDay.toFixed(2)}{" "}
                equivalents · {selected.pm25Avg} µg/m³
              </p>
              <details>
                <summary>Daily values and assumptions</summary>
                <p>{describeProfile(profile)}</p>
                {timeline.map((d) => (
                  <p key={d.date}>
                    {d.date} · {calc(d.pm25Avg).effectiveCigsPerDay.toFixed(2)}{" "}
                    · {d.isForecast ? "forecast" : "modeled history"}
                  </p>
                ))}
              </details>
            </>
          ) : (
            <p>Daily history and forecasts are unavailable for this reading.</p>
          )}
          <button onClick={() => go("costs")}>View cigarette costs →</button>
        </>
      )}
      {page === "economics" && (
        <>
          <div className="model-verdict" aria-live="polite">
            <small>Satirical verdict · {city.city}</small>
            <h2>{verdict}</h2>
            <p>Temptation score <strong>{temptation}/100</strong></p>
            <p>
              The score combines your exposure estimate with the craving setting.
              The modeled risk still rises with an extra cigarette.
            </p>
          </div>
          <div className="model-scenario">
            <h2>What changes with one more?</h2>
            <p aria-live="polite">
              <strong>{(equiv + (extra ? 1 : 0)).toFixed(2)}</strong>{" "}
              cigarette equivalents · {extra ? "air + one cigarette" : "air alone"}
            </p>
            <button
              className="text-link"
              aria-pressed={extra}
              onClick={() => setExtra(!extra)}
            >
              {extra ? "Remove simulated cigarette" : "Simulate one extra cigarette"}
            </button>
          </div>
          <figure className="model-risk">
            <figcaption>Modeled rise in relative risk from one extra cigarette</figcaption>
            {[
              { label: "Zero-exposure baseline", delta: econ.marginalHealthCostPristine },
              { label: city.city + " baseline", delta: econ.marginalHealthCostCurrent },
            ].map(({ label, delta }) => (
              <div key={label}>
                <div className="model-risk-label"><span>{label}</span><strong>+{delta.toFixed(3)}</strong></div>
                <div className="model-risk-track" aria-hidden="true">
                  <span style={{ width: `${100 * delta / econ.marginalHealthCostPristine}%` }} />
                </div>
              </div>
            ))}
          </figure>
          <details>
            <summary>Behavioral settings</summary>
            <label>
              Illustrative craving · {craving}/100
              <input
                type="range"
                min="0"
                max="100"
                value={craving}
                onChange={(e) => setCraving(+e.target.value)}
              />
            </label>
          </details>
          <button className="text-link" onClick={explainModel}>Model and research sources →</button>
        </>
      )}
    </section>
  );
}
