import React, {useEffect, useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {CheckCircle2} from 'lucide-react';
import {AccountScreen} from './components/AccountScreen';
import {BookingModal} from './components/BookingModal';
import {BookingsScreen} from './components/BookingsScreen';
import {HomeScreen} from './components/HomeScreen';
import {DesktopHeader, MobileBottomNav} from './components/Navigation';
import {TutorDashboardScreen} from './components/TutorDashboardScreen';
import {TutorProfileScreen} from './components/TutorProfileScreen';
import {TutorsScreen} from './components/TutorsScreen';
import {INITIAL_TUTORS} from './data/mockData';
import {
  AvailabilitySlot,
  Booking,
  BookingStatus,
  SubjectName,
  TabId,
  Tutor,
  UserProfile,
} from './types';
import {
  loadBookings,
  loadCustomSlots,
  loadFavorites,
  loadProfile,
  loadTutorMode,
  resetAllDemoData,
  saveBookings,
  saveCustomSlots,
  saveFavorites,
  saveProfile,
  saveTutorMode,
} from './utils/storage';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [selectedTutorId, setSelectedTutorId] = useState<string | null>(null);
  const [bookingTutor, setBookingTutor] = useState<Tutor | null>(null);
  const [preselectedSlot, setPreselectedSlot] = useState<
    AvailabilitySlot | undefined
  >(undefined);

  const [tutorsQuery, setTutorsQuery] = useState('');
  const [tutorsSubject, setTutorsSubject] = useState<SubjectName | 'الكل'>(
    'الكل'
  );

  const [bookings, setBookings] = useState<Booking[]>(() => loadBookings());
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());
  const [tutorMode, setTutorMode] = useState<boolean>(() => loadTutorMode());
  const [customSlots, setCustomSlots] = useState<
    Record<string, AvailabilitySlot[]>
  >(() => loadCustomSlots());

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const tutors: Tutor[] = useMemo(() => {
    return INITIAL_TUTORS.map((tutor) => {
      const added = customSlots[tutor.id] || [];
      if (added.length === 0) return tutor;
      return {
        ...tutor,
        availability: [...tutor.availability, ...added],
      };
    });
  }, [customSlots]);

  const selectedTutor = useMemo(
    () => tutors.find((t) => t.id === selectedTutorId) || null,
    [tutors, selectedTutorId]
  );

  const handleSelectTab = (tab: TabId) => {
    setSelectedTutorId(null);
    setActiveTab(tab);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleToggleFavorite = (tutorId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(tutorId);
      const next = exists
        ? prev.filter((id) => id !== tutorId)
        : [...prev, tutorId];
      saveFavorites(next);
      showToast(exists ? 'تمت الإزالة من المفضلة' : 'تم الحفظ في المفضلة');
      return next;
    });
  };

  const handleSearchFromHome = (query: string) => {
    setTutorsQuery(query);
    setTutorsSubject('الكل');
    setSelectedTutorId(null);
    setActiveTab('tutors');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleSelectSubjectFromHome = (subject: SubjectName) => {
    setTutorsQuery('');
    setTutorsSubject(subject);
    setSelectedTutorId(null);
    setActiveTab('tutors');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenTutorProfile = (tutor: Tutor) => {
    setSelectedTutorId(tutor.id);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenBooking = (tutor: Tutor, slot?: AvailabilitySlot) => {
    setPreselectedSlot(slot);
    setBookingTutor(tutor);
  };

  const handleConfirmBooking = (newBooking: Booking) => {
    setBookings((prev) => {
      const next = [newBooking, ...prev];
      saveBookings(next);
      return next;
    });
    showToast('تم حفظ الحجز في «حجوزاتي»');
  };

  const handleUpdateBookingStatus = (
    bookingId: string,
    status: BookingStatus
  ) => {
    setBookings((prev) => {
      const next = prev.map((b) =>
        b.id === bookingId ? {...b, status} : b
      );
      saveBookings(next);
      return next;
    });
    showToast(
      status === 'مؤكد'
        ? 'تم تأكيد الحجز (عرض تجريبي)'
        : 'تم إلغاء الحجز بنجاح'
    );
  };

  const handleSaveProfile = (nextProfile: UserProfile) => {
    setProfile(nextProfile);
    saveProfile(nextProfile);
    showToast('تم تحديث بيانات حسابك');
  };

  const handleToggleTutorMode = () => {
    setTutorMode((prev) => {
      const next = !prev;
      saveTutorMode(next);
      setSelectedTutorId(null);
      window.scrollTo({top: 0, behavior: 'smooth'});
      showToast(
        next ? 'تم التبديل إلى لوحة المدرس' : 'تم العودة إلى وضع الطالب'
      );
      return next;
    });
  };

  const handleAddTutorSlot = (tutorId: string, slot: AvailabilitySlot) => {
    setCustomSlots((prev) => {
      const existing = prev[tutorId] || [];
      const next = {
        ...prev,
        [tutorId]: [...existing, slot],
      };
      saveCustomSlots(next);
      return next;
    });
    showToast(`تمت إضافة موعد ${slot.day} (${slot.time})`);
  };

  const handleResetDemo = () => {
    resetAllDemoData();
    setBookings([]);
    setFavorites([]);
    setCustomSlots({});
    setTutorMode(false);
    const freshProfile = loadProfile();
    setProfile(freshProfile);
    setSelectedTutorId(null);
    setActiveTab('home');
    showToast('تمت إعادة ضبط بيانات النموذج التجريبي');
  };

  const activeBookingsCount = bookings.filter(
    (b) => b.status !== 'ملغي'
  ).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7FC] text-[#2E1A4D]">
      {/* Desktop Top Header & Compact Mobile Brand Bar */}
      <DesktopHeader
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        tutorMode={tutorMode}
        onToggleTutorMode={handleToggleTutorMode}
        bookingsCount={activeBookingsCount}
      />

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-8 pt-6 md:pt-8 pb-28 lg:pb-12">
        <AnimatePresence mode="wait">
          {tutorMode ? (
            <motion.div
              key="tutor-dashboard"
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -10}}
              transition={{duration: 0.22}}
            >
              <TutorDashboardScreen
                tutors={tutors}
                bookings={bookings}
                onAddSlot={handleAddTutorSlot}
                onExitTutorMode={handleToggleTutorMode}
              />
            </motion.div>
          ) : selectedTutor ? (
            <motion.div
              key={`profile-${selectedTutor.id}`}
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -10}}
              transition={{duration: 0.22}}
            >
              <TutorProfileScreen
                tutor={selectedTutor}
                isFavorite={favorites.includes(selectedTutor.id)}
                onToggleFavorite={() => handleToggleFavorite(selectedTutor.id)}
                onBack={() => setSelectedTutorId(null)}
                onBookClick={(slot) => handleOpenBooking(selectedTutor, slot)}
              />
            </motion.div>
          ) : (
            <motion.div
              key={`tab-${activeTab}`}
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -10}}
              transition={{duration: 0.22}}
            >
              {activeTab === 'home' && (
                <HomeScreen
                  tutors={tutors}
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                  onSelectTutor={handleOpenTutorProfile}
                  onSearchSubmit={handleSearchFromHome}
                  onSelectSubject={handleSelectSubjectFromHome}
                  onOpenAllTutors={() => {
                    setTutorsQuery('');
                    setTutorsSubject('الكل');
                    handleSelectTab('tutors');
                  }}
                  onOpenTutorMode={() => {
                    if (!tutorMode) handleToggleTutorMode();
                  }}
                />
              )}

              {activeTab === 'tutors' && (
                <TutorsScreen
                  tutors={tutors}
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                  onSelectTutor={handleOpenTutorProfile}
                  initialQuery={tutorsQuery}
                  initialSubject={tutorsSubject}
                />
              )}

              {activeTab === 'bookings' && (
                <BookingsScreen
                  bookings={bookings}
                  tutors={tutors}
                  onUpdateStatus={handleUpdateBookingStatus}
                  onSelectTutor={handleOpenTutorProfile}
                  onExploreTutors={() => handleSelectTab('tutors')}
                />
              )}

              {activeTab === 'account' && (
                <AccountScreen
                  profile={profile}
                  onSaveProfile={handleSaveProfile}
                  favorites={favorites}
                  tutors={tutors}
                  onToggleFavorite={handleToggleFavorite}
                  onSelectTutor={handleOpenTutorProfile}
                  tutorMode={tutorMode}
                  onToggleTutorMode={handleToggleTutorMode}
                  onExploreTutors={() => handleSelectTab('tutors')}
                  onResetDemo={handleResetDemo}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#E8DDF5] bg-white/60 py-8 pb-28 lg:pb-10">
        <div className="max-w-6xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right">
          <div>
            <span className="font-display text-lg font-bold text-[#4B2A7B]">
              أستاذي
            </span>
            <p className="text-xs text-[#7A6C93] mt-0.5">
              معلمك الخاص، بضغطة وحدة · نموذج تجريبي محفوظ محلياً بدون مدفوعات
              حقيقية
            </p>
          </div>
          <p className="text-xs font-bold text-[#4B2A7B]">تصميم أحمد ديجتل</p>
        </div>
      </footer>

      {/* Mobile Floating Rounded Purple Bottom Tab Bar */}
      <MobileBottomNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        tutorMode={tutorMode}
        onExitTutorMode={() => {
          setTutorMode(false);
          saveTutorMode(false);
        }}
        bookingsCount={activeBookingsCount}
      />

      {/* Booking Modal */}
      {bookingTutor && (
        <BookingModal
          tutor={bookingTutor}
          preselectedSlot={preselectedSlot}
          userProfile={profile}
          onClose={() => {
            setBookingTutor(null);
            setPreselectedSlot(undefined);
          }}
          onConfirmBooking={handleConfirmBooking}
          onGoToBookings={() => {
            setBookingTutor(null);
            setPreselectedSlot(undefined);
            setSelectedTutorId(null);
            setActiveTab('bookings');
            window.scrollTo({top: 0, behavior: 'smooth'});
          }}
        />
      )}

      {/* Arabic Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{opacity: 0, y: 20, scale: 0.96}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 12, scale: 0.96}}
            transition={{duration: 0.2}}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#2E1A4D] text-white px-5 py-3 rounded-full shadow-[0_14px_35px_-10px_rgba(46,26,77,0.5)] flex items-center gap-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap"
          >
            <CheckCircle2 className="w-4 h-4 text-[#FF8A5B] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
