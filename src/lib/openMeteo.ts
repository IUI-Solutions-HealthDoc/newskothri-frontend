/** Open-Meteo forecast API (open data, attribution required in UI). */

const BASE = "https://api.open-meteo.com/v1/forecast";

export type OpenMeteoCurrent = {
  temperature_2m?: number;
  apparent_temperature?: number;
  relative_humidity_2m?: number;
  weather_code?: number;
};

export type OpenMeteoResponse = {
  current?: OpenMeteoCurrent;
  error?: boolean;
  reason?: string;
};

export function openMeteoForecastUrl(lat: number, lon: number): string {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code",
    timezone: "auto",
  });
  return `${BASE}?${params.toString()}`;
}

const WEATHER_CACHE_TTL_MS = 10 * 60 * 1000;

export async function fetchOpenMeteoCurrent(
  lat: number,
  lon: number,
  signal?: AbortSignal
): Promise<OpenMeteoResponse> {
  const cacheKey = `kn-weather:${lat.toFixed(2)},${lon.toFixed(2)}`;
  if (typeof window !== "undefined") {
    try {
      const raw = sessionStorage.getItem(cacheKey);
      if (raw) {
        const parsed = JSON.parse(raw) as { data: OpenMeteoResponse; expiresAt: number };
        if (parsed.expiresAt > Date.now() && parsed.data?.current) {
          return parsed.data;
        }
      }
    } catch {
      /* ignore */
    }
  }

  const timeout = AbortSignal.timeout(5000);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
  const res = await fetch(openMeteoForecastUrl(lat, lon), { signal: combined });
  if (!res.ok) return { error: true, reason: String(res.status) };
  const data = (await res.json()) as OpenMeteoResponse;
  if (typeof window !== "undefined" && data.current) {
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify({ data, expiresAt: Date.now() + WEATHER_CACHE_TTL_MS }));
    } catch {
      /* ignore */
    }
  }
  return data;
}
