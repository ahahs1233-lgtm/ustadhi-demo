export type SubjectName =
  | 'رياضيات'
  | 'فيزياء'
  | 'كيمياء'
  | 'أحياء'
  | 'عربي'
  | 'إنكليزي'
  | 'حاسوب'
  | 'قرآن';

export type StageName = 'ابتدائي' | 'متوسط' | 'إعدادي';

export type CityName =
  | 'بغداد'
  | 'ديالى'
  | 'البصرة'
  | 'أربيل'
  | 'النجف'
  | 'الموصل';

export type TeachingMode = 'حضوري' | 'أونلاين' | 'حضوري وأونلاين';

export type TabId = 'home' | 'tutors' | 'bookings' | 'account';

export type BookingStatus = 'قيد التأكيد' | 'مؤكد' | 'ملغي';

export interface Review {
  id: string;
  author: string;
  relation: string;
  rating: number;
  comment: string;
  date: string;
}

export interface AvailabilitySlot {
  id: string;
  day: string;
  time: string;
  isCustom?: boolean;
}

export interface Tutor {
  id: string;
  name: string;
  title: string;
  subject: SubjectName;
  otherSubjects?: SubjectName[];
  stages: StageName[];
  city: CityName;
  neighborhood: string;
  pricePerHour: number; // IQD
  rating: number;
  reviewCount: number;
  yearsExperience: number;
  studentCount: number;
  mode: TeachingMode;
  photoUrl: string;
  bio: string;
  highlights: string[];
  featured?: boolean;
  availability: AvailabilitySlot[];
  reviews: Review[];
}

export interface Booking {
  id: string;
  tutorId: string;
  tutorName: string;
  tutorSubject: SubjectName;
  tutorPhoto: string;
  tutorCity: CityName;
  dateLabel: string;
  dayName: string;
  timeSlot: string;
  mode: 'حضوري' | 'أونلاين';
  studentName: string;
  phone: string;
  notes?: string;
  pricePerHour: number;
  status: BookingStatus;
  createdAt: string;
}

export interface UserProfile {
  name: string;
  city: CityName;
  phone: string;
  roleLabel: string;
}

export interface TutorDashboardStudent {
  id: string;
  name: string;
  stage: StageName;
  subject: SubjectName;
  city: CityName;
  lessonsCompleted: number;
  nextLesson: string;
}

export interface MonthlyEarning {
  month: string;
  amount: number; // IQD
  lessons: number;
}
