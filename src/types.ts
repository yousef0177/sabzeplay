export interface Admission {
  id: string;
  studentName: string;
  year: string;
  previousEducation: string;
  universityName: string;
  universityLogo?: string;
  country: string;
  countryFlag: string;
  program: string;
  degreeLevel: 'کارشناسی' | 'کارشناسی ارشد' | 'دکتری';
  gpa: string;
  languageScore: string;
  scholarshipType: 'فاند کامل (Full-Fund)' | 'بورسیه استانی DSU' | 'شهریه رایگان دولتی' | 'بدون فاند / سلف‌فاند';
  scholarshipAmount: string;
  badgeText: string;
  badgeColor?: string;
  referenceNumber: string;
  issueDate: string;
  officialNotes: string;
}

export interface ConsultationFormData {
  fullName: string;
  email: string;
  phone: string;
  age: string;
  city: string;
  maritalStatus: 'مجرد' | 'متاهل';
  targetCountry: string;
  targetDegree: string;
  fieldOfStudy: string;
  currentDegree: string;
  currentGpa: string;
  languageStatus: string;
  budgetRange: string;
  startSemester: string;
  notes: string;
}

export interface ServiceItem {
  id: string;
  stepNumber: number;
  title: string;
  shortDesc: string;
  details: string[];
  icon: string;
  badge: string;
  estimatedTime: string;
}

export interface CourseItem {
  id: string;
  title: string;
  badge: string;
  badgePopular?: boolean;
  capacityText: string;
  description: string;
  features: string[];
  price: string;
  duration: string;
}

export interface BlogPost {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  readTime: string;
  date: string;
}
