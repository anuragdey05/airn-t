import type { CSSProperties } from "react";
import "./edition.css";

export function CityEdition({
  city,
  country,
  count,
  aqi,
  open,
  onOpen,
}: {
  city: string;
  country: string;
  count: number;
  aqi: number;
  open: boolean;
  onOpen: () => void;
}) {
  return (
    <div className={"edition" + (open ? " open" : "")}>
      <div className="stage">
        <button
          className="object-button"
          aria-label={
            open ? city + " edition opened" : "Open your " + city + " edition"
          }
          aria-describedby="pack-aqi"
          disabled={open}
          onClick={onOpen}
        >
          <span className="shadow" />
          <span className="rig" aria-hidden="true">
            <span className="body">
              <span className="panel back" />
              <span className="panel left" />
              <span className="panel right">
                <span>{city.toUpperCase()} · AIRN’T</span>
              </span>
              <span className="panel floor" />
              <span className="neck" />
              <span className="sticks">
                {Array.from({ length: 20 }, (_, i) => {
                  const portion = Math.min(1, Math.max(0, count - i));
                  return (
                    <span
                      key={i}
                      className={"cig" + (portion ? " lit" : "")}
                      style={
                        {
                          "--x": (i % 7) * 21 + "px",
                          "--z": 17 - Math.floor(i / 7) * 18 + "px",
                          "--rise": -13 - portion * 35 + "px",
                          "--delay": 0.58 + i * 0.018 + "s",
                        } as CSSProperties
                      }
                    >
                      {i === 0 && portion > 0 && <span className="smoke" />}
                    </span>
                  );
                })}
              </span>
              <span className="panel front">
                <span className="pack-note">CITY EDITION</span>
                <span
                  className="city"
                  style={
                    {
                      "--city-size": (city.length > 11 ? 17 : 24) + "px",
                    } as CSSProperties
                  }
                >
                  {city}.
                </span>
                <span className="country">{country}</span>
                <span className="pack-rule" />
                <span className="pack-note">US AQI {aqi}</span>
              </span>
            </span>
            <span className="lid">
              {["back", "left", "right", "top", "inside"].map((face) => (
                <span key={face} className={"panel lid-" + face} />
              ))}
              <span className="panel lid-front">airn’t</span>
            </span>
          </span>
        </button>
      </div>
      <span id="pack-aqi" className="sr-only">US AQI {aqi}</span>
    </div>
  );
}
