import React, { useState, useMemo } from 'react';
import { ADMISSIONS_DATA } from '../data/admissionsData';
import { Admission } from '../types';

interface AdmissionsShowcaseProps {
  onSelectAdmission: (admission: Admission) => void;
  onOpenConsultation: () => void;
}

export const AdmissionsShowcase: React.FC<AdmissionsShowcaseProps> = ({
  onSelectAdmission,
  onOpenConsultation
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [countryFilter, setCountryFilter] = useState('همه');
  const [degreeFilter, setDegreeFilter] = useState('همه');
  const [scholarshipFilter, setScholarshipFilter] = useState('همه');
  const [yearFilter, setYearFilter] = useState('همه');

  const countries = ['همه', 'ایتالیا', 'آلمان', 'کانادا', 'فرانسه', 'هلند', 'مجارستان'];
  const degrees = ['همه', 'کارشناسی', 'کارشناسی ارشد', 'دکتری'];
  const scholarships = ['همه', 'فاند کامل (Full-Fund)', 'بورسیه استانی DSU', 'شهریه رایگان دولتی', 'بدون فاند / سلف‌فاند'];
  const years = ['همه', '۲۰۲۴', '۲۰۲۳', '۲۰۲۲'];

  const filteredAdmissions = useMemo(() => {
    return ADMISSIONS_DATA.filter(item => {
      // Search term
      const matchesSearch =
        searchTerm === '' ||
        item.universityName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.program.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.studentName.includes(searchTerm) ||
        item.languageScore.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.gpa.includes(searchTerm);

      // Country
      const matchesCountry = countryFilter === 'همه' || item.country === countryFilter;

      // Degree
      const matchesDegree = degreeFilter === 'همه' || item.degreeLevel === degreeFilter;

      // Scholarship
      const matchesScholarship = scholarshipFilter === 'همه' || item.scholarshipType === scholarshipFilter;

      // Year
      const matchesYear = yearFilter === 'همه' || item.year === yearFilter;

      return matchesSearch && matchesCountry && matchesDegree && matchesScholarship && matchesYear;
    });
  }, [searchTerm, countryFilter, degreeFilter, scholarshipFilter, yearFilter]);

  const clearFilters = () => {
    setSearchTerm('');
    setCountryFilter('همه');
    setDegreeFilter('همه');
    setScholarshipFilter('همه');
    setYearFilter('همه');
  };

  return (
    <section className="w-full py-10 bg-white" id="admissions-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
        {/* Header Block (Exact replica of Image 4) */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f0faf4] text-emerald-800 text-xs font-bold border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>شفافیت کامل و اسناد مستند پرونده‌ها</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            کارنامه پذیرش‌ها و ویزاهای موفق دانشجویان سبز اپلای
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
            بیش از ۱۲۰۰ موفقیت ثبت‌شده در معتبرترین دانشگاه‌های اروپا، آمریکای شمالی و آسیا همراه با بورسیه‌های تحصیلی کامل و استانی. هر پرونده یک مسیر منحصر‌به‌فرد از تلاش و استراتژی اصولی بوده است.
          </p>
        </div>

        {/* 4 Statistics Metrics (Exact from Image 4) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-[#003523] text-white flex items-center justify-between shadow-md">
            <div>
              <div className="text-2xl sm:text-3xl font-black font-mono">+1,240</div>
              <div className="text-xs text-emerald-200 mt-1">پذیرش تحصیلی رسمی تایید شده</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">verified</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#f0faf4] border border-emerald-200/80 flex items-center justify-between">
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#003523] font-mono">€3,200,000+</div>
              <div className="text-xs text-slate-600 mt-1">مجموع بورسیه‌های نقدی و معافیت شهریه</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">savings</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#f0faf4] border border-emerald-200/80 flex items-center justify-between">
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#003523] font-mono">۳۵ روز کاری</div>
              <div className="text-xs text-slate-600 mt-1">میانگین زمان پردازش و اخذ پذیرش</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">schedule</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#f0faf4] border border-emerald-200/80 flex items-center justify-between">
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#003523] font-mono">۹۸.۴٪</div>
              <div className="text-xs text-slate-600 mt-1">موفقیت صدور ویزا در سال ۲۰۲۲-۲۰۲۴</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">verified_user</span>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar (Exact from Image 4) */}
        <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
          {/* Top row: search + results info */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            <div className="relative flex-1">
              <span className="material-symbols-outlined absolute right-3.5 top-3 text-slate-400">search</span>
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="جستجو در بین کارنامه‌ها (نام دانشگاه، رشته تحصیلی، معدل یا مدرک زبان)..."
                className="w-full h-11 pr-11 pl-4 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 text-xs font-bold">
              <span className="text-slate-600 bg-white px-3 py-2 rounded-xl border border-slate-200">
                {filteredAdmissions.length} مورد نمایش داده شده
              </span>
              {(searchTerm || countryFilter !== 'همه' || degreeFilter !== 'همه' || scholarshipFilter !== 'همه' || yearFilter !== 'همه') && (
                <button
                  onClick={clearFilters}
                  className="text-rose-600 hover:text-rose-700 flex items-center gap-1 bg-white px-3 py-2 rounded-xl border border-rose-200"
                >
                  <span className="material-symbols-outlined text-[16px]">restart_alt</span>
                  <span>پاکسازی فیلترها</span>
                </button>
              )}
            </div>
          </div>

          {/* Filter Pills Groups */}
          <div className="flex flex-col gap-2.5 text-xs">
            {/* Country */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-slate-500 font-bold ml-2 shrink-0">کشور:</span>
              {countries.map(c => (
                <button
                  key={c}
                  onClick={() => setCountryFilter(c)}
                  className={`px-3 py-1.5 rounded-full font-bold transition-all ${
                    countryFilter === c
                      ? 'bg-[#003523] text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-200/80 border border-slate-200'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Degree */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-slate-500 font-bold ml-2 shrink-0">مقطع:</span>
              {degrees.map(d => (
                <button
                  key={d}
                  onClick={() => setDegreeFilter(d)}
                  className={`px-3 py-1.5 rounded-full font-bold transition-all ${
                    degreeFilter === d
                      ? 'bg-[#003523] text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-200/80 border border-slate-200'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            {/* Scholarship */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-slate-500 font-bold ml-2 shrink-0">بورسیه:</span>
              {scholarships.map(s => (
                <button
                  key={s}
                  onClick={() => setScholarshipFilter(s)}
                  className={`px-3 py-1.5 rounded-full font-bold transition-all ${
                    scholarshipFilter === s
                      ? 'bg-[#003523] text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-200/80 border border-slate-200'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Year */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-slate-500 font-bold ml-2 shrink-0">سال:</span>
              {years.map(y => (
                <button
                  key={y}
                  onClick={() => setYearFilter(y)}
                  className={`px-3 py-1.5 rounded-full font-bold transition-all ${
                    yearFilter === y
                      ? 'bg-[#003523] text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-200/80 border border-slate-200'
                  }`}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Admissions Cards Grid (Exact layout from Image 4) */}
        {filteredAdmissions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAdmissions.map(item => (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between p-6 group"
              >
                <div className="space-y-4">
                  {/* Top tags row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200 flex items-center gap-1">
                      <span>{item.country}</span>
                      <span>{item.countryFlag}</span>
                    </span>

                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-extrabold border border-emerald-200 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">verified</span>
                      <span>{item.badgeText}</span>
                    </span>
                  </div>

                  {/* Student info */}
                  <div className="flex items-center gap-3 pt-1">
                    <div className="w-10 h-10 rounded-full bg-[#0f4d36] text-white font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
                      {item.studentName.charAt(0)}
                    </div>
                    <div className="text-right overflow-hidden">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm text-slate-900">{item.studentName}</span>
                        <span className="text-[11px] text-slate-400 font-mono">{item.year}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">{item.previousEducation}</p>
                    </div>
                  </div>

                  {/* University & Program */}
                  <div className="pt-2 border-t border-slate-100">
                    <h3 className="text-lg font-black text-slate-900 leading-snug group-hover:text-[#0f4d36] transition-colors">
                      {item.universityName}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                      {item.program}
                    </p>
                  </div>

                  {/* Grades & Language Scores */}
                  <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                      <span className="text-[10px] text-slate-400 block">معدل کارشناسی / دیپلم:</span>
                      <span className="font-black text-slate-800">{item.gpa}</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                      <span className="text-[10px] text-slate-400 block">مدرک زبان:</span>
                      <span className="font-black text-slate-800">{item.languageScore}</span>
                    </div>
                  </div>

                  {/* Scholarship Banner in Card */}
                  <div className="p-3 rounded-xl bg-[#f0faf4] border border-emerald-200 text-right">
                    <span className="text-[10px] text-emerald-800 font-bold block mb-0.5">بورسیه و کمک‌هزینه:</span>
                    <span className="text-xs font-black text-[#003523] leading-tight block">
                      {item.scholarshipAmount}
                    </span>
                  </div>
                </div>

                {/* Card Action Button */}
                <div className="pt-5 mt-4 border-t border-slate-100">
                  <button
                    onClick={() => onSelectAdmission(item)}
                    className="w-full py-3 rounded-xl bg-slate-100 hover:bg-[#003523] text-slate-800 hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm group-hover:bg-[#003523] group-hover:text-white"
                  >
                    <span>مشاهده نامه پذیرش رسمی</span>
                    <span className="material-symbols-outlined text-[16px] rotate-180">arrow_forward</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-slate-50 rounded-3xl border border-slate-200 space-y-3">
            <span className="material-symbols-outlined text-4xl text-slate-400">filter_alt_off</span>
            <p className="text-sm font-bold text-slate-700">هیچ کارنامه‌ای با این مشخصات یافت نشد.</p>
            <button
              onClick={clearFilters}
              className="px-4 py-2 rounded-xl bg-[#003523] text-white text-xs font-bold"
            >
              پاکسازی فیلترها و مشاهده همه
            </button>
          </div>
        )}

        {/* Reassurance Cards (Exact from Image 4) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          {/* Card 1: DSU Specialization */}
          <div className="p-6 rounded-3xl bg-[#003523] text-white shadow-lg flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">account_balance</span>
              </div>
              <h3 className="text-base font-black">تخصص ویژه در بورسیه‌های استانی ایتالیا</h3>
              <p className="text-xs text-emerald-100/85 leading-relaxed">
                بورسیه‌های استانی مانند DSU، LazioDisco و ER.GO نیازی به مقالات متعدد یا معدل الف ندارند! با ترجمه اصولی مدارک مالی سرپرست، شانس بهره‌مندی از تحصیل رایگان در اروپا را خواهید داشت.
              </p>
            </div>
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-1.5 text-xs text-emerald-300 font-extrabold hover:text-white transition-colors"
            >
              <span>مطالعه شرایط بورسیه استانی</span>
              <span className="material-symbols-outlined text-sm rotate-180">arrow_forward</span>
            </button>
          </div>

          {/* Card 2: 100% Authentic */}
          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">verified_user</span>
              </div>
              <h3 className="text-base font-black text-slate-900">اصالت ۱۰۰٪ نامه‌های پذیرش</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                تمامی مستندات ارائه‌شده با رضایت کامل دانشجو و با حفظ محرمانگی اطلاعات هویتی شخصی (مانند کد ملی، شماره پاسپورت و آدرس) برای عموم متقاضیان شفاف‌سازی شده است.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
              <span className="material-symbols-outlined text-base">check_circle</span>
              <span>امکان استعلام حضوری در دفتر تهران</span>
            </div>
          </div>

          {/* Card 3: Senior Advisory Council Quote */}
          <div className="p-6 rounded-3xl bg-[#f0faf4] border border-emerald-200 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <span className="material-symbols-outlined text-3xl text-emerald-700">format_quote</span>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                «هدف ما فقط ارسال اپلیکیشن نیست؛ سبز اپلای با تکیه بر تجربه زیسته دانشجویانی که خودشان در این دانشگاه‌ها درس خوانده‌اند، دقیق‌ترین سناریوی ممکن را برای شانس ماکزیمم فاند شما می‌چیند.»
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2 border-t border-emerald-200/60">
              <div className="w-8 h-8 rounded-full bg-[#003523] text-white text-xs font-bold flex items-center justify-center">
                سبز
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">شورای مشاوران ارشد</span>
                <span className="text-[10px] text-slate-500">دانشجویان پلی‌تکنیک میلان و مونیخ</span>
              </div>
            </div>
          </div>
        </div>

        {/* Big Bottom Action Banner (Exact from Image 4) */}
        <div className="p-7 sm:p-10 rounded-3xl bg-[#003523] text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-3 text-right max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
              <span className="material-symbols-outlined text-sm">assignment</span>
              <span>تحلیل رایگان پورتفولیو و رزومه</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">
              آیا شرایط شما برای دریافت بورسیه و پذیرش مناسب است؟
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
              فرم ارزیابی رایگان را تکمیل نمایید تا مشاوران ارشد ما (دانشجویان دانشگاه‌های هدف شما) شرایط دقیق معدل، مدرک زبان، رشته و بودجه‌تان را به صورت تخصصی بررسی کنند.
            </p>
            <div className="flex items-center gap-4 text-[11px] text-emerald-200 pt-1">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[15px]">check</span>
                پاسخگویی حداکثر در ۲۴ ساعت
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[15px]">check</span>
                بررسی واقع‌بینانه بدون وعده کذب
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm shadow-md transition-all active:scale-95"
            >
              <span>شروع ارزیابی رایگان</span>
              <span className="material-symbols-outlined text-sm rotate-180">arrow_forward</span>
            </button>
            <a
              href="tel:02191018593"
              dir="ltr"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition-all font-mono"
            >
              <span className="material-symbols-outlined text-base">call</span>
              <span>021-91018593</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
