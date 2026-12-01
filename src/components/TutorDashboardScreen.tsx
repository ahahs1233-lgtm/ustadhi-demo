import React, {useState} from 'react';
import {motion} from 'motion/react';
import {
  ArrowRight,
  CalendarPlus,
  Clock,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  DEMO_MONTHLY_EARNINGS,
  DEMO_TUTOR_STUDENTS,
  formatIQD,
} from '../data/mockData';
import {AvailabilitySlot, Booking, Tutor} from '../types';

interface TutorDashboardScreenProps {
  tutors: Tutor[];
  bookings: Booking[];
  onAddSlot: (tutorId: string, slot: AvailabilitySlot) => void;
  onExitTutorMode: () => void;
}

const DAYS = [
  'السبت',
  'الأحد',
  'الإثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
];

const TIMES = [
  '10:00 ص',
  '02:00 م',
  '03:30 م',
  '04:00 م',
  '05:00 م',
  '06:30 م',
  '08:00 م',
];

export const TutorDashboardScreen: React.FC<TutorDashboardScreenProps> = ({
  tutors,
  bookings,
  onAddSlot,
  onExitTutorMode,
}) => {
  const [selectedTutorId, setSelectedTutorId] = useState(tutors[0]?.id || 'tutor-1');
  const [newDay, setNewDay] = useState('السبت');
  const [newTime, setNewTime] = useState('05:00 م');
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);

  const activeTutor =
    tutors.find((t) => t.id === selectedTutorId) || tutors[0];
  const maxEarning = Math.max(...DEMO_MONTHLY_EARNINGS.map((e) => e.amount));

  const todayDemoLessons = [
    {
      id: 'td-1',
      student: 'سيف مهند',
      subject: 'رياضيات · سادس علمي',
      time: '04:00 م',
      mode: 'حضوري · المنصور',
    },
    {
      id: 'td-2',
      student: 'تبارك علي',
      subject: 'رياضيات · ثالث متوسط',
      time: '06:00 م',
      mode: 'أونلاين',
    },
    ...bookings
      .filter((b) => b.status !== 'ملغي')
      .slice(0, 3)
      .map((b) => ({
        id: b.id,
        student: b.studentName,
        subject: `${b.tutorSubject} · ${b.tutorName}`,
        time: `${b.dayName} ${b.timeSlot}`,
        mode: `${b.mode} (${b.status})`,
      })),
  ];

  const handleAddSlotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddSlot(selectedTutorId, {
      id: `custom-${Date.now()}`,
      day: newDay,
      time: newTime,
      isCustom: true,
    });
  };

  return (
    <motion.div
      initial={{opacity: 0, y: 12}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
      className="space-y-8 pb-10"
    >
      {/* Top Banner */}
      <div className="bg-[#4B2A7B] text-white rounded-[28px] p-6 sm:p-8 shadow-[0_18px_45px_-16px_rgba(46,26,77,0.35)] flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <span className="text-xs font-bold text-[#FFE0D3]">
            لوحة المدرس (بيانات عرض تجريبية)
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            أهلاً {activeTutor?.name}
          </h1>
          <p className="text-sm text-white/80">
            تابع حصص اليوم، قائمة طلبتك، أرباحك الشهرية، وأضف مواعيد جديدة لملفك.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="اختيار ملف المدرس للعرض"
            value={selectedTutorId}
            onChange={(e) => setSelectedTutorId(e.target.value)}
            className="min-h-[44px] rounded-full bg-white/15 border border-white/20 px-4 text-sm font-semibold text-white focus:outline-none cursor-pointer"
          >
            {tutors.slice(0, 6).map((t) => (
              <option key={t.id} value={t.id} className="text-[#2E1A4D]">
                {t.name} ({t.subject})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onExitTutorMode}
            className="min-h-[44px] px-5 rounded-full bg-[#FF8A5B] text-white text-sm font-bold hover:bg-[#f27848] inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>وضع الطالب</span>
          </button>
        </div>
      </div>

      {/* Today's Lessons & Add Availability Slot Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Today's Lessons */}
        <section className="lg:col-span-7 bg-white rounded-[28px] p-6 sm:p-7 shadow-[0_14px_38px_-14px_rgba(75,42,123,0.12)] space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-2xl bg-[#E8DDF5] text-[#4B2A7B] flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </span>
              <div>
                <h2 className="font-display text-xl font-bold text-[#2E1A4D]">
                  حصص اليوم والحجوزات الأخيرة
                </h2>
                <p className="text-xs text-[#7A6C93] tabular-nums">
                  {todayDemoLessons.length} حصص مجدولة
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {todayDemoLessons.map((lesson) => (
              <div
                key={lesson.id}
                className="rounded-[20px] bg-[#FAF7FC] p-4 flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-sm font-bold text-[#2E1A4D]">
                    {lesson.student}
                  </h3>
                  <p className="text-xs text-[#7A6C93] mt-0.5">
                    {lesson.subject} · {lesson.mode}
                  </p>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-white text-[#4B2A7B] text-xs font-extrabold tabular-nums shadow-sm shrink-0">
                  {lesson.time}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Add Available Time Slot Form */}
        <section className="lg:col-span-5 bg-white rounded-[28px] p-6 sm:p-7 shadow-[0_14px_38px_-14px_rgba(75,42,123,0.12)] flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-2xl bg-[#FFE0D3] text-[#2E1A4D] flex items-center justify-center">
                <CalendarPlus className="w-5 h-5" />
              </span>
              <div>
                <h2 className="font-display text-xl font-bold text-[#2E1A4D]">
                  إضافة موعد متاح جديد
                </h2>
                <p className="text-xs text-[#7A6C93]">
                  يظهر فوراً في جدول المدرس بصفحته الشخصية
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleAddSlotSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="slot-day"
                className="text-xs font-bold text-[#7A6C93] block"
              >
                اليوم
              </label>
              <select
                id="slot-day"
                value={newDay}
                onChange={(e) => setNewDay(e.target.value)}
                className="w-full min-h-[46px] rounded-[18px] bg-[#FAF7FC] border border-[#E8DDF5] px-4 text-sm font-semibold text-[#2E1A4D] focus:outline-none focus:border-[#4B2A7B]"
              >
                {DAYS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="slot-time"
                className="text-xs font-bold text-[#7A6C93] block"
              >
                الساعة
              </label>
              <select
                id="slot-time"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="w-full min-h-[46px] rounded-[18px] bg-[#FAF7FC] border border-[#E8DDF5] px-4 text-sm font-semibold text-[#2E1A4D] focus:outline-none focus:border-[#4B2A7B]"
              >
                {TIMES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-full bg-[#4B2A7B] text-white text-sm font-bold hover:bg-[#2E1A4D] active:scale-[0.98] transition-all cursor-pointer"
            >
              إضافة الموعد لملف {activeTutor?.name}
            </button>
          </form>

          {/* Current Slots Preview */}
          <div className="pt-2 border-t border-[#FAF7FC]">
            <p className="text-xs font-bold text-[#7A6C93] mb-2">
              المواعيد الحالية ({activeTutor?.availability.length}):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {activeTutor?.availability.map((s) => (
                <span
                  key={s.id}
                  className={`px-3 py-1 rounded-full text-xs font-semibold tabular-nums ${
                    s.isCustom
                      ? 'bg-[#FFE0D3] text-[#2E1A4D]'
                      : 'bg-[#E8DDF5]/70 text-[#4B2A7B]'
                  }`}
                >
                  {s.day} · {s.time}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Monthly Earnings Chart + Students List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Earnings Bar Chart (Fake Demo Data) */}
        <section className="lg:col-span-6 bg-white rounded-[28px] p-6 sm:p-7 shadow-[0_14px_38px_-14px_rgba(75,42,123,0.12)] space-y-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-2xl bg-[#E8DDF5] text-[#4B2A7B] flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </span>
              <div>
                <h2 className="font-display text-xl font-bold text-[#2E1A4D]">
                  الأرباح الشهرية (تجريبي)
                </h2>
                <p className="text-xs text-[#7A6C93]">
                  إجمالي آخر ٦ أشهر — بيانات افتراضية للعرض
                </p>
              </div>
            </div>
            <span className="font-display text-lg font-bold text-[#4B2A7B] tabular-nums">
              {formatIQD(4710000)}
            </span>
          </div>

          {/* Interactive SVG/CSS Bar Chart */}
          <div className="h-56 flex items-end justify-between gap-2 sm:gap-4 pt-6 px-1">
            {DEMO_MONTHLY_EARNINGS.map((item, idx) => {
              const heightPct = Math.round((item.amount / maxEarning) * 100);
              const isLatest = idx === DEMO_MONTHLY_EARNINGS.length - 1;
              const isHovered = hoveredMonth === item.month;

              return (
                <div
                  key={item.month}
                  onMouseEnter={() => setHoveredMonth(item.month)}
                  onMouseLeave={() => setHoveredMonth(null)}
                  className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer"
                >
                  <span
                    className={`text-[10px] sm:text-xs font-bold tabular-nums transition-opacity ${
                      isHovered || isLatest
                        ? 'opacity-100 text-[#2E1A4D]'
                        : 'opacity-0 sm:opacity-75 text-[#7A6C93]'
                    }`}
                  >
                    {Math.round(item.amount / 1000)} ألف
                  </span>
                  <div className="w-full max-w-[44px] h-36 bg-[#FAF7FC] rounded-2xl flex items-end overflow-hidden p-1">
                    <motion.div
                      initial={{scaleY: 0}}
                      animate={{scaleY: 1}}
                      transition={{duration: 0.45, delay: idx * 0.05}}
                      style={{
                        height: `${heightPct}%`,
                        transformOrigin: 'bottom',
                      }}
                      className={`w-full rounded-xl transition-colors ${
                        isLatest || isHovered
                          ? 'bg-[#FF8A5B]'
                          : 'bg-[#4B2A7B]/85'
                      }`}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-[#7A6C93] whitespace-nowrap">
                    {item.month}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Students List */}
        <section className="lg:col-span-6 bg-white rounded-[28px] p-6 sm:p-7 shadow-[0_14px_38px_-14px_rgba(75,42,123,0.12)] space-y-5">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-2xl bg-[#FFE0D3] text-[#2E1A4D] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display text-xl font-bold text-[#2E1A4D]">
                قائمة الطلبة المسجلين
              </h2>
              <p className="text-xs text-[#7A6C93]">
                متابعة الحصص المكتملة والمواعيد القادمة
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#FAF7FC]">
            {DEMO_TUTOR_STUDENTS.map((st) => (
              <div
                key={st.id}
                className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
              >
                <div>
                  <h3 className="text-sm font-bold text-[#2E1A4D]">
                    {st.name}
                  </h3>
                  <p className="text-xs text-[#7A6C93]">
                    {st.stage} · {st.subject} · {st.city}
                  </p>
                </div>
                <div className="text-left">
                  <span className="block text-xs font-bold text-[#4B2A7B] tabular-nums">
                    {st.lessonsCompleted} حصة مكتملة
                  </span>
                  <span className="block text-[11px] text-[#FF8A5B] font-semibold mt-0.5">
                    {st.nextLesson}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
};
