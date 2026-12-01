import React, {useEffect, useMemo, useState} from 'react';
import {motion} from 'motion/react';
import {
  Heart,
  MapPin,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import {CITIES, STAGES, SUBJECTS, formatIQD} from '../data/mockData';
import {CityName, StageName, SubjectName, Tutor} from '../types';
import {EmptyState} from './EmptyState';
import {SafeImage} from './SafeImage';
import {SubjectIcon} from './SubjectIcon';

export type SortOption = 'rating' | 'price_asc' | 'price_desc' | 'experience';

interface TutorsScreenProps {
  tutors: Tutor[];
  favorites: string[];
  onToggleFavorite: (tutorId: string) => void;
  onSelectTutor: (tutor: Tutor) => void;
  initialQuery?: string;
  initialSubject?: SubjectName | 'الكل';
}

export const TutorsScreen: React.FC<TutorsScreenProps> = ({
  tutors,
  favorites,
  onToggleFavorite,
  onSelectTutor,
  initialQuery = '',
  initialSubject = 'الكل',
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [subject, setSubject] = useState<SubjectName | 'الكل'>(initialSubject);
  const [stage, setStage] = useState<StageName | 'الكل'>('الكل');
  const [city, setCity] = useState<CityName | 'الكل'>('الكل');
  const [maxPrice, setMaxPrice] = useState<number>(30000);
  const [modeFilter, setModeFilter] = useState<'الكل' | 'حضوري' | 'أونلاين'>(
    'الكل'
  );
  const [sortBy, setSortBy] = useState<SortOption>('rating');
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setSubject(initialSubject);
  }, [initialSubject]);

  // Brief crisp skeleton feedback when filters change
  useEffect(() => {
    setIsLoading(true);
    const timer = window.setTimeout(() => setIsLoading(false), 190);
    return () => window.clearTimeout(timer);
  }, [query, subject, stage, city, maxPrice, modeFilter, sortBy]);

  const filteredTutors = useMemo(() => {
    return tutors
      .filter((t) => {
        if (subject !== 'الكل') {
          const teachesSubject =
            t.subject === subject || t.otherSubjects?.includes(subject);
          if (!teachesSubject) return false;
        }
        if (stage !== 'الكل' && !t.stages.includes(stage)) return false;
        if (city !== 'الكل' && t.city !== city) return false;
        if (t.pricePerHour > maxPrice) return false;
        if (modeFilter === 'حضوري' && t.mode === 'أونلاين') return false;
        if (modeFilter === 'أونلاين' && t.mode === 'حضوري') return false;
        if (query.trim()) {
          const q = query.trim().toLowerCase();
          const haystack = `${t.name} ${t.subject} ${t.city} ${t.neighborhood} ${t.bio}`.toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'price_asc') return a.pricePerHour - b.pricePerHour;
        if (sortBy === 'price_desc') return b.pricePerHour - a.pricePerHour;
        return b.yearsExperience - a.yearsExperience;
      });
  }, [tutors, subject, stage, city, maxPrice, modeFilter, query, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setSubject('الكل');
    setStage('الكل');
    setCity('الكل');
    setMaxPrice(30000);
    setModeFilter('الكل');
    setSortBy('rating');
  };

  const activeFilterCount =
    (subject !== 'الكل' ? 1 : 0) +
    (stage !== 'الكل' ? 1 : 0) +
    (city !== 'الكل' ? 1 : 0) +
    (maxPrice < 30000 ? 1 : 0) +
    (modeFilter !== 'الكل' ? 1 : 0);

  return (
    <div className="space-y-6 pb-8">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2E1A4D]">
            تصفح المدرسين
          </h1>
          <p className="text-sm text-[#7A6C93] mt-1 tabular-nums">
            تم العثور على {filteredTutors.length} مدرس مطابق لاختياراتك
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <div className="flex-1 md:w-72 flex items-center gap-2 bg-white rounded-[20px] px-3.5 py-2 shadow-[0_8px_24px_-10px_rgba(75,42,123,0.12)] border border-[#E8DDF5]">
            <Search className="w-4 h-4 text-[#7A6C93] shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="اسم المدرس، المادة، المدينة..."
              className="w-full bg-transparent text-sm text-[#2E1A4D] placeholder:text-[#7A6C93]/75 focus:outline-none py-1"
            />
            {query && (
              <button
                type="button"
                aria-label="مسح البحث"
                onClick={() => setQuery('')}
                className="text-[#7A6C93] hover:text-[#2E1A4D] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className={`min-h-[44px] px-4 rounded-[20px] flex items-center gap-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showFilters || activeFilterCount > 0
                ? 'bg-[#4B2A7B] text-white'
                : 'bg-white text-[#4B2A7B] border border-[#E8DDF5]'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>تصفية</span>
            {activeFilterCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-[#FF8A5B] text-white text-xs flex items-center justify-center tabular-nums">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Subject Interactive Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        <button
          type="button"
          onClick={() => setSubject('الكل')}
          className={`min-h-[40px] px-4 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            subject === 'الكل'
              ? 'bg-[#4B2A7B] text-white'
              : 'bg-white text-[#7A6C93] hover:text-[#2E1A4D]'
          }`}
        >
          كل المواد
        </button>
        {SUBJECTS.map((s) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setSubject(s.name)}
            className={`min-h-[40px] px-4 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              subject === s.name
                ? 'bg-[#FF8A5B] text-white'
                : 'bg-[#E8DDF5]/60 text-[#4B2A7B] hover:bg-[#E8DDF5]'
            }`}
          >
            <SubjectIcon subject={s.name} className="w-3.5 h-3.5" />
            <span>{s.label}</span>
          </button>
        ))}
      </div>

      {/* Expandable Filter Panel */}
      {showFilters && (
        <motion.div
          initial={{opacity: 0, y: -8}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.2}}
          className="bg-white rounded-[28px] p-5 sm:p-6 shadow-[0_14px_40px_-14px_rgba(75,42,123,0.14)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {/* Stage */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#7A6C93] block">
              المرحلة الدراسية
            </label>
            <div className="flex flex-wrap gap-1.5">
              {(['الكل', ...STAGES] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStage(st)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                    stage === st
                      ? 'bg-[#4B2A7B] text-white'
                      : 'bg-[#FAF7FC] text-[#2E1A4D] hover:bg-[#E8DDF5]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* City */}
          <div className="space-y-2">
            <label
              htmlFor="city-select"
              className="text-xs font-bold text-[#7A6C93] block"
            >
              المحافظة
            </label>
            <select
              id="city-select"
              value={city}
              onChange={(e) => setCity(e.target.value as CityName | 'الكل')}
              className="w-full min-h-[42px] rounded-2xl bg-[#FAF7FC] border border-[#E8DDF5] px-3 text-sm font-semibold text-[#2E1A4D] focus:outline-none focus:border-[#4B2A7B]"
            >
              <option value="الكل">كل المحافظات</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="price-range"
                className="text-xs font-bold text-[#7A6C93]"
              >
                الحد الأعلى للسعر
              </label>
              <span className="text-xs font-bold text-[#4B2A7B] tabular-nums">
                {formatIQD(maxPrice)}
              </span>
            </div>
            <input
              id="price-range"
              type="range"
              min={10000}
              max={30000}
              step={2000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#FF8A5B] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#7A6C93] tabular-nums">
              <span>10,000 د.ع</span>
              <span>30,000 د.ع</span>
            </div>
          </div>

          {/* Mode & Sort */}
          <div className="space-y-2">
            <label
              htmlFor="sort-select"
              className="text-xs font-bold text-[#7A6C93] block"
            >
              الترتيب ونوع الدرس
            </label>
            <div className="flex gap-2">
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="flex-1 min-h-[42px] rounded-2xl bg-[#FAF7FC] border border-[#E8DDF5] px-3 text-xs font-semibold text-[#2E1A4D] focus:outline-none"
              >
                <option value="rating">الأعلى تقييماً</option>
                <option value="price_asc">الأقل سعراً</option>
                <option value="price_desc">الأعلى سعراً</option>
                <option value="experience">الأكثر خبرة</option>
              </select>
              <select
                aria-label="نوع التدريس"
                value={modeFilter}
                onChange={(e) =>
                  setModeFilter(
                    e.target.value as 'الكل' | 'حضوري' | 'أونلاين'
                  )
                }
                className="min-h-[42px] rounded-2xl bg-[#FAF7FC] border border-[#E8DDF5] px-3 text-xs font-semibold text-[#2E1A4D] focus:outline-none"
              >
                <option value="الكل">الكل</option>
                <option value="حضوري">حضوري</option>
                <option value="أونلاين">أونلاين</option>
              </select>
            </div>
          </div>

          {activeFilterCount > 0 && (
            <div className="sm:col-span-2 lg:col-span-4 flex justify-end pt-1">
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-bold text-[#FF8A5B] hover:underline cursor-pointer"
              >
                إعادة ضبط جميع الفلاتر
              </button>
            </div>
          )}
        </motion.div>
      )}

      {/* Results Area */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="bg-white rounded-[28px] overflow-hidden p-3 space-y-4 animate-pulse shadow-[0_10px_30px_-14px_rgba(75,42,123,0.1)]"
            >
              <div className="h-56 rounded-[22px] bg-[#E8DDF5]/60" />
              <div className="px-2 space-y-2.5 pb-2">
                <div className="h-4 w-2/3 rounded-full bg-[#E8DDF5]" />
                <div className="h-3 w-1/2 rounded-full bg-[#FAF7FC]" />
                <div className="h-8 w-full rounded-2xl bg-[#FFE0D3]/50 mt-3" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredTutors.length === 0 ? (
        <EmptyState
          variant="search"
          title="لا يوجد مدرسون بهذه المواصفات"
          description="جرّب توسيع نطاق السعر أو تغيير المحافظة أو المرحلة الدراسية للوصول إلى نتائج أكثر."
          actionLabel="عرض كل المدرسين"
          onAction={resetFilters}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTutors.map((tutor, index) => {
            const isFav = favorites.includes(tutor.id);
            const isSpotlight = index === 0 && filteredTutors.length > 2;

            return (
              <motion.article
                key={tutor.id}
                initial={{opacity: 0, y: 16}}
                animate={{opacity: 1, y: 0}}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.04, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => onSelectTutor(tutor)}
                className={`bg-white rounded-[28px] overflow-hidden shadow-[0_14px_38px_-14px_rgba(75,42,123,0.14)] hover:shadow-[0_20px_48px_-14px_rgba(75,42,123,0.22)] transition-shadow cursor-pointer group ${
                  isSpotlight
                    ? 'md:col-span-2 grid grid-cols-1 md:grid-cols-12 items-stretch'
                    : 'flex flex-col'
                }`}
              >
                {/* Photo Section */}
                <div
                  className={`relative overflow-hidden ${
                    isSpotlight
                      ? 'md:col-span-6 min-h-[260px] md:h-full'
                      : 'h-[245px]'
                  }`}
                >
                  <SafeImage
                    src={tutor.photoUrl}
                    alt={tutor.name}
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                    fallbackLabel={tutor.name}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2E1A4D]/90 via-[#2E1A4D]/30 to-transparent" />

                  <button
                    type="button"
                    aria-label={isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(tutor.id);
                    }}
                    className="absolute top-3.5 left-3.5 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        isFav
                          ? 'text-[#FF8A5B] fill-[#FF8A5B]'
                          : 'text-[#4B2A7B]'
                      }`}
                    />
                  </button>

                  <div className="absolute top-3.5 right-3.5 bg-white/95 backdrop-blur-md rounded-full px-3 py-1 flex items-center gap-1 shadow-sm">
                    <Star className="w-3.5 h-3.5 text-[#FF8A5B] fill-[#FF8A5B]" />
                    <span className="text-xs font-bold text-[#2E1A4D] tabular-nums">
                      {tutor.rating.toFixed(1)}
                    </span>
                  </div>

                  <div className="absolute bottom-4 inset-x-4 text-white">
                    <span className="text-xs font-semibold text-[#FFE0D3]">
                      {tutor.subject} · {tutor.mode}
                    </span>
                    <h2 className="font-display text-xl font-bold mt-0.5">
                      {tutor.name}
                    </h2>
                  </div>
                </div>

                {/* Details Section */}
                <div
                  className={`p-5 flex flex-col justify-between gap-4 ${
                    isSpotlight ? 'md:col-span-6 md:p-7' : 'flex-1'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#7A6C93]">
                      <span className="inline-flex items-center gap-1 text-[#4B2A7B] font-semibold">
                        <MapPin className="w-3.5 h-3.5" />
                        {tutor.city} ({tutor.neighborhood})
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>خبرة {tutor.yearsExperience} سنوات</span>
                      <span aria-hidden="true">·</span>
                      <span>{tutor.stages.join('، ')}</span>
                    </div>

                    <p className="text-sm text-[#2E1A4D]/85 leading-relaxed line-clamp-3">
                      {tutor.bio}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#FAF7FC]">
                    <div>
                      <span className="text-[11px] text-[#7A6C93] block">
                        أجرة الساعة
                      </span>
                      <span className="text-base font-extrabold text-[#4B2A7B] tabular-nums">
                        {formatIQD(tutor.pricePerHour)}
                      </span>
                    </div>
                    <span className="min-h-[40px] px-4 py-2 rounded-full bg-[#FFE0D3] text-[#2E1A4D] text-xs font-bold inline-flex items-center group-hover:bg-[#FF8A5B] group-hover:text-white transition-colors">
                      التفاصيل والحجز
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
};
