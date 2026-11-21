// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import App from "../src/App";
import { detectUserLocation, fetchAirQualityByCityName, fetchAirQualityForCoords } from "../src/lib/aqiService";

vi.mock("../src/lib/aqiService", async (original) => ({
  ...await original<typeof import("../src/lib/aqiService")>(),
  detectUserLocation: vi.fn(),
  fetchAirQualityByCityName: vi.fn(),
  fetchAirQualityForCoords: vi.fn(),
}));

const reading = {
  id: "kolkata", city: "Kolkata", country: "India", countryCode: "IN",
  region: "West Bengal", latitude: 22.57, longitude: 88.36,
  pm25: 22, pm10: 0, no2: 0, o3: 0, usAqi: 75,
  source: "Reference estimate" as const, updatedAt: "Today", dailyTimeline: [],
};

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  history.replaceState(null, "", "/");
});

it("carries exposure and price edits through Explore and explains the model in context", async () => {
  history.replaceState(null, "", "/?city=Kolkata&tab=costs");
  vi.mocked(fetchAirQualityByCityName).mockResolvedValue(reading);
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  vi.stubGlobal("scrollTo", () => {});
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  render(<App />);
  fireEvent.click(await screen.findByRole("button", {name: "Open your Kolkata edition"}));
  fireEvent.click(await screen.findByRole("button", {name: /Estimated pack price/}));
  fireEvent.change(screen.getByLabelText("USD per pack of 20"), {target: {value: "12"}});
  fireEvent.click(screen.getByRole("button", {name: "Save"}));
  fireEvent.click(screen.getByRole("button", {name: "Adjust exposure"}));
  fireEvent.change(screen.getByRole("slider"), {target: {value: "12"}});
  fireEvent.click(screen.getByRole("button", {name: "Done"}));
  expect(new URLSearchParams(location.search).get("hours")).toBe("12");
  expect(screen.getByRole("button", {name: /Your pack price.*12.00/})).toBeTruthy();
  fireEvent.click(screen.getByRole("button", {name: "Use local price estimate"}));
  expect(screen.getByRole("button", {name: /Estimated pack price/})).toBeTruthy();
  fireEvent.click(screen.getByRole("button", {name: "← Explore"}));
  fireEvent.click(screen.getByRole("button", {name: /Compare cities/}));
  vi.mocked(fetchAirQualityForCoords).mockResolvedValue({...reading, city: "Delhi"});
  fireEvent.click(screen.getAllByRole("button", {name: /India/})[0]);
  expect(await screen.findByText(/same estimated daily exposure/)).toBeTruthy();
  fireEvent.click(screen.getByRole("button", {name: "← Explore"}));
  fireEvent.click(screen.getByRole("button", {name: /Smoking economics/}));
  expect(screen.getByText(/Modeled rise in relative risk/)).toBeTruthy();
  fireEvent.click(screen.getByRole("button", {name: "Simulate one extra cigarette"}));
  expect(screen.getByText(/air \+ one cigarette/)).toBeTruthy();
  fireEvent.click(screen.getByText(/Behavioral settings/));
  fireEvent.change(screen.getByRole("slider"), { target: { value: "100" } });
  expect(screen.getByRole("heading", { name: /Might as well light up/ })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", {name: /Model and research sources/}));
  await waitFor(() => expect(screen.getByText("How the smoking model works").closest("details")?.open).toBe(true));
  expect(screen.getByText("Research and model documentation").closest("details")?.open).toBe(true);
  const pope = screen.getByText(/Cardiovascular mortality and particulate exposure/).closest("details");
  expect(pope?.querySelector("a")?.getAttribute("href")).toContain("10.1161/CIRCULATIONAHA.109.857888");
});

it("returns to device location from the city picker and keeps the edition on failure", async () => {
  history.replaceState(null, "", "/?city=Kolkata");
  vi.mocked(fetchAirQualityByCityName).mockResolvedValue(reading);
  vi.mocked(detectUserLocation)
    .mockRejectedValueOnce(new Error("Your location is unavailable."))
    .mockResolvedValueOnce({ ...reading, city: "Delhi", usAqi: 82 });
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  const { container } = render(<App />);
  fireEvent.click(await screen.findByRole("button", { name: "Open your Kolkata edition" }));
  fireEvent.click(await screen.findByRole("button", { name: /Kolkata ⇄/ }));
  fireEvent.click(screen.getByRole("button", { name: "Use my location" }));
  expect((await screen.findByRole("alert")).textContent).toBe("Your location is unavailable.");
  fireEvent.click(screen.getByRole("button", { name: /Kolkata ⇄/ }));
  fireEvent.click(screen.getByRole("button", { name: "Use my location" }));
  const pack = await screen.findByRole("button", { name: "Open your Delhi edition" });
  expect(pack.querySelector(".panel.front")?.textContent).toContain("US AQI 82");
  fireEvent.click(pack);
  await screen.findByRole("button", { name: "Your air" });
  expect(screen.queryByRole("button", { name: "Compare cities" })).toBeNull();
  expect(screen.queryByRole("button", { name: "Why this number?" })).toBeNull();
  expect(container.querySelector(".reading")?.textContent).not.toContain("AQI");
});

it("exports the itemized receipt as a portrait PNG with the current pack price", async () => {
  history.replaceState(null, "", "/?city=Kolkata");
  vi.mocked(fetchAirQualityByCityName).mockResolvedValue(reading);
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  const fillText = vi.fn();
  const ctx = {
    fillRect: vi.fn(), strokeRect: vi.fn(), fillText, setLineDash: vi.fn(),
    beginPath: vi.fn(), moveTo: vi.fn(), lineTo: vi.fn(), stroke: vi.fn(),
  };
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(function (this: HTMLCanvasElement) {
    return this.classList.contains("social") ? ctx as unknown as RenderingContext : null;
  });
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((callback) => {
    callback(new Blob(["image"], { type: "image/png" }));
  });
  render(<App />);
  fireEvent.click(await screen.findByRole("button", { name: "Open your Kolkata edition" }));
  fireEvent.click(await screen.findByRole("button", { name: /Share edition/ }));
  fireEvent.click(screen.getByRole("button", { name: "Receipt" }));
  const canvas = screen.getByLabelText("Preview of your downloadable PNG") as HTMLCanvasElement;
  await waitFor(() => expect(canvas.width).toBe(1080));
  expect(canvas.height).toBe(1920);
  expect(fillText.mock.calls.map(([value]) => value)).toContain("ANNUAL COST EQUIVALENT");
  expect(fillText.mock.calls.some(([value]) => /USD$/.test(value))).toBe(true);
  expect((screen.getByRole("button", { name: "Save image" }) as HTMLButtonElement).disabled).toBe(false);
});
