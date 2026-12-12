import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AlertTriangle, BedDouble, CalendarDays, Layers } from 'lucide-react';
import { DAYS } from './data/itinerary';
import { DayTimeline } from './components/DayTimeline';
import { OverviewSection } from './components/OverviewSection';
import { RemindersSection } from './components/RemindersSection';

const HERO_IMAGE_URL = '/src/assets/images/kumamoto_winter_hero_1797059323565.jpg';

export default function App() {
  const [activeDayId, setActiveDayId] = useState<string>(DAYS[0].id);
  const [showAllDays, setShowAllDays] = useState<boolean>(false);
  const [heroImageError, setHeroImageError] = useState<boolean>(false);

  const handleSelectDay = (dayId: string) => {
    setActiveDayId(dayId);
    setShowAllDays(false);
    const timelineEl = document.getElementById('timeline');
    if (timelineEl) {
      const rect = timelineEl.getBoundingClientRect();
      if (rect.top < 0 || rect.top > window.innerHeight * 0.6) {
        timelineEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-slate-50 text-slate-900">
        {/* Top Bar Contract: 1-row, 3-zone */}
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
            <a
              href="#top"
              className="text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700"
            >
              熊本跨年行程
            </a>

            <nav
              aria-label="頁面導覽"
              className="hidden items-center gap-6 text-base font-medium text-slate-600 md:flex"
            >
              <a
                href="#timeline"
                className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-slate-900 hover:underline underline-offset-4"
              >
                每日行程
              </a>
              <a
                href="#overview"
                className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-slate-900 hover:underline underline-offset-4"
              >
                住宿與交通
              </a>
              <a
                href="#reminders"
                className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-slate-900 hover:underline underline-offset-4"
              >
                提醒事項
              </a>
            </nav>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => setShowAllDays((prev) => !prev)}
                aria-pressed={showAllDays}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${
                  showAllDays
                    ? 'bg-red-700 text-white hover:bg-red-800'
                    : 'border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{showAllDays ? '單日切換' : '全部五天'}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Hero Banner */}
        <div id="top" className="relative h-40 w-full overflow-hidden bg-slate-900 sm:h-52">
          {!heroImageError ? (
            <img
              src={HERO_IMAGE_URL}
              alt="熊本城與阿蘇山冬季晨光風景"
              referrerPolicy="no-referrer"
              onError={() => setHeroImageError(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950"
              aria-hidden="true"
            />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-slate-950/15"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-5 sm:px-6 sm:pb-6 lg:px-8">
            <p className="text-sm font-medium tracking-wide text-slate-200 tabular-nums sm:text-base">
              12/31 – 1/4 · 熊本 · 阿蘇 · 黒川温泉
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              熊本跨年行程
            </h1>
          </div>
        </div>

        {/* Sticky 5-Day Switcher (compact single bar, <= 64px on mobile) */}
        <div className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
          <div className="mx-auto max-w-6xl px-3 py-2 sm:px-6 lg:px-8">
            <div
              role="tablist"
              aria-label="選擇日期"
              className="grid grid-cols-5 gap-1.5 sm:gap-2"
            >
              {DAYS.map((day) => {
                const isActive = !showAllDays && activeDayId === day.id;
                return (
                  <button
                    key={day.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => handleSelectDay(day.id)}
                    className={`flex min-h-[44px] cursor-pointer flex-col items-center justify-center rounded-xl px-1.5 py-1.5 text-center transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 sm:flex-row sm:gap-1.5 sm:px-3 ${
                      isActive
                        ? 'bg-red-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    <span className="text-[15px] font-bold leading-none tabular-nums sm:text-base">
                      {day.dateLabel}
                    </span>
                    <span
                      className={`mt-1 text-[11px] font-medium leading-none sm:mt-0 sm:text-sm ${
                        isActive ? 'text-red-100' : 'text-slate-500'
                      }`}
                    >
                      {day.weekday}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Quick-Jump Strip (non-sticky so sticky height stays well under 15%) */}
        <div className="mx-auto max-w-6xl px-4 pt-4 md:hidden sm:px-6">
          <div className="grid grid-cols-3 gap-2">
            <a
              href="#timeline"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 text-sm font-semibold text-slate-800 whitespace-nowrap"
            >
              <CalendarDays className="h-4 w-4 text-red-700 shrink-0" aria-hidden="true" />
              <span>每日時間軸</span>
            </a>
            <a
              href="#overview"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 text-sm font-semibold text-slate-800 whitespace-nowrap"
            >
              <BedDouble className="h-4 w-4 text-red-700 shrink-0" aria-hidden="true" />
              <span>住宿交通</span>
            </a>
            <a
              href="#reminders"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 text-sm font-semibold text-slate-800 whitespace-nowrap"
            >
              <AlertTriangle className="h-4 w-4 text-red-700 shrink-0" aria-hidden="true" />
              <span>提醒事項</span>
            </a>
          </div>
        </div>

        {/* Main Content */}
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            <div id="timeline" className="scroll-mt-20 lg:col-span-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={showAllDays ? 'all-days' : activeDayId}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  <DayTimeline
                    days={DAYS}
                    activeDayId={activeDayId}
                    showAllDays={showAllDays}
                    onSelectDay={handleSelectDay}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <OverviewSection />
              <RemindersSection />
            </div>
          </div>
        </main>

        <footer className="border-t border-slate-200 bg-white py-6">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
            <span className="font-medium text-slate-700">熊本跨年行程</span>
            <span>點擊各地點按鈕即可開啟 Google Maps 導航</span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
