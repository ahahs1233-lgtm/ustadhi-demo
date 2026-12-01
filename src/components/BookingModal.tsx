import React, {useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Monitor,
  Phone,
  User,
  X,
} from 'lucide-react';
import {formatIQD} from '../data/mockData';
import {AvailabilitySlot, Booking, Tutor, UserProfile} from '../types';

interface BookingModalProps {
  tutor: Tutor;
  preselectedSlot?: AvailabilitySlot;
  userProfile: UserProfile;
  onClose: () => void;
  onConfirmBooking: (booking: Booking) => void;
  onGoToBookings: () => void;
}

const getUpcomingDays = () => {
  const daysAr = [
    'الأحد',
    'الإثنين',
    'الثلاثاء',
    'الأربعاء',
    'الخميس',
    'الجمعة',
    'السبت',
  ];
  const monthsAr = [
    'كانون ٢',
    'شباط',
    'آذار',
    'نيسان',
    'أيار',
    'حزيران',
    'تموز',
    'آب',
    'أيلول',
    'تشرين ١',
    'تشرين ٢',
    'كانون ١',
  ];
  const list: {dayName: string; dateLabel: string; key: string}[] = [];
  const base = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const dayName = daysAr[d.getDay()];
    const dateLabel = `${d.getDate()} ${monthsAr[d.getMonth()]}`;
    list.push({
      dayName: i === 0 ? 'اليوم' : i === 1 ? 'غداً' : dayName,
      dateLabel,
      key: `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`,
    });
  }
  return list;
};

