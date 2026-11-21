import { useCitySearch } from "../hooks/useCitySearch";
import {
  GLOBAL_BENCHMARK_CITIES,
  type GeocodingResult,
} from "../lib/aqiService";
export function EditionSearch({
  onSelect,
}: {
  onSelect: (place: GeocodingResult, fallbackPm25?: number) => void;
}) {
  const search = useCitySearch();
  const seeds = GLOBAL_BENCHMARK_CITIES.filter(
    (s) =>
      !search.query ||
      s.city.toLowerCase().includes(search.query.toLowerCase()),
  ).slice(0, 3);
  return (
    <div className="search">
      <label>
        City name
        <input
          type="search"
          placeholder="Search worldwide"
          value={search.query}
          onChange={(e) => search.change(e.target.value)}
        />
      </label>
      <p role="status">{search.loading ? "Searching…" : search.message}</p>
      {search.results.map((p) => (
        <button className="row" key={p.id} onClick={() => onSelect(p)}>
          {p.name}
          <small>{[p.admin1, p.country].filter(Boolean).join(", ")}</small>
        </button>
      ))}
      {!search.results.length &&
        seeds.map((s, i) => (
          <button
            className="row"
            key={s.id}
            onClick={() =>
              onSelect(
                {
                  id: i,
                  name: s.city,
                  country: s.country,
                  country_code: s.countryCode,
                  admin1: s.region,
                  latitude: s.latitude,
                  longitude: s.longitude,
                },
                s.fallbackPm25,
              )
            }
          >
            {s.city}
            <small>{s.country}</small>
          </button>
        ))}
    </div>
  );
}
