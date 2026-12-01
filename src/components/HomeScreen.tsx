import React, {useState} from 'react';
import {motion} from 'motion/react';
import {
  ArrowLeft,
  Heart,
  MapPin,
  Search,
  Star,
  UserCheck,
} from 'lucide-react';
import {
  EDITORIAL_GALLERY,
  HOW_IT_WORKS_STEPS,
  PARENT_TESTIMONIALS,
  SITE_PHOTOS,
  SUBJECTS,
  formatIQD,
} from '../data/mockData';
import {SubjectName, Tutor} from '../types';
import {SafeImage} from './SafeImage';
import {SubjectIcon} from './SubjectIcon';

interface HomeScreenProps {
  tutors: Tutor[];
  favorites: string[];
  onToggleFavorite: (tutorId: string) => void;
  onSelectTutor: (tutor: Tutor) => void;
  onSearchSubmit: (query: string) => void;
  onSelectSubject: (subject: SubjectName) => void;
  onOpenAllTutors: () => void;
  onOpenTutorMode: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  tutors,
  favorites,
  onToggleFavorite,
  onSelectTutor,
  onSearchSubmit,
  onSelectSubject,
  onOpenAllTutors,
  onOpenTutorMode,
}) => {
  const [searchText, setSearchText] = useState('');
  const featuredTutors = tutors.filter((t) => t.featured);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(searchText.trim());
  };

  return (
    <div className="space-y-12 md:space-y-16 pb-8">
      {/* 1. Editorial Asymmetric Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Right Column (RTL first): Headline, Tagline & Search */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="lg:col-span-6 flex flex-col justify-between bg-white rounded-[28px] p-6 md:p-10 shadow-[0_14px_40px_-14px_rgba(75,42,123,0.12)]"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8DDF5] text-[#4B2A7B] text-xs font-bold">
              <span>نموذج تجريبي من أحمد ديجتل</span>
            </div>

            <p className="text-sm font-semibold text-[#FF8A5B]">
              معلمك الخاص، بضغطة وحدة
            </p>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#2E1A4D] leading-[1.2] text-balance">
              اعثر على أفضل مدرس خصوصي لابنك
            </h1>

            <p className="text-sm md:text-base text-[#7A6C93] leading-relaxed max-w-xl">
              منصة عراقية تجمع نخبة المدرسين الخصوصيين في بغداد والمحافظات
              للدروس الحضورية والأونلاين بأسعار واضحة ومواعيد مرنة.
            </p>
          </div>

          <form onSubmit={handleSearch} className="mt-7 space-y-3">
            <div className="flex items-center gap-2 bg-[#FAF7FC] rounded-[22px] p-2 border border-[#E8DDF5] focus-within:border-[#4B2A7B] transition-colors">
              <div className="pr-3 text-[#7A6C93]">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="ابحث بالمادة، اسم المدرس، أو المحافظة..."
                className="w-full bg-transparent text-sm text-[#2E1A4D] placeholder:text-[#7A6C93]/80 focus:outline-none py-2.5"
              />
              <button
                type="submit"
                className="min-h-[44px] px-5 rounded-[18px] bg-[#4B2A7B] text-white text-sm font-semibold hover:bg-[#2E1A4D] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                ابحث الآن
              </button>
            </div>
            <div className="flex items-center justify-between text-xs text-[#7A6C93] px-1">
              <span>تغطية شاملة: بغداد · البصرة · أربيل · ديالى · النجف · الموصل</span>
            </div>
          </form>
        </motion.div>

        {/* Left Column (RTL second): Hero Photo + Purple Overlay + Floating Stat Chips */}
        <motion.div
          initial={{opacity: 0, scale: 0.98}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="lg:col-span-6 relative min-h-[300px] sm:min-h-[360px] lg:min-h-full rounded-[28px] overflow-hidden shadow-[0_18px_45px_-16px_rgba(46,26,77,0.28)]"
        >
          <SafeImage
            src={SITE_PHOTOS.hero}
            alt="جلسة تدريس خصوصي هادئة بين مدرس وطالب"
            className="w-full h-full min-h-[300px] sm:min-h-[360px] lg:h-full"
            fallbackLabel="أستاذي"
          />

          {/* Purple bottom gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#2E1A4D]/90 via-[#2E1A4D]/30 to-transparent pointer-events-none" />

          {/* Floating White Stat Chip 1 */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-white/95 backdrop-blur-md rounded-2xl px-4 py-2.5 shadow-[0_10px_25px_-6px_rgba(46,26,77,0.25)] flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-[#E8DDF5] text-[#4B2A7B] flex items-center justify-center">
              <UserCheck className="w-4 h-4" />
            </span>
            <span className="text-xs sm:text-sm font-bold text-[#2E1A4D] tabular-nums">
              +120 مدرس
            </span>
          </div>

          {/* Floating White Stat Chip 2 */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-white/95 backdrop-blur-md rounded-2xl px-4 py-2.5 shadow-[0_10px_25px_-6px_rgba(46,26,77,0.25)] flex items-center gap-2">
            <Star className="w-4 h-4 text-[#FF8A5B] fill-[#FF8A5B]" />
            <span className="text-xs sm:text-sm font-bold text-[#2E1A4D] tabular-nums">
              تقييم 4.9
            </span>
          </div>

          {/* Bottom Editorial Caption inside Hero */}
          <div className="absolute bottom-5 inset-x-5 sm:bottom-7 sm:inset-x-7 text-white flex items-end justify-between gap-4">
            <div>
              <p className="text-xs text-[#FFE0D3] font-semibold mb-1">
                دروس فردية مخصصة
              </p>
              <p className="font-display text-lg sm:text-xl font-bold leading-snug">
                حضوري في بيتك أو أونلاين بجودة عالية
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAllTutors}
              className="min-h-[44px] px-4 py-2 rounded-full bg-[#FF8A5B] text-white text-xs sm:text-sm font-bold hover:bg-[#f27848] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              استكشف المدرسين
            </button>
          </div>
        </motion.div>
      </section>

      {/* 2. Subjects Row (Soft Colored Interactive Filter Pills) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2E1A4D]">
            المواد الدراسية
          </h2>
          <button
            type="button"
            onClick={onOpenAllTutors}
            className="text-xs sm:text-sm font-semibold text-[#4B2A7B] hover:text-[#FF8A5B] transition-colors inline-flex items-center gap-1 cursor-pointer"
          >
            <span>عرض الكل</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-1">
          {SUBJECTS.map((subj) => {
            const isLilac = subj.tint === 'lilac';
            return (
              <button
                key={subj.name}
                type="button"
                onClick={() => onSelectSubject(subj.name)}
                className={`min-h-[44px] px-4 py-2.5 rounded-full flex items-center gap-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-transform active:scale-[0.97] hover:-translate-y-0.5 cursor-pointer ${
                  isLilac
                    ? 'bg-[#E8DDF5] text-[#4B2A7B] hover:bg-[#dfd0f0]'
                    : 'bg-[#FFE0D3] text-[#2E1A4D] hover:bg-[#ffd2bf]'
                }`}
              >
                <SubjectIcon subject={subj.name} className="w-4 h-4" />
                <span>{subj.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Tutors Horizontal Swipe Carousel */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2E1A4D]">
              مدرسين مميزين
            </h2>
            <p className="text-sm text-[#7A6C93] mt-1">
              اختيارات أولياء الأمور الأعلى تقييماً في المناهج العراقية
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAllTutors}
            className="min-h-[40px] px-4 py-2 rounded-full bg-[#E8DDF5] text-[#4B2A7B] text-xs sm:text-sm font-bold hover:bg-[#4B2A7B] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            كل المدرسين (12)
          </button>
        </div>

        <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-3 -mx-1 px-1">
          {featuredTutors.map((tutor, idx) => {
            const isFav = favorites.includes(tutor.id);
            return (
              <motion.article
                key={tutor.id}
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => onSelectTutor(tutor)}
                className="snap-start shrink-0 w-[280px] sm:w-[310px] rounded-[28px] bg-white shadow-[0_14px_38px_-14px_rgba(75,42,123,0.16)] overflow-hidden cursor-pointer group flex flex-col"
              >
                {/* Tall Photo with Purple Gradient Overlay */}
                <div className="relative h-[300px] overflow-hidden">
                  <SafeImage
                    src={tutor.photoUrl}
                    alt={tutor.name}
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                    fallbackLabel={tutor.name}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2E1A4D] via-[#2E1A4D]/35 to-transparent" />

                  {/* Favorite Heart Button */}
                  <button
                    type="button"
                    aria-label={isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(tutor.id);
                    }}
                    className="absolute top-3.5 left-3.5 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        isFav
                          ? 'text-[#FF8A5B] fill-[#FF8A5B]'
                          : 'text-[#4B2A7B]'
                      }`}
                    />
                  </button>

                  {/* Rating Floating Chip */}
                  <div className="absolute top-3.5 right-3.5 bg-white/95 backdrop-blur-md rounded-full px-3 py-1.5 flex items-center gap-1 shadow-sm">
                    <Star className="w-3.5 h-3.5 text-[#FF8A5B] fill-[#FF8A5B]" />
                    <span className="text-xs font-bold text-[#2E1A4D] tabular-nums">
                      {tutor.rating.toFixed(1)}
                    </span>
                  </div>

                  {/* Overlay Text at Bottom */}
                  <div className="absolute bottom-4 inset-x-4 text-white">
                    <div className="flex items-center gap-1.5 text-xs text-[#FFE0D3] font-semibold mb-1">
                      <span>{tutor.subject}</span>
                      <span aria-hidden="true">·</span>
                      <span>{tutor.stages.join(' / ')}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold leading-snug">
                      {tutor.name}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-white/85 mt-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {tutor.city} · {tutor.neighborhood}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <p className="text-xs sm:text-sm text-[#7A6C93] line-clamp-2 leading-relaxed">
                    {tutor.bio}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-[#FAF7FC]">
                    <div>
                      <span className="text-xs text-[#7A6C93] block">
                        سعر الساعة
                      </span>
                      <span className="text-sm font-extrabold text-[#4B2A7B] tabular-nums">
                        {formatIQD(tutor.pricePerHour)}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#FF8A5B] group-hover:translate-x-[-2px] transition-transform">
                      عرض الملف ←
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 4. Asymmetric Editorial Gallery Showcase (4 unique photos) */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2E1A4D]">
            تعليم مفصّل على مقاس ابنك
          </h2>
          <p className="text-sm text-[#7A6C93] mt-1">
            اختر المسار الدراسي المناسب حسب المرحلة والأسلوب المفضل
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {EDITORIAL_GALLERY.map((item, index) => {
            const colSpan =
              index === 0 || index === 3 ? 'md:col-span-7' : 'md:col-span-5';
            return (
              <motion.button
                key={item.id}
                type="button"
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{duration: 0.4, delay: index * 0.06}}
                onClick={() => onSelectSubject(item.subject)}
                className={`${colSpan} relative h-[220px] sm:h-[250px] rounded-[28px] overflow-hidden text-right group shadow-[0_14px_35px_-14px_rgba(75,42,123,0.18)] cursor-pointer`}
              >
                <SafeImage
                  src={item.photoUrl}
                  alt={item.title}
                  className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  fallbackLabel={item.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E1A4D]/90 via-[#2E1A4D]/35 to-transparent" />
                <div className="absolute bottom-5 inset-x-5 text-white">
                  <span className="text-xs font-bold text-[#FFE0D3]">
                    {item.subject}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/85 mt-1">
                    {item.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* 5. How It Works (3 Steps with Unique Photos) */}
      <section className="space-y-6">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2E1A4D]">
            كيف يشتغل أستاذي؟
          </h2>
          <p className="text-sm text-[#7A6C93] mt-1">
            ثلاث خطوات بسيطة تفصلك عن أول حصة دراسية ناجحة
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_IT_WORKS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.4, delay: idx * 0.08}}
              className={`bg-white rounded-[28px] p-4 shadow-[0_14px_36px_-14px_rgba(75,42,123,0.12)] flex flex-col gap-4 ${
                idx === 1 ? 'md:translate-y-4' : ''
              }`}
            >
              <div className="relative h-48 rounded-[20px] overflow-hidden">
                <SafeImage
                  src={item.photoUrl}
                  alt={item.title}
                  className="w-full h-full"
                  fallbackLabel={item.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E1A4D]/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 right-3 font-display text-2xl font-bold text-white tabular-nums">
                  {item.step}
                </span>
              </div>
              <div className="px-2 pb-2 space-y-1.5">
                <h3 className="font-display text-lg font-bold text-[#2E1A4D]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#7A6C93] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. Parent Testimonials */}
      <section className="space-y-6 pt-2">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2E1A4D]">
            تجارب العوائل العراقية
          </h2>
          <p className="text-sm text-[#7A6C93] mt-1">
            قصص حقيقية لأولياء أمور اختاروا أستاذي لمتابعة أبنائهم
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PARENT_TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.4, delay: idx * 0.07}}
              className={`rounded-[28px] p-6 flex flex-col justify-between gap-5 ${
                idx === 1
                  ? 'bg-[#E8DDF5]/70 text-[#2E1A4D]'
                  : 'bg-white shadow-[0_14px_36px_-14px_rgba(75,42,123,0.1)]'
              }`}
            >
              <p className="text-sm text-[#2E1A4D] leading-relaxed">
                «{t.quote}»
              </p>

              <div className="flex items-center gap-3.5 pt-2">
                <SafeImage
                  src={t.photoUrl}
                  alt={t.name}
                  className="w-12 h-12 rounded-2xl shrink-0"
                  fallbackLabel={t.name}
                />
                <div>
                  <h4 className="text-sm font-bold text-[#2E1A4D]">{t.name}</h4>
                  <p className="text-xs text-[#7A6C93]">
                    {t.studentInfo} · {t.city}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7. Teacher Registration CTA */}
      <section className="relative overflow-hidden rounded-[28px] bg-[#4B2A7B] text-white shadow-[0_20px_50px_-15px_rgba(46,26,77,0.4)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-7 sm:p-10 md:p-12 flex flex-col justify-center gap-4">
            <span className="text-xs font-bold text-[#FFE0D3]">
              انضم لنخبة المعلمين في العراق
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug text-balance">
              أنت مدرس؟ سجل كمدرس وابدأ باستقبال حجوزات الطلبة
            </h2>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
              نظّم جدولك الأسبوعي، تابع طلابك، واستعرض إحصائياتك الشهرية من
              خلال لوحة تحكم مصممة خصيصاً للمعلم العراقي.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenTutorMode}
                className="min-h-[48px] px-7 py-3 rounded-full bg-[#FF8A5B] text-white text-sm font-bold hover:bg-[#f27848] active:scale-[0.98] transition-all shadow-[0_10px_25px_-6px_rgba(255,138,91,0.55)] cursor-pointer"
              >
                افتح لوحة المدرس
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full">
            <SafeImage
              src={SITE_PHOTOS.ctaTutor}
              alt="مدرس عراقي يجهز خطة الدرس"
              className="w-full h-full min-h-[220px] lg:h-full"
              fallbackLabel="لوحة المدرس"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#4B2A7B] via-[#4B2A7B]/20 to-transparent" />
          </div>
        </div>
      </section>
    </div>
  );
};
