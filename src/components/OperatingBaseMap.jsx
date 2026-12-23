import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { MapContainer, Marker, TileLayer, useMap } from 'react-leaflet';
import { Clock, Compass, MapPin, Radio } from 'lucide-react';
import { operatingBaseData } from '../data/portfolioData';

/**
 * Smoothly flies the Leaflet map between India overview and city-level zoom.
 */
function MapViewportController({ center, zoom }) {
  const map = useMap();
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    map.flyTo(center, zoom, { duration: 1.1 });
  }, [map, center, zoom]);

  return null;
}

/**
 * Formats coordinates like [17.385, 78.4867] -> "17.3850° N, 78.4867° E".
 */
function formatCoordinates([lat, lng]) {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lng).toFixed(4)}° ${lngDir}`;
}

export default function OperatingBaseMap() {
  const [viewMode, setViewMode] = useState('india'); // 'india' | 'city'
  const [currentTime, setCurrentTime] = useState('');

  // Live clock in the configured IANA timezone (defaults to IST / Asia/Kolkata)
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: operatingBaseData.ianaTimezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setCurrentTime(formatted);
      } catch {
        setCurrentTime('--:--');
      }
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // Custom pulsing cyan radar marker built with Leaflet divIcon
  const radarIcon = useMemo(
    () =>
      L.divIcon({
        className: 'arctic-radar-marker',
        html: `
          <div class="arctic-radar-wrapper">
            <span class="arctic-radar-ring"></span>
            <span class="arctic-radar-ring arctic-radar-ring-delay"></span>
            <span class="arctic-radar-core"></span>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      }),
    []
  );

  const activeCenter =
    viewMode === 'india'
      ? operatingBaseData.indiaOverviewCenter
      : operatingBaseData.coordinates;
  const activeZoom = viewMode === 'india' ? 5 : 11;

  return (
    <section
      id="operating-base"
      className="scroll-mt-24 mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8"
    >
      {/* Section Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-sky-700 dark:text-[#38BDF8]">
            {operatingBaseData.baseLabel}
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-3xl">
            Current Operating Base
          </h2>
        </div>

        {/* Zoom View Switcher */}
        <div className="inline-flex self-start rounded-xl border border-slate-900/10 bg-white/75 p-1 backdrop-blur-md dark:border-white/10 dark:bg-white/5">
          <button
            type="button"
            onClick={() => setViewMode('india')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
              viewMode === 'india'
                ? 'bg-sky-600 text-white shadow-sm dark:bg-[#38BDF8] dark:text-[#0B132B]'
                : 'text-slate-600 hover:text-slate-900 dark:text-[#BAE6FD]/80 dark:hover:text-[#F8FAFC]'
            }`}
          >
            India Overview
          </button>
          <button
            type="button"
            onClick={() => setViewMode('city')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
              viewMode === 'city'
                ? 'bg-sky-600 text-white shadow-sm dark:bg-[#38BDF8] dark:text-[#0B132B]'
                : 'text-slate-600 hover:text-slate-900 dark:text-[#BAE6FD]/80 dark:hover:text-[#F8FAFC]'
            }`}
          >
            Focus: {operatingBaseData.city}
          </button>
        </div>
      </div>

      {/* Map + Frosted Info Card Container */}
      <div className="frost-card relative overflow-hidden rounded-2xl p-2">
        <div className="arctic-map relative h-[400px] w-full overflow-hidden rounded-xl border border-slate-900/10 dark:border-white/10 sm:h-[440px]">
          <MapContainer
            center={activeCenter}
            zoom={activeZoom}
            minZoom={3}
            maxZoom={15}
            scrollWheelZoom={false}
            className="h-full w-full z-0"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapViewportController center={activeCenter} zoom={activeZoom} />
            <Marker position={operatingBaseData.coordinates} icon={radarIcon} />
          </MapContainer>

          {/* Subtle vignette overlay so map edges blend into sky */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[400] shadow-[inset_0_0_48px_rgba(14,165,233,0.18)] dark:shadow-[inset_0_0_64px_rgba(11,19,43,0.85)]"
          />

          {/* Frosted-Glass Operating Info Card */}
          <div className="pointer-events-auto absolute bottom-4 left-4 right-4 z-[500] max-w-sm rounded-xl border border-slate-900/10 bg-white/85 p-4 backdrop-blur-md shadow-[0_12px_32px_rgba(15,23,42,0.14)] dark:border-white/15 dark:bg-[#0B132B]/80 dark:shadow-[0_12px_32px_rgba(11,19,43,0.65)] sm:bottom-5 sm:left-5 sm:right-auto sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                    {operatingBaseData.city}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-[#BAE6FD]/80">
                    {operatingBaseData.region}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 font-mono text-[11px] text-sky-700 dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#BAE6FD]">
                <Radio className="h-3 w-3 text-sky-500 dark:text-[#38BDF8]" />
                LIVE
              </span>
            </div>

            <div className="mt-4 space-y-2 border-t border-slate-900/10 pt-3.5 text-xs dark:border-white/10">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-[#BAE6FD]/70">
                  <Compass className="h-3.5 w-3.5 text-sky-600 dark:text-[#38BDF8]" />
                  Coordinates
                </span>
                <span className="font-mono text-slate-900 dark:text-[#F8FAFC]">
                  {formatCoordinates(operatingBaseData.coordinates)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-[#BAE6FD]/70">
                  <Clock className="h-3.5 w-3.5 text-sky-600 dark:text-[#38BDF8]" />
                  Timezone
                </span>
                <span className="font-mono text-slate-900 dark:text-[#F8FAFC]">
                  {currentTime ? `${currentTime} · ` : ''}
                  {operatingBaseData.timezoneLabel}
                </span>
              </div>
            </div>

            {/* Availability Status */}
            <div className="mt-3.5 flex items-center gap-2 rounded-lg border border-slate-900/10 bg-slate-900/5 px-3 py-2 text-xs text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-[#F8FAFC]">
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  operatingBaseData.isAvailable
                    ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)] dark:bg-emerald-400 dark:shadow-[0_0_8px_rgba(52,211,153,0.8)]'
                    : 'bg-amber-400'
                }`}
              />
              <span className="truncate">{operatingBaseData.availability}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
