import React, {useMemo, useState} from 'react';
import {motion} from 'motion/react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Monitor,
  XCircle,
} from 'lucide-react';
import {formatIQD} from '../data/mockData';
import {Booking, BookingStatus, Tutor} from '../types';
import {EmptyState} from './EmptyState';
import {SafeImage} from './SafeImage';

interface BookingsScreenProps {
  bookings: Booking[];
  tutors: Tutor[];
  onUpdateStatus: (bookingId: string, status: BookingStatus) => void;
  onSelectTutor: (tutor: Tutor) => void;
  onExploreTutors: () => void;
}

export const BookingsScreen: React.FC<BookingsScreenProps> = ({
  bookings,
  tutors,
  onUpdateStatus,
  onSelectTutor,
  onExploreTutors,
}) => {
  const [filter, setFilter] = useState<'الكل' | BookingStatus>('الكل');

  const filtered = useMemo(() => {
    if (filter === 'الكل') return bookings;
    return bookings.filter((b) => b.status === filter);
  }, [bookings, filter]);

  const statusConfig = (status: BookingStatus) => {
    switch (status) {
      case 'مؤكد':
        return {
          bg: 'bg-[#E8DDF5]',
          text: 'text-[#4B2A7B]',
          icon: CheckCircle2,
        };
      case 'ملغي':
        return {
          bg: 'bg-slate-100',
          text: 'text-slate-600',
          icon: XCircle,
        };
      default:
        return {
          bg: 'bg-[#FFE0D3]',
          text: 'text-[#2E1A4D]',
          icon: Clock,
        };
    }
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2E1A4D]">
            حجوزاتي
          </h1>
          <p className="text-sm text-[#7A6C93] mt-1">
            متابعة طلبات الحصص المحفوظة محلياً على جهازك (نموذج تجريبي)
          </p>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 bg-white p-1.5 rounded-full shadow-[0_8px_24px_-10px_rgba(75,42,123,0.12)] overflow-x-auto no-scrollbar">
          {(['الكل', 'قيد التأكيد', 'مؤكد', 'ملغي'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`min-h-[38px] px-4 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                filter === tab
                  ? 'bg-[#4B2A7B] text-white'
                  : 'text-[#7A6C93] hover:text-[#2E1A4D]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          variant="bookings"
          title={
            bookings.length === 0
              ? 'لا توجد حجوزات بعد'
              : `لا توجد حجوزات بحالة «${filter}»`
          }
          description={
            bookings.length === 0
              ? 'اختر المدرس المناسب لابنك واحجز أول حصة تجريبية بكل سهولة.'
              : 'يمكنك عرض كل الحجوزات أو استكشاف مدرسين جدد.'
          }
          actionLabel="تصفح المدرسين"
          onAction={onExploreTutors}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((booking, idx) => {
            const cfg = statusConfig(booking.status);
            const StatusIcon = cfg.icon;
            const matchedTutor = tutors.find((t) => t.id === booking.tutorId);

            return (
              <motion.div
                key={booking.id}
                initial={{opacity: 0, y: 14}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.3, delay: idx * 0.04}}
                className="bg-white rounded-[28px] p-5 shadow-[0_14px_38px_-14px_rgba(75,42,123,0.12)] flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    onClick={() => matchedTutor && onSelectTutor(matchedTutor)}
                    className={`flex items-center gap-3.5 ${
                      matchedTutor ? 'cursor-pointer group' : ''
                    }`}
                  >
                    <SafeImage
                      src={booking.tutorPhoto}
                      alt={booking.tutorName}
                      className="w-16 h-16 rounded-[20px] shrink-0"
                      fallbackLabel={booking.tutorName}
                    />
                    <div>
                      <span className="text-xs font-bold text-[#FF8A5B]">
                        {booking.tutorSubject}
                      </span>
                      <h2 className="font-display text-lg font-bold text-[#2E1A4D] group-hover:text-[#4B2A7B] transition-colors">
                        {booking.tutorName}
                      </h2>
                      <p className="text-xs text-[#7A6C93]">
                        الطالب: {booking.studentName}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shrink-0 ${cfg.bg} ${cfg.text}`}
                  >
                    <StatusIcon className="w-3.5 h-3.5" />
                    <span>{booking.status}</span>
                  </span>
                </div>

                {/* Details */}
                <div className="bg-[#FAF7FC] rounded-[20px] p-4 grid grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2 text-[#2E1A4D]">
                    <Calendar className="w-4 h-4 text-[#4B2A7B] shrink-0" />
                    <span className="font-semibold tabular-nums">
                      {booking.dayName} · {booking.dateLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[#2E1A4D]">
                    <Clock className="w-4 h-4 text-[#FF8A5B] shrink-0" />
                    <span className="font-semibold tabular-nums">
                      {booking.timeSlot}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[#7A6C93]">
                    {booking.mode === 'أونلاين' ? (
                      <Monitor className="w-4 h-4 text-[#4B2A7B] shrink-0" />
                    ) : (
                      <MapPin className="w-4 h-4 text-[#4B2A7B] shrink-0" />
                    )}
                    <span>
                      {booking.mode} · {booking.tutorCity}
                    </span>
                  </div>
                  <div className="text-left font-extrabold text-[#4B2A7B] tabular-nums">
                    {formatIQD(booking.pricePerHour)}
                  </div>
                </div>

                {booking.notes && (
                  <p className="text-xs text-[#7A6C93] px-1">
                    ملاحظة: {booking.notes}
                  </p>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  {booking.status === 'قيد التأكيد' ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(booking.id, 'مؤكد')}
                        className="flex-1 min-h-[42px] rounded-full bg-[#4B2A7B] text-white text-xs font-bold hover:bg-[#2E1A4D] transition-colors cursor-pointer"
                      >
                        تأكيد الموعد (تجريبي)
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(booking.id, 'ملغي')}
                        className="min-h-[42px] px-4 rounded-full bg-[#FFE0D3]/60 text-[#2E1A4D] text-xs font-bold hover:bg-[#FFE0D3] transition-colors cursor-pointer"
                      >
                        إلغاء
                      </button>
                    </>
                  ) : booking.status === 'مؤكد' ? (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(booking.id, 'ملغي')}
                      className="w-full min-h-[42px] rounded-full bg-[#FAF7FC] text-[#7A6C93] text-xs font-bold hover:bg-[#FFE0D3] hover:text-[#2E1A4D] transition-colors cursor-pointer"
                    >
                      إلغاء الحجز
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => matchedTutor && onSelectTutor(matchedTutor)}
                      className="w-full min-h-[42px] rounded-full bg-[#E8DDF5] text-[#4B2A7B] text-xs font-bold hover:bg-[#4B2A7B] hover:text-white transition-colors cursor-pointer"
                    >
                      إعادة الحجز مع المدرس
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};
