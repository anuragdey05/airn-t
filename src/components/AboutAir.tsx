// Crawlable "how it works" content for the welcome screen (design/seo-content.md).
// FAQ text must match the FAQPage JSON-LD in index.html word for word; tests/about.test.tsx checks this.

export const AQI_REFERENCE: ReadonlyArray<[aqi: number, pm25: number, cigs: string]> = [
  [50, 12, "0.5"],
  [100, 35, "1.6"],
  [150, 55, "2.5"],
  [200, 150, "6.8"],
  [300, 250, "11.4"],
  [400, 350, "15.9"],
];

export const FAQ: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: "How many cigarettes is breathing polluted air equal to?",
    a: "According to Berkeley Earth (Muller & Muller, 2015), breathing air with a 24-hour average PM2.5 concentration of 22 µg/m³ carries roughly the same mortality risk as smoking 1 cigarette per day. So cigarettes per day ≈ PM2.5 ÷ 22.",
  },
  {
    q: "How many cigarettes a day is AQI 150?",
    a: "A US AQI of 150 corresponds to about 55 µg/m³ of PM2.5, which is roughly 2.5 cigarettes per day if you are exposed all day.",
  },
  {
    q: "How many cigarettes a day is AQI 300?",
    a: "A US AQI of 300 corresponds to about 250 µg/m³ of PM2.5, roughly 11 cigarettes per day with full-day outdoor exposure.",
  },
  {
    q: "Does airn't account for time spent indoors?",
    a: "Yes. airn't adjusts the raw figure for hours spent outdoors, breathing rate from activity level, and indoor infiltration (about 55% normally, 15% with a HEPA air purifier).",
  },
  {
    q: "Where does airn't get its air quality data?",
    a: "Live PM2.5 and US AQI come from the Open-Meteo Air Quality API (Copernicus CAMS) with global coverage, optionally fused with WAQI (aqicn.org) ground-station readings.",
  },
  {
    q: "Is the 'should you smoke' verdict medical advice?",
    a: "No. It is a satirical behavioural-economics illustration based on the concave dose-response curve in Pope et al. (2009). Smoking is harmful at any air quality level.",
  },
];

export function AboutAir() {
  return (
    <section className="about" aria-labelledby="about-title">
      <h2 id="about-title">How many cigarettes is your air?</h2>
      <p>
        airn’t turns live air quality into a cigarette equivalent. Berkeley
        Earth found that breathing <strong>22 µg/m³ of PM2.5</strong> for a day
        carries roughly the mortality risk of smoking one cigarette. So
        cigarettes per day ≈ PM2.5 ÷ 22.
      </p>
      <details>
        <summary>
          <h3>AQI to cigarettes per day</h3>
        </summary>
        <table>
          <thead>
            <tr>
              <th scope="col">US AQI</th>
              <th scope="col">PM2.5 µg/m³</th>
              <th scope="col">Cigarettes/day</th>
            </tr>
          </thead>
          <tbody>
            {AQI_REFERENCE.map(([aqi, pm25, cigs]) => (
              <tr key={aqi}>
                <td>{aqi}</td>
                <td>{pm25}</td>
                <td>{cigs}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          Full-day outdoor exposure. Your edition adjusts for hours outside,
          activity and indoor air.
        </p>
      </details>
      <h2>Questions</h2>
      {FAQ.map(({ q, a }) => (
        <details key={q}>
          <summary>
            <h3>{q}</h3>
          </summary>
          <p>{a}</p>
        </details>
      ))}
      <small>Satire with sources, not medical advice.</small>
    </section>
  );
}
