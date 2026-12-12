import { AlertTriangle } from 'lucide-react';
import { REMINDERS } from '../data/itinerary';
import { MapLinkButton } from './MapLinkButton';

export function RemindersSection() {
  return (
    <section
      id="reminders"
      aria-labelledby="reminders-heading"
      className="scroll-mt-20 rounded-2xl border border-red-200 bg-white p-5 sm:p-7"
    >
      <div className="mb-5 flex items-center gap-2.5 border-b border-red-100 pb-4">
        <AlertTriangle className="h-6 w-6 shrink-0 text-red-700" aria-hidden="true" />
        <h2
          id="reminders-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[26px]"
        >
          提醒事項
        </h2>
      </div>

      <ol className="divide-y divide-slate-100">
        {REMINDERS.map((reminder, index) => (
          <li key={reminder.id} className="py-4 first:pt-1 last:pb-1">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 text-base font-bold text-red-700 tabular-nums">
                {String(index + 1).padStart(2, '0')}.
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-500 tabular-nums">
                  {reminder.dateLabel}
                </p>
                <p className="mt-1 text-lg font-bold leading-snug text-slate-900 tabular-nums">
                  {reminder.text}
                </p>
                {reminder.places && reminder.places.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {reminder.places.map((place) => (
                      <MapLinkButton key={place.japaneseName} place={place} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
