import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ConsultationWizard } from './components/ConsultationWizard';
import { AdmissionsShowcase } from './components/AdmissionsShowcase';
import { ServicesSection } from './components/ServicesSection';
import { DestinationsSection } from './components/DestinationsSection';
import { CoursesSection } from './components/CoursesSection';
import { BlogSection } from './components/BlogSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { AdmissionModal } from './components/AdmissionModal';
import { ClientLoginModal } from './components/ClientLoginModal';
import { Admission, ServiceItem, CourseItem } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [consultPrefill, setConsultPrefill] = useState<{ country?: string; degree?: string; field?: string } | undefined>();
  const [selectedAdmission, setSelectedAdmission] = useState<Admission | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleOpenConsultation = (prefill?: { country?: string; degree?: string; field?: string }) => {
    setConsultPrefill(prefill);
    setCurrentTab('consultation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('فرم ارزیابی و مشاوره رایگان آماده تکمیل است.');
  };

  const handleSelectService = (service: ServiceItem) => {
    setConsultPrefill({ field: service.title });
    setCurrentTab('consultation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`خدمت انتخابی: ${service.title}`);
  };

  const handleRegisterCourse = (course: CourseItem) => {
    setConsultPrefill({ field: course.title });
    setCurrentTab('consultation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`ثبت‌نام در: ${course.title}`);
  };

  const tabsConfig = [
    { id: 'home', label: 'صفحه اصلی', icon: 'dashboard' },
    { id: 'admissions', label: 'کارنامه پذیرش‌ها', icon: 'verified' },
    { id: 'consultation', label: 'درخواست مشاوره', icon: 'calendar_month' },
    { id: 'services', label: 'خدمات ما', icon: 'home_repair_service' },
    { id: 'destinations', label: 'مهاجرت تحصیلی', icon: 'public' },
    { id: 'courses', label: 'دوره‌ها و کارگاه‌ها', icon: 'school' },
    { id: 'blog', label: 'وبلاگ و راهنماها', icon: 'article' },
    { id: 'about', label: 'درباره ما', icon: 'groups' },
    { id: 'contact', label: 'تماس با ما', icon: 'contact_support' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8ff] text-slate-800 antialiased font-sans">
      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={tab => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenConsultModal={() => handleOpenConsultation()}
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 pt-[96px] sm:pt-[120px]">
        {/* Sticky Interactive Section Controller */}
        <div className="sticky top-[96px] sm:top-[120px] z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 py-2 sm:py-3 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 text-xs sm:text-sm font-bold text-slate-700 w-full">
                <span className="hidden md:inline text-xs text-slate-400 font-bold shrink-0 ml-1">
                  بخش‌های وبسایت:
                </span>
                {tabsConfig.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setCurrentTab(tab.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 text-xs sm:text-sm ${
                      currentTab === tab.id
                        ? 'bg-[#003523] text-white shadow-md'
                        : 'bg-slate-100 text-slate-700 hover:bg-[#f0faf4] hover:text-[#003523]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-base">{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic View Display */}
        {currentTab === 'home' && (
          <div>
            <Hero
              onOpenConsultation={prefill => handleOpenConsultation(prefill)}
              onExploreAdmissions={() => {
                setCurrentTab('admissions');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* Quick interactive navigation grid */}
            <section className="py-12 bg-white border-y border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <span className="text-xs font-extrabold text-emerald-800 bg-[#f0faf4] px-3 py-1 rounded-full border border-emerald-200">
                      دسترسی مستقیم و آسان
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
                      چه خدمتی برای مهاجرت نیاز دارید؟
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      روی هر بخش کلیک کنید تا جزئیات کامل و بدون شلوغی صفحه نمایش داده شود.
                    </p>
                  </div>

                  <button
                    onClick={() => setCurrentTab('services')}
                    className="text-xs font-bold text-emerald-800 hover:text-emerald-900 flex items-center gap-1"
                  >
                    <span>مشاهده تمام خدمات</span>
                    <span className="material-symbols-outlined text-sm rotate-180">arrow_forward</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
                  <button
                    onClick={() => setCurrentTab('services')}
                    className="p-5 rounded-2xl bg-[#faf8ff] border border-slate-200 hover:border-emerald-500 hover:shadow-md transition-all text-center flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:bg-[#003523] group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-2xl">home_repair_service</span>
                    </div>
                    <span className="text-sm font-black text-slate-900">خدمات تخصصی</span>
                    <span className="text-[11px] text-slate-500">رزومه، SOP و بورس DSU</span>
                  </button>

                  <button
                    onClick={() => setCurrentTab('destinations')}
                    className="p-5 rounded-2xl bg-[#faf8ff] border border-slate-200 hover:border-emerald-500 hover:shadow-md transition-all text-center flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:bg-[#003523] group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-2xl">public</span>
                    </div>
                    <span className="text-sm font-black text-slate-900">کشورهای مقصد</span>
                    <span className="text-[11px] text-slate-500">ایتالیا، آلمان و کانادا</span>
                  </button>

                  <button
                    onClick={() => setCurrentTab('admissions')}
                    className="p-5 rounded-2xl bg-[#faf8ff] border border-slate-200 hover:border-emerald-500 hover:shadow-md transition-all text-center flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:bg-[#003523] group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-2xl">verified</span>
                    </div>
                    <span className="text-sm font-black text-slate-900">پذیرش‌های ما</span>
                    <span className="text-[11px] text-slate-500">کارنامه‌های معتبر اخیر</span>
                  </button>

                  <button
                    onClick={() => setCurrentTab('courses')}
                    className="p-5 rounded-2xl bg-[#faf8ff] border border-slate-200 hover:border-emerald-500 hover:shadow-md transition-all text-center flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:bg-[#003523] group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-2xl">school</span>
                    </div>
                    <span className="text-sm font-black text-slate-900">دوره‌ها و بوت‌کمپ</span>
                    <span className="text-[11px] text-slate-500">آموزش نگارش و مصاحبه</span>
                  </button>

                  <button
                    onClick={() => setCurrentTab('blog')}
                    className="p-5 rounded-2xl bg-[#faf8ff] border border-slate-200 hover:border-emerald-500 hover:shadow-md transition-all text-center flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:bg-[#003523] group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-2xl">article</span>
                    </div>
                    <span className="text-sm font-black text-slate-900">وبلاگ و راهنما</span>
                    <span className="text-[11px] text-slate-500">قوانین ویزا و ددلاین‌ها</span>
                  </button>

                  <button
                    onClick={() => setCurrentTab('contact')}
                    className="p-5 rounded-2xl bg-[#faf8ff] border border-slate-200 hover:border-emerald-500 hover:shadow-md transition-all text-center flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:bg-[#003523] group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-2xl">call</span>
                    </div>
                    <span className="text-sm font-black text-slate-900">تماس و مشاوره</span>
                    <span className="text-[11px] text-slate-500">دفتر تهرانپارس یا آنلاین</span>
                  </button>
                </div>

                {/* Golden Offer Banner for Italy DSU */}
                <div className="p-6 sm:p-8 rounded-3xl bg-[#003523] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                  <div className="space-y-2 text-right">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                      پیشنهاد طلایی سال ۲۰۲۵
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black">
                      بورسیه سالانه ۸,۲۰۰ یورویی استانی ایتالیا (DSU)
                    </h3>
                    <p className="text-xs sm:text-sm text-emerald-100/80 max-w-2xl leading-relaxed">
                      بدون نیاز به معدل الف یا مقالات ISI؛ تنها بر اساس شرایط اقتصادی خانواده در ایران. این بورسیه به همراه خوابگاه و تغذیه رایگان به متقاضیان تعلق می‌گیرد.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
                    <button
                      onClick={() => handleOpenConsultation({ country: 'ایتالیا (بورسیه استانی DSU)' })}
                      className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shadow-md transition-all text-center"
                    >
                      بررسی صلاحیت بورسیه DSU
                    </button>
                    <button
                      onClick={() => setCurrentTab('destinations')}
                      className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-all text-center"
                    >
                      مقایسه با سایر کشورها
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Admissions Preview in Home */}
            <AdmissionsShowcase
              onSelectAdmission={adm => setSelectedAdmission(adm)}
              onOpenConsultation={() => handleOpenConsultation()}
            />

            {/* Services Preview in Home */}
            <ServicesSection onSelectService={srv => handleSelectService(srv)} />

            {/* Destinations Preview in Home */}
            <DestinationsSection onOpenConsultation={country => handleOpenConsultation({ country })} />

            {/* About Preview */}
            <AboutSection />
          </div>
        )}

        {currentTab === 'admissions' && (
          <AdmissionsShowcase
            onSelectAdmission={adm => setSelectedAdmission(adm)}
            onOpenConsultation={() => handleOpenConsultation()}
          />
        )}

        {currentTab === 'consultation' && (
          <ConsultationWizard
            initialPrefill={consultPrefill}
            onSuccessSubmitted={() => showToast('درخواست مشاوره ثبت شد. کارشناسان ما به زودی تماس خواهند گرفت.')}
          />
        )}

        {currentTab === 'services' && (
          <ServicesSection onSelectService={srv => handleSelectService(srv)} />
        )}

        {currentTab === 'destinations' && (
          <DestinationsSection onOpenConsultation={country => handleOpenConsultation({ country })} />
        )}

        {currentTab === 'courses' && (
          <CoursesSection onRegisterCourse={crs => handleRegisterCourse(crs)} />
        )}

        {currentTab === 'blog' && <BlogSection />}

        {currentTab === 'about' && <AboutSection />}

        {currentTab === 'contact' && <ContactSection />}
      </main>

      {/* Footer */}
      <Footer
        onSelectTab={tab => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenConsultModal={() => handleOpenConsultation()}
      />

      {/* Official Admission Certificate Modal */}
      <AdmissionModal
        admission={selectedAdmission}
        onClose={() => setSelectedAdmission(null)}
        onRequestSimilar={adm => {
          setSelectedAdmission(null);
          handleOpenConsultation({ country: adm.country, degree: adm.degreeLevel, field: adm.program });
        }}
      />

      {/* Client Portal Login Modal */}
      <ClientLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#003523] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-emerald-400/40 flex items-center gap-3 animate-fadeIn">
          <span className="material-symbols-outlined text-emerald-400 text-2xl">check_circle</span>
          <span className="text-xs sm:text-sm font-bold">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
