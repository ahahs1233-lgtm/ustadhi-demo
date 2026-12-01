import React from 'react';
import {motion} from 'motion/react';
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  Monitor,
  Star,
  Users,
} from 'lucide-react';
import {formatIQD} from '../data/mockData';
import {AvailabilitySlot, Tutor} from '../types';
import {SafeImage} from './SafeImage';
import {SubjectIcon} from './SubjectIcon';

interface TutorProfileScreenProps {
  tutor: Tutor;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onBack: () => void;
  onBookClick: (preselectedSlot?: AvailabilitySlot) => void;
}

export const TutorProfileScreen: React.FC<TutorProfileScreenProps> = ({
  tutor,
  isFavorite,
  onToggleFavorite,
  onBack,
  onBookClick,
}) => {
  return (
    <motion.div
      initial={{opacity: 0, y: 12}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
      className="space-y-8 pb-28 lg:pb-12"
    >
      {/* Top Back Row */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-4 py-2 rounded-full bg-white text-[#2E1A4D] text-sm font-semibold shadow-[0_8px_20px_-8px_rgba(75,42,123,0.14)] inline-flex items-center gap-2 hover:bg-[#E8DDF5] transition-colors cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>رجوع</span>
        </button>

        <button
          type="button"
          onClick={onToggleFavorite}
          className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
            isFavorite
              ? 'bg-[#FFE0D3] text-[#2E1A4D]'
              : 'bg-white text-[#4B2A7B] shadow-[0_8px_20px_-8px_rgba(75,42,123,0.14)]'
          }`}
        >
          <Heart
            className={`w-4 h-4 ${
              isFavorite ? 'text-[#FF8A5B] fill-[#FF8A5B]' : 'text-[#4B2A7B]'
            }`}
          />
          <span>{isFavorite ? 'في المفضلة' : 'حفظ في المفضلة'}</span>
        </button>
      </div>

      {/* Large Cover Photo + Asymmetric Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[380px] rounded-[28px] overflow-hidden shadow-[0_18px_45px_-16px_rgba(46,26,77,0.28)]">
          <SafeImage
            src={tutor.photoUrl}
            alt={tutor.name}
            className="w-full h-full min-h-[300px] sm:min-h-[380px]"
            fallbackLabel={tutor.name}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2E1A4D]/95 via-[#2E1A4D]/35 to-transparent" />

          <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md rounded-full px-3.5 py-1.5 flex items-center gap-1.5 shadow-sm">
            <Star className="w-4 h-4 text-[#FF8A5B] fill-[#FF8A5B]" />
            <span className="text-sm font-bold text-[#2E1A4D] tabular-nums">
              {tutor.rating.toFixed(1)}
            </span>
            <span className="text-xs text-[#7A6C93] tabular-nums">
              ({tutor.reviewCount} تقييم)
            </span>
          </div>

          <div className="absolute bottom-6 inset-x-6 text-white space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#FFE0D3] font-semibold">
              <span className="inline-flex items-center gap-1.5">
                <SubjectIcon subject={tutor.subject} className="w-4 h-4" />
                {tutor.subject}
              </span>
              <span aria-hidden="true">·</span>
              <span>{tutor.title}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-bold leading-tight">
              {tutor.name}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-white/90 pt-1">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-4 h-4 text-[#FF8A5B]" />
                {tutor.city} · {tutor.neighborhood}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Monitor className="w-4 h-4 text-[#FFE0D3]" />
                {tutor.mode}
              </span>
            </div>
          </div>
        </div>

        {/* Key Stats & Quick Book Card */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5 bg-white rounded-[28px] p-6 sm:p-7 shadow-[0_14px_40px_-14px_rgba(75,42,123,0.14)]">
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-[#FAF7FC]">
              <div>
                <span className="text-xs font-semibold text-[#7A6C93] block">
                  أجرة الساعة التدريسية
                </span>
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#4B2A7B] tabular-nums">
                  {formatIQD(tutor.pricePerHour)}
                </span>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-[#E8DDF5] text-[#4B2A7B] text-xs font-bold">
                {tutor.mode}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-[20px] bg-[#FAF7FC] p-3.5 text-center">
                <Award className="w-5 h-5 text-[#4B2A7B] mx-auto mb-1" />
                <span className="block text-base font-extrabold text-[#2E1A4D] tabular-nums">
                  {tutor.yearsExperience} سنوات
                </span>
                <span className="text-[11px] text-[#7A6C93]">الخبرة</span>
              </div>

              <div className="rounded-[20px] bg-[#FAF7FC] p-3.5 text-center">
                <Users className="w-5 h-5 text-[#FF8A5B] mx-auto mb-1" />
                <span className="block text-base font-extrabold text-[#2E1A4D] tabular-nums">
                  +{tutor.studentCount}
                </span>
                <span className="text-[11px] text-[#7A6C93]">طالب وطالبة</span>
              </div>

              <div className="rounded-[20px] bg-[#FAF7FC] p-3.5 text-center">
                <Star className="w-5 h-5 text-[#FF8A5B] fill-[#FF8A5B] mx-auto mb-1" />
                <span className="block text-base font-extrabold text-[#2E1A4D] tabular-nums">
                  {tutor.rating.toFixed(1)}
                </span>
                <span className="text-[11px] text-[#7A6C93]">التقييم</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <h2 className="text-sm font-bold text-[#2E1A4D]">
                المواد والمراحل الدراسية
              </h2>
              <div className="flex flex-wrap gap-2">
                <span className="px-3.5 py-1.5 rounded-full bg-[#E8DDF5] text-[#4B2A7B] text-xs font-bold">
                  {tutor.subject} (رئيسي)
                </span>
                {tutor.otherSubjects?.map((sub) => (
                  <span
                    key={sub}
                    className="px-3.5 py-1.5 rounded-full bg-[#FAF7FC] text-[#2E1A4D] text-xs font-semibold"
                  >
                    {sub}
                  </span>
                ))}
                {tutor.stages.map((st) => (
                  <span
                    key={st}
                    className="px-3.5 py-1.5 rounded-full bg-[#FFE0D3] text-[#2E1A4D] text-xs font-semibold"
                  >
                    {st}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop Primary CTA inside Card */}
          <button
            type="button"
            onClick={() => onBookClick()}
            className="hidden lg:flex w-full min-h-[52px] rounded-full bg-[#FF8A5B] text-white text-base font-bold items-center justify-center gap-2 hover:bg-[#f27848] active:scale-[0.98] transition-all shadow-[0_12px_28px_-8px_rgba(255,138,91,0.55)] cursor-pointer"
          >
            <Calendar className="w-5 h-5" />
            <span>احجز حصة الآن</span>
          </button>
        </div>
      </div>

      {/* About & Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white rounded-[28px] p-6 sm:p-8 shadow-[0_14px_38px_-14px_rgba(75,42,123,0.1)] space-y-5">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2E1A4D] mb-2">
              نبذة عن المدرس
            </h2>
            <p className="text-sm sm:text-base text-[#2E1A4D]/85 leading-relaxed">
              {tutor.bio}
            </p>
          </div>

          <div className="pt-2 space-y-2.5">
            <h3 className="text-sm font-bold text-[#4B2A7B]">
              أبرز مميزات الدروس
            </h3>
            <ul className="space-y-2">
              {tutor.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-center gap-2.5 text-sm text-[#2E1A4D]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FF8A5B] shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Weekly Availability Grid */}
        <section className="lg:col-span-5 bg-white rounded-[28px] p-6 sm:p-8 shadow-[0_14px_38px_-14px_rgba(75,42,123,0.1)] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[#2E1A4D]">
              جدول الأوقات المتاحة
            </h2>
            <Clock className="w-5 h-5 text-[#4B2A7B]" />
          </div>
          <p className="text-xs text-[#7A6C93]">
            اضغط على أي موعد متاح للانتقال مباشرة إلى نموذج الحجز
          </p>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            {tutor.availability.map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => onBookClick(slot)}
                className={`min-h-[56px] rounded-[20px] p-3 text-right transition-all cursor-pointer active:scale-[0.98] ${
                  slot.isCustom
                    ? 'bg-[#FFE0D3]/80 hover:bg-[#FF8A5B] hover:text-white text-[#2E1A4D]'
                    : 'bg-[#FAF7FC] hover:bg-[#4B2A7B] hover:text-white text-[#2E1A4D]'
                } group`}
              >
                <span className="block text-xs font-bold">{slot.day}</span>
                <span className="block text-sm font-extrabold tabular-nums mt-0.5 text-[#4B2A7B] group-hover:text-white">
                  {slot.time}
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Reviews */}
      <section className="space-y-4">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2E1A4D]">
          آراء الطلبة وأولياء الأمور
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {tutor.reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-[28px] p-6 shadow-[0_12px_32px_-14px_rgba(75,42,123,0.1)] space-y-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-[#2E1A4D]">
                    {rev.author}
                  </h3>
                  <p className="text-xs text-[#7A6C93]">
                    {rev.relation} · {rev.date}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-[#2E1A4D] bg-[#FFE0D3]/70 px-2.5 py-1 rounded-full tabular-nums">
                  <Star className="w-3.5 h-3.5 text-[#FF8A5B] fill-[#FF8A5B]" />
                  <span>{rev.rating.toFixed(1)}</span>
                </div>
              </div>
              <p className="text-sm text-[#2E1A4D]/90 leading-relaxed">
                «{rev.comment}»
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Sticky Bottom CTA on Mobile/Tablet */}
      <div className="lg:hidden fixed bottom-20 inset-x-4 z-30">
        <div className="max-w-md mx-auto bg-white/95 backdrop-blur-md rounded-[24px] p-2.5 shadow-[0_14px_35px_-8px_rgba(46,26,77,0.28)] border border-[#E8DDF5] flex items-center justify-between gap-3">
          <div className="pr-2">
            <span className="text-[11px] text-[#7A6C93] block">سعر الساعة</span>
            <span className="text-base font-extrabold text-[#4B2A7B] tabular-nums">
              {formatIQD(tutor.pricePerHour)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onBookClick()}
            className="min-h-[46px] px-6 rounded-[18px] bg-[#FF8A5B] text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#f27848] active:scale-[0.98] transition-all cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>احجز حصة</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
