import { useEffect, useRef, useState } from "react";
import { Dialog } from "./Dialog";
import type { CityAirQualityData } from "../lib/aqiService";
import { activities, editionUrl, type Profile } from "../lib/profile";

export function EditionShare({
  city,
  profile,
  count,
  price,
  onClose,
}: {
  city: CityAirQualityData;
  profile: Profile;
  count: number;
  price: number;
  onClose: () => void;
}) {
  const [format, setFormat] = useState<"Square" | "Story" | "Receipt">("Square"),
    [file, setFile] = useState<File | null>(null),
    [status, setStatus] = useState("");
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let active = true;
    async function draw() {
      await document.fonts?.load('20px "Space Mono"');
      const el = canvas.current;
      if (!active || !el) return;
      const ctx = el.getContext("2d");
      if (!ctx) throw Error();
      const story = format === "Story";
      const h = format === "Square" ? 1080 : 1920;
      el.width = 1080;
      el.height = h;
      ctx.fillStyle = "#fafaf7";
      ctx.fillRect(0, 0, 1080, h);
      function line(
        value: string,
        x: number,
        y: number,
        size: number,
        color = "#242424",
        max = 910,
      ) {
        ctx!.font = size + 'px "Space Mono", monospace';
        ctx!.fillStyle = color;
        ctx!.fillText(value, x, y, max);
      }
      const date = new Date(city.fetchedAtMs ?? Date.now()).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
      if (format === "Receipt") {
        const left = 146, right = 934;
        ctx.fillStyle = "#dedcd1";
        ctx.fillRect(0, 0, 1080, h);
        ctx.fillStyle = "#faf8ef";
        ctx.fillRect(85, 150, 910, 1620);
        ctx.strokeStyle = "#979487";
        ctx.setLineDash([12, 9]);
        for (const y of [193, 492, 1070, 1430, 1727]) {
          ctx.beginPath();
          ctx.moveTo(left, y);
          ctx.lineTo(right, y);
          ctx.stroke();
        }
        ctx.setLineDash([]);
        line("airn’t", left, 291, 64);
        line("TAR TAX RECEIPT", left, 367, 48);
        line(city.city + " · " + date, left, 437, 28, "#525146", 788);

        const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
        const packsPerYear = count * 365 / 20;
        const items = [
          ["Ambient PM2.5", city.pm25.toFixed(1) + " µg/m³"],
          ["US AQI", String(city.usAqi)],
          ["Cigarette equivalents / day", count.toFixed(2)],
          ["Equivalent packs / year", packsPerYear.toFixed(2)],
          ["Price used / pack of 20", usd.format(price) + " USD"],
        ];
        items.forEach(([label, value], i) => {
          const y = 607 + i * 97;
          line(label, left, y, 28, "#242424", 520);
          ctx.textAlign = "right";
          line(value, right, y, 28, "#242424", 250);
          ctx.textAlign = "left";
        });
        line("ANNUAL COST EQUIVALENT", left, 1171, 32);
        line(usd.format(packsPerYear * price) + " USD", left, 1284, 72, "#a14d35", 788);
        line("Projected at today’s exposure and pack price.", left, 1351, 23, "#525146", 788);
        line("The retail value of an equivalent number of packs.", left, 1392, 23, "#525146", 788);

        line(profile.hoursOutdoors + "h outside · " + activities[profile.activityLevel], left, 1502, 23, "#525146", 788);
        line(profile.indoorPurifier ? "Indoor purifier" : "No indoor purifier", left, 1546, 23);
        line(city.source, left, 1601, 23, "#525146", 788);
        line("airn-t.vercel.app", left, 1671, 25);
      } else {
        const top = story ? 220 : 74,
          packY = story ? 450 : 215;
        line("airn’t", 80, top, 55);
        line(date, 650, top, 25);
        ctx.fillStyle = "#d7d4c6";
        ctx.fillRect(404, packY - 12, 287, 345);
        ctx.fillStyle = "#ebe8dc";
        ctx.fillRect(384, packY, 286, 350);
        ctx.strokeStyle = "#9f9c8b";
        ctx.strokeRect(384, packY, 286, 350);
        ctx.strokeRect(384, packY, 286, 85);
        line("airn’t", 410, packY + 57, 37);
        line("CITY EDITION", 410, packY + 140, 18);
        line(city.city + ".", 410, packY + 204, 38, "#242424", 235);
        line(city.country, 410, packY + 246, 17, "#68675d", 225);
        line("US AQI " + city.usAqi, 410, packY + 294, 19);
        const y = story ? 1045 : 676;
        line("≈ " + count.toFixed(1), 80, y, 86);
        line("cigarette equivalents per day", 80, y + 60, 40);
        line(city.city + " · " + city.source, 80, y + 135, 26);
        line(
          profile.hoursOutdoors +
            "h outside · " +
            activities[profile.activityLevel],
          80,
          y + 185,
          24,
        );
        line(
          profile.indoorPurifier ? "Indoor purifier" : "No indoor purifier",
          80,
          y + 225,
          24,
        );
        line("airn-t.vercel.app", 80, story ? 1660 : 1010, 25, "#68675d");
      }
      el.toBlob((blob) => {
        if (active && blob)
          setFile(
            new File(
              [blob],
              "airnt-" +
                city.city +
                "-" +
                format.toLowerCase() +
                ".png",
              { type: "image/png" },
            ),
          );
        else if (active) setStatus("Image unavailable. Copy the link below.");
      }, "image/png");
    }
    draw().catch(() => {
      if (active) setStatus("Image unavailable. Copy the link below.");
    });
    return () => {
      active = false;
    };
  }, [format, city, profile, count, price]);
  function save() {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    setStatus("PNG download started.");
  }
  async function share() {
    if (!file) return;
    if (!navigator.canShare?.({ files: [file] })) {
      save();
      setStatus("PNG downloaded. Select it in your social app.");
      return;
    }
    try {
      await navigator.share({ files: [file], title: city.city + " · airn’t" });
    } catch (e) {
      if ((e as Error).name !== "AbortError")
        setStatus("Sharing unavailable. Use Save image.");
    }
  }
  return (
    <Dialog open onClose={onClose} label="Share your edition" sheet>
      <div className="sheet">
        <header>
          <h2>Share your edition</h2>
          <button onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>
        <div className="seg">
          {(["Square", "Story", "Receipt"] as const).map((option) => (
            <button
              key={option}
              aria-pressed={format === option}
              onClick={() => {
                if (format !== option) {
                  setFile(null);
                  setStatus("");
                  setFormat(option);
                }
              }}
            >
              {option}
            </button>
          ))}
        </div>
        <canvas
          className="social"
          ref={canvas}
          aria-label="Preview of your downloadable PNG"
        />
        <div className="actions">
          <button className="primary" disabled={!file} onClick={save}>
            Save image
          </button>
          <button disabled={!file} onClick={share}>
            Share image
          </button>
        </div>
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(
                editionUrl(city.city, profile),
              );
              setStatus("City and exposure link copied.");
            } catch {
              setStatus(editionUrl(city.city, profile));
            }
          }}
        >
          Copy link
        </button>{" "}
        · <button onClick={() => window.print()}>Print</button>
        <p role="status">{status}</p>
      </div>
    </Dialog>
  );
}
