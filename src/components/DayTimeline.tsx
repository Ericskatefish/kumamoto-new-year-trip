import { useState } from 'react';
import {
  AlertCircle,
  BedDouble,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Landmark,
  Plane,
  Utensils,
} from 'lucide-react';
import { DaySchedule, TimelineCategory, TimelineItem } from '../data/itinerary';
import { MapLinkButton } from './MapLinkButton';

interface DayTimelineProps {
  days: DaySchedule[];
  activeDayId: string;
  showAllDays: boolean;
  onSelectDay: (dayId: string) => void;
}

function CategoryIcon({
  category,
  isImportant,
}: {
  category: TimelineCategory;
  isImportant?: boolean;
}) {
  const iconClass = `h-5 w-5 ${isImportant ? 'text-red-700' : 'text-slate-700'}`;

  switch (category) {
    case 'flight':
      return <Plane className={iconClass} aria-hidden="true" />;
    case 'car':
      return <Car className={iconClass} aria-hidden="true" />;
    case 'hotel':
      return <BedDouble className={iconClass} aria-hidden="true" />;
    case 'dining':
      return <Utensils className={iconClass} aria-hidden="true" />;
    case 'spot':
    default:
      return <Landmark className={iconClass} aria-hidden="true" />;
  }
}

function TimelineCard({
  item,
  isLast,
  copiedCode,
  onCopyCode,
}: {
  item: TimelineItem;
  isLast: boolean;
  copiedCode: string | null;
  onCopyCode: (code: string) => void;
}) {
  return (
    <li className="relative flex gap-4 pb-8 last:pb-0 sm:gap-5">
      {!isLast && (
        <span
          className="absolute top-12 bottom-0 left-[21px] w-px bg-slate-200"
          aria-hidden="true"
        />
      )}

      <div
        className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${
          item.isImportant
            ? 'border-red-200 bg-red-50'
            : 'border-slate-200 bg-white'
        }`}
      >
        <CategoryIcon category={item.category} isImportant={item.isImportant} />
      </div>

      <div className="min-w-0 flex-1 pt-0.5">
        {(item.timeLabel || item.isImportant) && (
          <div className="mb-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px] font-bold tracking-tight tabular-nums">
            {item.timeLabel && (
              <span className={item.isImportant ? 'text-red-700' : 'text-slate-600'}>
                {item.timeLabel}
              </span>
            )}
            {item.timeLabel && item.isImportant && (
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
            )}
            {item.isImportant && (
              <span className="inline-flex items-center gap-1 text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>留意時間</span>
              </span>
            )}
          </div>
        )}

        <h3 className="text-xl leading-snug font-bold text-slate-900 sm:text-[22px]">
          {item.text}
        </h3>

        {(item.places.length > 0 || item.bookingCode) && (
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            {item.places.map((place) => (
              <MapLinkButton key={place.japaneseName} place={place} />
            ))}

            {item.bookingCode && (
              <button
                type="button"
                onClick={() => onCopyCode(item.bookingCode!)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-[15px] font-semibold text-slate-800 tabular-nums transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 sm:text-base"
              >
                {copiedCode === item.bookingCode ? (
                  <>
                    <Check className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                    <span className="text-emerald-800">已複製 {item.bookingCode}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                    <span>複製代號 {item.bookingCode}</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

export function DayTimeline({
  days,
  activeDayId,
  showAllDays,
  onSelectDay,
}: DayTimelineProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      setCopiedCode(null);
    }
  };

  const visibleDays = showAllDays
    ? days
    : days.filter((day) => day.id === activeDayId);

  const activeIndex = days.findIndex((day) => day.id === activeDayId);
  const prevDay = activeIndex > 0 ? days[activeIndex - 1] : null;
  const nextDay = activeIndex < days.length - 1 ? days[activeIndex + 1] : null;

  return (
    <section aria-labelledby="timeline-heading" className="space-y-6">
      <div className="sr-only" id="timeline-heading">
        每日行程時間軸
      </div>

      {visibleDays.map((day) => (
        <div
          key={day.id}
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
        >
          <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-slate-100 pb-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
              {day.fullTitle}
            </h2>
            <span className="text-sm font-medium text-slate-500 whitespace-nowrap shrink-0">
              每日時間軸
            </span>
          </div>

          <ol className="m-0 list-none p-0">
            {day.items.map((item, idx) => (
              <TimelineCard
                key={item.id}
                item={item}
                isLast={idx === day.items.length - 1}
                copiedCode={copiedCode}
                onCopyCode={handleCopyCode}
              />
            ))}
          </ol>

          {!showAllDays && (
            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">
              {prevDay ? (
                <button
                  type="button"
                  onClick={() => onSelectDay(prevDay.id)}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-base font-semibold text-slate-800 tabular-nums transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                >
                  <ChevronLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{prevDay.dateLabel}</span>
                </button>
              ) : (
                <div aria-hidden="true" />
              )}

              {nextDay ? (
                <button
                  type="button"
                  onClick={() => onSelectDay(nextDay.id)}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2.5 text-base font-semibold text-white tabular-nums transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                >
                  <span>下一天 {nextDay.dateLabel}</span>
                  <ChevronRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </button>
              ) : (
                <div aria-hidden="true" />
              )}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
