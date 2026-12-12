import { ExternalLink, MapPin } from 'lucide-react';
import { buildGoogleMapsUrl, MapPlace } from '../data/itinerary';

interface MapLinkButtonProps {
  place: MapPlace;
}

export function MapLinkButton({ place }: MapLinkButtonProps) {
  const url = buildGoogleMapsUrl(place.japaneseName);
  const label = place.displayLabel ?? place.japaneseName;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`在 Google Maps 開啟 ${label}`}
      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-[15px] font-medium text-slate-800 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-100 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 sm:text-base"
    >
      <MapPin className="h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
      <span className="leading-tight">{label}</span>
      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
    </a>
  );
}