export const BookingModal: React.FC<BookingModalProps> = ({
  tutor,
  preselectedSlot,
  userProfile,
  onClose,
  onConfirmBooking,
  onGoToBookings,
}) => {
  const upcomingDays = useMemo(() => getUpcomingDays(), []);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [selectedTime, setSelectedTime] = useState<string>(
    preselectedSlot?.time || tutor.availability[0]?.time || '04:00 م'
  );
  const [mode, setMode] = useState<'حضوري' | 'أونلاين'>(
    tutor.mode === 'أونلاين' ? 'أونلاين' : 'حضوري'
  );

  const [studentName, setStudentName] = useState(
    userProfile.name ? `ابن ${userProfile.name}` : ''
  );
  const [phone, setPhone] = useState(userProfile.phone || '');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const allTimeChoices = useMemo(() => {
    const set = new Set<string>(tutor.availability.map((s) => s.time));
    if (set.size === 0) {
      return ['04:00 م', '05:30 م', '07:00 م'];
    }
    return Array.from(set);
  }, [tutor.availability]);

  const handleNextStep = () => {
    setErrorMsg('');
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) {
      setErrorMsg('يرجى كتابة اسم الطالب للمتابعة');
      return;
    }
    if (phone.trim().length < 8) {
      setErrorMsg('يرجى إدخال رقم هاتف صحيح (مثال: 07701234567)');
      return;
    }
    setErrorMsg('');

    const dayObj = upcomingDays[selectedDayIdx];
    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      tutorId: tutor.id,
      tutorName: tutor.name,
      tutorSubject: tutor.subject,
      tutorPhoto: tutor.photoUrl,
      tutorCity: tutor.city,
      dateLabel: dayObj.dateLabel,
      dayName: dayObj.dayName,
      timeSlot: selectedTime,
      mode,
      studentName: studentName.trim(),
      phone: phone.trim(),
      notes: notes.trim() || undefined,
      pricePerHour: tutor.pricePerHour,
      status: 'قيد التأكيد',
      createdAt: new Date().toISOString(),
    };

    onConfirmBooking(newBooking);
    setStep(3);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
        {/* Backdrop */}
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          onClick={onClose}
          className="fixed inset-0 bg-[#2E1A4D]/60 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          initial={{opacity: 0, y: 40}}
          animate={{opacity: 1, y: 0}}
          exit={{opacity: 0, y: 40}}
          transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
          className="relative z-10 w-full sm:max-w-xl bg-[#FAF7FC] rounded-t-[28px] sm:rounded-[28px] shadow-[0_24px_60px_-15px_rgba(46,26,77,0.45)] max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-[#FAF7FC]/95 backdrop-blur-md px-6 pt-5 pb-4 border-b border-[#E8DDF5] flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-[#FF8A5B]">
                {step === 1
                  ? 'الخطوة ١ من ٢ · اختيار الموعد'
                  : step === 2
                  ? 'الخطوة ٢ من ٢ · بيانات الطالب'
                  : 'تم استلام الطلب'}
              </span>
              <h2 className="font-display text-xl font-bold text-[#2E1A4D]">
                حجز حصة مع {tutor.name}
              </h2>
            </div>

            <button
              type="button"
              aria-label="إغلاق"
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white text-[#2E1A4D] flex items-center justify-center hover:bg-[#E8DDF5] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            {step === 1 && (
              <div className="space-y-6">
                {/* Date Picker */}
                <div className="space-y-2.5">
                  <label className="text-sm font-bold text-[#2E1A4D] flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#4B2A7B]" />
                    <span>اختر اليوم المناسب</span>
                  </label>
                  <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
                    {upcomingDays.map((d, idx) => (
                      <button
                        key={d.key}
                        type="button"
                        onClick={() => setSelectedDayIdx(idx)}
                        className={`min-w-[84px] rounded-[20px] p-3 text-center transition-all shrink-0 cursor-pointer ${
                          selectedDayIdx === idx
                            ? 'bg-[#4B2A7B] text-white shadow-[0_10px_20px_-8px_rgba(75,42,123,0.45)]'
                            : 'bg-white text-[#2E1A4D] hover:bg-[#E8DDF5]/60'
                        }`}
                      >
                        <span className="block text-xs font-bold">
                          {d.dayName}
                        </span>
                        <span
                          className={`block text-xs mt-1 tabular-nums ${
                            selectedDayIdx === idx
                              ? 'text-[#FFE0D3]'
                              : 'text-[#7A6C93]'
                          }`}
                        >
                          {d.dateLabel}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slots */}
                <div className="space-y-2.5">
                  <label className="text-sm font-bold text-[#2E1A4D] flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#4B2A7B]" />
                    <span>اختر الساعة</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {allTimeChoices.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`min-h-[46px] rounded-[18px] text-sm font-bold tabular-nums transition-all cursor-pointer ${
                          selectedTime === time
                            ? 'bg-[#FF8A5B] text-white shadow-sm'
                            : 'bg-white text-[#2E1A4D] hover:bg-[#FFE0D3]/60'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Teaching Mode */}
                <div className="space-y-2.5">
                  <label className="text-sm font-bold text-[#2E1A4D] block">
                    طريقة الدرس
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      disabled={tutor.mode === 'أونلاين'}
                      onClick={() => setMode('حضوري')}
                      className={`min-h-[58px] rounded-[20px] p-3.5 flex items-center gap-3 text-right transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        mode === 'حضوري'
                          ? 'bg-[#4B2A7B] text-white'
                          : 'bg-white text-[#2E1A4D]'
                      }`}
                    >
                      <MapPin className="w-5 h-5 shrink-0" />
                      <div>
                        <span className="block text-sm font-bold">حضوري</span>
                        <span className="block text-[11px] opacity-80">
                          في {tutor.city}
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      disabled={tutor.mode === 'حضوري'}
                      onClick={() => setMode('أونلاين')}
                      className={`min-h-[58px] rounded-[20px] p-3.5 flex items-center gap-3 text-right transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        mode === 'أونلاين'
                          ? 'bg-[#4B2A7B] text-white'
                          : 'bg-white text-[#2E1A4D]'
                      }`}
                    >
                      <Monitor className="w-5 h-5 shrink-0" />
                      <div>
                        <span className="block text-sm font-bold">أونلاين</span>
                        <span className="block text-[11px] opacity-80">
                          بث مباشر تفاعلي
                        </span>
                      </div>
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full min-h-[50px] rounded-full bg-[#4B2A7B] text-white text-sm font-bold hover:bg-[#2E1A4D] active:scale-[0.98] transition-all cursor-pointer"
                >
                  متابعة لبيانات الطالب
                </button>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label
                    htmlFor="booking-student-name"
                    className="text-xs font-bold text-[#2E1A4D] flex items-center gap-1.5"
                  >
                    <User className="w-4 h-4 text-[#4B2A7B]" />
                    <span>اسم الطالب</span>
                  </label>
                  <input
                    id="booking-student-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="مثال: سيف مهند"
                    className="w-full min-h-[46px] rounded-[18px] bg-white border border-[#E8DDF5] px-4 text-sm text-[#2E1A4D] focus:outline-none focus:border-[#4B2A7B]"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="booking-phone"
                    className="text-xs font-bold text-[#2E1A4D] flex items-center gap-1.5"
                  >
                    <Phone className="w-4 h-4 text-[#4B2A7B]" />
                    <span>رقم هاتف ولي الأمر أو الطالب</span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="07701234567"
                    className="w-full min-h-[46px] rounded-[18px] bg-white border border-[#E8DDF5] px-4 text-sm text-right text-[#2E1A4D] focus:outline-none focus:border-[#4B2A7B] tabular-nums"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="booking-notes"
                    className="text-xs font-bold text-[#2E1A4D] block"
                  >
                    ملاحظات أو مواضيع تحتاج تركيز (اختياري)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="مثال: مراجعة الفصل الثالث قبل امتحان نصف السنة"
                    className="w-full rounded-[18px] bg-white border border-[#E8DDF5] p-3.5 text-sm text-[#2E1A4D] focus:outline-none focus:border-[#4B2A7B]"
                  />
                </div>

                {/* Summary Card */}
                <div className="bg-white rounded-[24px] p-4 space-y-2.5 border border-[#E8DDF5]">
                  <h3 className="text-xs font-bold text-[#7A6C93]">
                    ملخص الحجز
                  </h3>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#7A6C93]">المدرس والمادة</span>
                    <span className="font-bold text-[#2E1A4D]">
                      {tutor.name} · {tutor.subject}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#7A6C93]">الموعد</span>
                    <span className="font-bold text-[#2E1A4D] tabular-nums">
                      {upcomingDays[selectedDayIdx].dayName} (
                      {upcomingDays[selectedDayIdx].dateLabel}) · {selectedTime}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#7A6C93]">الطريقة</span>
                    <span className="font-bold text-[#4B2A7B]">{mode}</span>
                  </div>
                  <div className="flex justify-between text-sm pt-2 border-t border-[#FAF7FC]">
                    <span className="font-bold text-[#2E1A4D]">
                      أجرة الساعة
                    </span>
                    <span className="font-extrabold text-[#FF8A5B] tabular-nums">
                      {formatIQD(tutor.pricePerHour)}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#7A6C93] bg-[#FAF7FC] rounded-xl p-2.5">
                    ملاحظة: هذا نموذج عرض تجريبي، لا يتم خصم أي مبلغ أو إرسال
                    رسائل فعلية.
                  </p>
                </div>

                {errorMsg && (
                  <p className="text-xs font-bold text-red-600 bg-red-50 rounded-xl px-3.5 py-2">
                    {errorMsg}
                  </p>
                )}

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="min-h-[48px] px-5 rounded-full bg-[#E8DDF5] text-[#4B2A7B] text-sm font-bold hover:bg-[#dcd0ee] transition-colors cursor-pointer"
                  >
                    السابق
                  </button>
                  <button
                    type="submit"
                    className="flex-1 min-h-[48px] rounded-full bg-[#FF8A5B] text-white text-sm font-bold hover:bg-[#f27848] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    <span>تأكيد طلب الحجز</span>
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <motion.div
                initial={{opacity: 0, scale: 0.96}}
                animate={{opacity: 1, scale: 1}}
                className="text-center py-4 space-y-5"
              >
                <div className="w-20 h-20 rounded-full bg-[#E8DDF5] text-[#4B2A7B] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-11 h-11 text-[#FF8A5B]" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-[#2E1A4D]">
                    تم إرسال طلب الحجز (نموذج تجريبي)
                  </h3>
                  <p className="text-sm text-[#7A6C93] leading-relaxed max-w-md mx-auto">
                    تم حفظ الحجز محلياً في قائمة «حجوزاتي» بحالة «قيد التأكيد».
                    تذكير: لم يتم إرسال أي رسالة نصية أو معالجة دفع حقيقي.
                  </p>
                </div>

                <div className="bg-white rounded-[24px] p-4 text-right space-y-2 border border-[#E8DDF5]">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#7A6C93]">المدرس</span>
                    <span className="font-bold text-[#2E1A4D]">
                      {tutor.name} ({tutor.subject})
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-[#7A6C93]">الطالب</span>
                    <span className="font-bold text-[#2E1A4D]">
                      {studentName}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-[#7A6C93]">الموعد</span>
                    <span className="font-bold text-[#4B2A7B] tabular-nums">
                      {upcomingDays[selectedDayIdx].dayName} · {selectedTime}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onGoToBookings}
                    className="flex-1 min-h-[48px] rounded-full bg-[#4B2A7B] text-white text-sm font-bold hover:bg-[#2E1A4D] transition-colors cursor-pointer"
                  >
                    عرض حجوزاتي
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[48px] px-6 rounded-full bg-[#E8DDF5] text-[#4B2A7B] text-sm font-bold hover:bg-[#dcd0ee] transition-colors cursor-pointer"
                  >
                    إغلاق
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
