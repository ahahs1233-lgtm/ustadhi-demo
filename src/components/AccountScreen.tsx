import React, {useState} from 'react';
import {motion} from 'motion/react';
import {
  Briefcase,
  Check,
  Heart,
  MapPin,
  RotateCcw,
  Star,
} from 'lucide-react';
import {CITIES, SITE_PHOTOS, formatIQD} from '../data/mockData';
import {CityName, Tutor, UserProfile} from '../types';
import {EmptyState} from './EmptyState';
import {SafeImage} from './SafeImage';

interface AccountScreenProps {
  profile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
  favorites: string[];
  tutors: Tutor[];
  onToggleFavorite: (tutorId: string) => void;
  onSelectTutor: (tutor: Tutor) => void;
  tutorMode: boolean;
  onToggleTutorMode: () => void;
  onExploreTutors: () => void;
  onResetDemo: () => void;
}

export const AccountScreen: React.FC<AccountScreenProps> = ({
  profile,
  onSaveProfile,
  favorites,
  tutors,
  onToggleFavorite,
  onSelectTutor,
  tutorMode,
  onToggleTutorMode,
  onExploreTutors,
  onResetDemo,
}) => {
  const [name, setName] = useState(profile.name);
  const [city, setCity] = useState<CityName>(profile.city);
  const [phone, setPhone] = useState(profile.phone);
  const [savedNotice, setSavedNotice] = useState(false);

  const favoriteTutors = tutors.filter((t) => favorites.includes(t.id));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...profile,
      name: name.trim() || profile.name,
      city,
      phone: phone.trim() || profile.phone,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="space-y-8 pb-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2E1A4D]">
          حسابي والمفضلة
        </h1>
        <p className="text-sm text-[#7A6C93] mt-1">
          إدارة بياناتك الشخصية، التبديل للوحة المدرس، ومتابعة معلميك المفضلين
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Profile + Tutor Mode Card */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-[28px] p-6 shadow-[0_14px_38px_-14px_rgba(75,42,123,0.12)] space-y-5">
            <div className="flex items-center gap-4">
              <SafeImage
                src={SITE_PHOTOS.accountAvatar}
                alt={profile.name}
                className="w-16 h-16 rounded-[22px] shrink-0"
                fallbackLabel={profile.name}
              />
              <div>
                <span className="text-xs font-bold text-[#FF8A5B]">
                  {profile.roleLabel}
                </span>
                <h2 className="font-display text-xl font-bold text-[#2E1A4D]">
                  {profile.name}
                </h2>
                <p className="text-xs text-[#7A6C93]">
                  {profile.city} · نموذج محفوظ محلياً
                </p>
              </div>
            </div>

            <form onSubmit={handleSave} className="space-y-3.5 pt-2">
              <div className="space-y-1">
                <label
                  htmlFor="acc-name"
                  className="text-xs font-bold text-[#7A6C93]"
                >
                  الاسم
                </label>
                <input
                  id="acc-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full min-h-[44px] rounded-[18px] bg-[#FAF7FC] border border-[#E8DDF5] px-4 text-sm text-[#2E1A4D] focus:outline-none focus:border-[#4B2A7B]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label
                    htmlFor="acc-city"
                    className="text-xs font-bold text-[#7A6C93]"
                  >
                    المحافظة
                  </label>
                  <select
                    id="acc-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value as CityName)}
                    className="w-full min-h-[44px] rounded-[18px] bg-[#FAF7FC] border border-[#E8DDF5] px-3 text-sm text-[#2E1A4D] focus:outline-none"
                  >
                    {CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="acc-phone"
                    className="text-xs font-bold text-[#7A6C93]"
                  >
                    رقم الهاتف
                  </label>
                  <input
                    id="acc-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full min-h-[44px] rounded-[18px] bg-[#FAF7FC] border border-[#E8DDF5] px-3 text-sm text-right text-[#2E1A4D] tabular-nums focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[46px] rounded-full bg-[#4B2A7B] text-white text-sm font-bold hover:bg-[#2E1A4D] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {savedNotice ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>تم حفظ البيانات</span>
                  </>
                ) : (
                  <span>حفظ التغييرات</span>
                )}
              </button>
            </form>
          </div>

          {/* Tutor Mode Switch Card */}
          <div className="bg-[#E8DDF5]/70 rounded-[28px] p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-2xl bg-[#4B2A7B] text-white flex items-center justify-center shrink-0">
                  <Briefcase className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#2E1A4D]">
                    لوحة المدرس
                  </h3>
                  <p className="text-xs text-[#7A6C93]">
                    تبديل العرض إلى واجهة المدرس لإدارة الحصص والأوقات
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={tutorMode}
                aria-label="تفعيل لوحة المدرس"
                onClick={onToggleTutorMode}
                className={`w-14 h-8 rounded-full p-1 transition-colors shrink-0 cursor-pointer ${
                  tutorMode ? 'bg-[#FF8A5B]' : 'bg-[#4B2A7B]/30'
                }`}
              >
                <motion.span
                  layout
                  transition={{type: 'spring', stiffness: 500, damping: 32}}
                  className={`block w-6 h-6 rounded-full bg-white shadow-sm ${
                    tutorMode ? 'mr-auto' : 'ml-auto'
                  }`}
                />
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleTutorMode}
              className="w-full min-h-[44px] rounded-full bg-white text-[#4B2A7B] text-xs font-bold hover:bg-[#4B2A7B] hover:text-white transition-colors cursor-pointer"
            >
              فتح لوحة المدرس الآن
            </button>
          </div>

          {/* Reset Demo Data */}
          <button
            type="button"
            onClick={onResetDemo}
            className="w-full min-h-[44px] rounded-full bg-white text-[#7A6C93] text-xs font-semibold hover:text-[#2E1A4D] inline-flex items-center justify-center gap-2 shadow-[0_6px_18px_-8px_rgba(75,42,123,0.12)] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>إعادة ضبط بيانات النموذج التجريبي</span>
          </button>
        </div>

        {/* Favorites List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2E1A4D]">
              المعلمون المفضلون ({favoriteTutors.length})
            </h2>
          </div>

          {favoriteTutors.length === 0 ? (
            <EmptyState
              variant="favorites"
              title="قائمة المفضلة فارغة"
              description="اضغط على أيقونة القلب بجانب أي مدرس لحفظه هنا والرجوع إليه سريعاً."
              actionLabel="استكشف المدرسين"
              onAction={onExploreTutors}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {favoriteTutors.map((tutor) => (
                <motion.article
                  key={tutor.id}
                  layout
                  onClick={() => onSelectTutor(tutor)}
                  className="bg-white rounded-[28px] overflow-hidden shadow-[0_14px_35px_-14px_rgba(75,42,123,0.14)] cursor-pointer group flex flex-col"
                >
                  <div className="relative h-44 overflow-hidden">
                    <SafeImage
                      src={tutor.photoUrl}
                      alt={tutor.name}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                      fallbackLabel={tutor.name}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2E1A4D]/90 via-[#2E1A4D]/25 to-transparent" />
                    <button
                      type="button"
                      aria-label="إزالة من المفضلة"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(tutor.id);
                      }}
                      className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/95 flex items-center justify-center shadow-sm cursor-pointer"
                    >
                      <Heart className="w-4 h-4 text-[#FF8A5B] fill-[#FF8A5B]" />
                    </button>
                    <div className="absolute bottom-3 inset-x-4 text-white">
                      <span className="text-[11px] font-bold text-[#FFE0D3]">
                        {tutor.subject}
                      </span>
                      <h3 className="font-display text-lg font-bold">
                        {tutor.name}
                      </h3>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 text-[#7A6C93]">
                      <MapPin className="w-3.5 h-3.5 text-[#4B2A7B]" />
                      {tutor.city}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#2E1A4D] tabular-nums">
                      <Star className="w-3.5 h-3.5 text-[#FF8A5B] fill-[#FF8A5B]" />
                      {tutor.rating.toFixed(1)}
                    </span>
                    <span className="font-extrabold text-[#4B2A7B] tabular-nums">
                      {formatIQD(tutor.pricePerHour)}
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
