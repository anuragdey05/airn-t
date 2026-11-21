import type { ActivityLevel } from "./economics";
export const activities: Record<ActivityLevel, string> = {
  resting: "Resting",
  light_walk: "Light walking / errands",
  commute_active: "Brisk commuting",
  heavy_cardio: "Running / cycling",
};
export const defaults = {
  hoursOutdoors: 8,
  activityLevel: "light_walk" as ActivityLevel,
  indoorPurifier: false,
};
export type Profile = typeof defaults;
export function readProfile(params: URLSearchParams): Profile {
  const h = Number(params.get("hours") ?? 8),
    a = params.get("activity") ?? "";
  return {
    hoursOutdoors: Number.isInteger(h) && h >= 0 && h <= 24 ? h : 8,
    activityLevel: Object.prototype.hasOwnProperty.call(activities, a)
      ? (a as ActivityLevel)
      : "light_walk",
    indoorPurifier: params.get("purifier") === "1",
  };
}
export function editionUrl(city: string, profile: Profile, tab = "pack") {
  const url = new URL(location.pathname, location.origin);
  url.search = new URLSearchParams({
    city,
    hours: String(profile.hoursOutdoors),
    activity: profile.activityLevel,
    purifier: profile.indoorPurifier ? "1" : "0",
  }).toString();
  if (tab !== "pack") url.searchParams.set("tab", tab);
  return url.toString();
}
export function describeProfile(p: Profile) {
  return (
    p.hoursOutdoors +
    "h outside · " +
    activities[p.activityLevel].toLowerCase() +
    " · " +
    (p.indoorPurifier ? "purifier" : "no purifier")
  );
}
