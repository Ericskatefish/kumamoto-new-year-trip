import { useState } from 'react';
import { BedDouble, Car, Check, Copy, Plane } from 'lucide-react';
import { CAR_RENTALS, FLIGHTS, HOTELS } from '../data/itinerary';
import { MapLinkButton } from './MapLinkButton';

export function OverviewSection() {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyBookingCode = async () => {
    try {
      await navigator.clipboard.writeText('533E5E');
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <section
      id="overview"
      aria-labelledby="overview-heading"
      className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
    >
      <div className="mb-6 border-b border-slate-100 pb-4">
        <h2
          id="overview-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[26px]"
        >
          住宿與交通總覽
        </h2>
      </div>

      <div className="space-y-8">
        <div>
          <div className="mb-3 flex items-center gap-2 text-base font-bold text-slate-700">
            <Plane className="h-5 w-5 text-red-700" aria-hidden="true" />
            <span>航班資訊</span>
          </div>
          <ul className="divide-y divide-slate-100">
            {FLIGHTS.map((flight) => (
              <li key={flight.id} className="py-4 first:pt-1 last:pb-1">
                <p className="text-sm font-semibold text-slate-500 tabular-nums">
                  {flight.direction}
                </p>
                <p className="mt-1 text-lg font-bold leading-snug text-slate-900 tabular-nums">
                  {flight.text}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  {flight.places.map((place) => (
                    <MapLinkButton key={place.japaneseName} place={place} />
                  ))}
                  {flight.bookingCode && (
                    <button
                      type="button"
                      onClick={handleCopyBookingCode}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-[15px] font-semibold text-slate-800 tabular-nums transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                          <span className="text-emerald-800">已複製 533E5E</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
                          <span>複製代號 {flight.bookingCode}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-slate-200 pt-6">
          <div className="mb-3 flex items-center gap-2 text-base font-bold text-slate-700">
            <Car className="h-5 w-5 text-red-700" aria-hidden="true" />
            <span>Budget 取車／還車</span>
          </div>
          <ul className="divide-y divide-slate-100">
            {CAR_RENTALS.map((rental) => (
              <li key={rental.id} className="py-4 first:pt-1 last:pb-1">
                <p className="text-sm font-semibold text-slate-500 tabular-nums">
                  {rental.type}
                </p>
                <p className="mt-1 text-lg font-bold leading-snug text-slate-900 tabular-nums">
                  {rental.text}
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {rental.places.map((place) => (
                    <MapLinkButton key={place.japaneseName} place={place} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-slate-200 pt-6">
          <div className="mb-3 flex items-center gap-2 text-base font-bold text-slate-700">
            <BedDouble className="h-5 w-5 text-red-700" aria-hidden="true" />
            <span>四晚住宿</span>
          </div>
          <ul className="divide-y divide-slate-100">
            {HOTELS.map((hotel) => (
              <li key={hotel.id} className="py-4 first:pt-1 last:pb-1">
                <p className="text-sm font-semibold text-slate-500 tabular-nums">
                  {hotel.nightLabel}
                </p>
                <p className="mt-1 text-lg font-bold leading-snug text-slate-900">
                  {hotel.name}
                </p>
                {hotel.note && (
                  <p className="mt-1 text-[15px] font-medium text-slate-600 tabular-nums">
                    {hotel.note}
                  </p>
                )}
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {hotel.places.map((place) => (
                    <MapLinkButton key={place.japaneseName} place={place} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
