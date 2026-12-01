import React, { useState } from 'react';

interface HeroProps {
  onOpenConsultation: (prefill?: { country?: string; degree?: string; field?: string }) => void;
  onExploreAdmissions: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenConsultation,
  onExploreAdmissions
}) => {
  const [selectedCountry, setSelectedCountry] = useState('italy');
  const [selectedDegree, setSelectedDegree] = useState('master');
  const [fieldOfStudy, setFieldOfStudy] = useState('');
  const [searchResult, setSearchResult] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const countryNames: Record<string, string> = {
      italy: 'ایتالیا (بورسیه استانی DSU تا ۸,۲۰۰ یورو)',
      germany: 'آلمان (تحصیل ۱۰۰٪ رایگان دولتی)',
      canada: 'کانادا (اجازه کار ۳ ساله پس از فارغ‌التحصیلی)',
      usa: 'آمریکا (موقعیت‌های فاند RA/TA)',
      france: 'فرانسه و اسکاندیناوی'
    };

    const degreeNames: Record<string, string> = {
      bachelor: 'کارشناسی',
      master: 'کارشناسی ارشد',
      phd: 'دکتری تخصصی (PhD)',
      college: 'کالج و دوره‌های زبان'
    };

    const msg = `برای مقطع ${degreeNames[selectedDegree]} در ${countryNames[selectedCountry]}${fieldOfStudy ? ` رشته ${fieldOfStudy}` : ''}، شرایط دریافت بورسیه و معافیت شهریه در وضعیت بسیار مطلوب ارزیابی شد!`;
    setSearchResult(msg);
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#faf8ff] pt-6 pb-16">
      {/* Background ambient blurs */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute -top-32 right-10 w-96 h-96 rounded-full bg-emerald-300/20 blur-3xl"></div>
        <div className="absolute top-48 -left-20 w-[420px] h-[420px] rounded-full bg-emerald-100/40 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-8 lg:mb-12">
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 flex flex-col gap-4 text-right">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[#f0faf4] text-[#003523] text-xs sm:text-sm font-bold border border-emerald-200/60 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>آغاز پذیرش‌های پاییز ۲۰۲۵ و زمستان ۲۰۲۶</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[46px] text-slate-900 leading-tight font-black tracking-tight">
              مسیر روشن مهاجرت تحصیلی و اخذ بورسیه با{' '}
              <span className="text-[#0f4d36] relative inline-block underline decoration-emerald-400 decoration-4">
                سبز اپلای
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              ارزیابی تخصصی پرونده، اخذ پذیرش با فاند کامل و ویزای تحصیلی در معتبرترین دانشگاه‌های ایتالیا، آلمان، کانادا و اروپا با همراهی مستقیم فارغ‌التحصیلان و مشاوران برتر دانشگاه‌های جهان.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <button
                onClick={() => onOpenConsultation()}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 rounded-full bg-[#0f4d36] hover:bg-[#003523] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all transform active:scale-95"
              >
                <span>درخواست ارزیابی رایگان رزومه</span>
                <span className="material-symbols-outlined text-[18px] rotate-180">arrow_forward</span>
              </button>

              <button
                onClick={onExploreAdmissions}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-full bg-white hover:bg-[#f0faf4] text-[#003523] border border-slate-200 font-bold text-sm transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-[20px] text-emerald-600">verified</span>
                <span>مشاهده ۱۲۸۰+ نمونه پذیرش موفق</span>
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-4">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-100 shadow-sm">
                <span className="material-symbols-outlined text-emerald-700 text-[22px]">school</span>
                <span className="text-xs font-bold text-slate-800">۱۲۰۰+ پذیرش موفق</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-100 shadow-sm">
                <span className="material-symbols-outlined text-emerald-700 text-[22px]">workspace_premium</span>
                <span className="text-xs font-bold text-slate-800">۹۸.۴٪ موفقیت ویزا</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-100 shadow-sm">
                <span className="material-symbols-outlined text-emerald-700 text-[22px]">support_agent</span>
                <span className="text-xs font-bold text-slate-800">مشاوره اولیه رایگان</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-100 shadow-sm">
                <span className="material-symbols-outlined text-emerald-700 text-[22px]">all_inclusive</span>
                <span className="text-xs font-bold text-slate-800">پشتیبانی صفر تا صد</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Imagery */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none">
              <div className="overflow-hidden rounded-3xl shadow-2xl border-4 border-white bg-white">
                <img
                  className="w-full h-80 sm:h-[400px] object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNZXZnAgEvbplqa8r4sDel9hNeqLApOclMdeJ4yUOTjHpZ5TEYtKj2RfpyLXMgf9A5jmka48PBmXQvbIolZgi1RWv9Lp5KcR4zttQLdYoB7yVqrjGpF6MSPULE0-cgw6aF5w9F9VeLQ54UdwNTpqr68pALixfUQ2NuzwgH5LFqnUOxismw_2I0EBnaqLa5xSFX_R37SS6zaNSbhZddeq4VYAS6DY_wpHytc7PBxHhTy76dMHpJpy46"
                  alt="دانشجوی موفق در دانشگاه اروپایی"
                />
              </div>

              {/* Float Card 1: DSU */}
              <div className="absolute -bottom-5 right-2 sm:-right-4 p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-100 shadow-xl flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-800">
                  <span className="material-symbols-outlined text-[22px]">euro</span>
                </div>
                <div className="flex flex-col text-right">
                  <span className="text-base sm:text-lg font-black text-[#003523]">۸,۲۰۰ یورو</span>
                  <span className="text-[11px] text-slate-500 font-semibold">بورسیه سالانه DSU ایتالیا</span>
                </div>
              </div>

              {/* Float Card 2: Top 500 guarantee */}
              <div className="absolute -top-3 left-2 sm:-left-4 p-2.5 sm:p-3 rounded-2xl bg-[#0f4d36] text-white shadow-xl flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-emerald-300">verified</span>
                <span className="text-xs font-bold">تضمین پذیرش دانشگاه‌های ممتاز</span>
              </div>
            </div>
          </div>
        </div>

        {/* Smart Scholarship Finder Form */}
        <div className="w-full p-5 sm:p-7 rounded-3xl bg-white border border-slate-200/80 shadow-xl">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-800">
              <span className="material-symbols-outlined text-[22px]">manage_search</span>
            </div>
            <div>
              <h2 className="text-base sm:text-lg text-slate-900 font-extrabold">جستجوگر هوشمند رشته و بورسیه</h2>
              <p className="text-xs text-slate-500">انتخاب سریع مقصد و مقطع متناسب با شرایط و سوابق شما</p>
            </div>
          </div>

          <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-slate-700 font-bold">مقصد تحصیلی</label>
              <div className="relative">
                <select
                  value={selectedCountry}
                  onChange={e => setSelectedCountry(e.target.value)}
                  className="w-full h-12 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs sm:text-sm font-semibold appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="italy">ایتالیا (بورسیه استانی DSU)</option>
                  <option value="germany">آلمان (تحصیل رایگان)</option>
                  <option value="canada">کانادا (اجازه کار پس از فارغ‌التحصیلی)</option>
                  <option value="usa">ایالات متحده آمریکا (فاند کامل)</option>
                  <option value="france">فرانسه و سایر کشورهای اروپایی</option>
                </select>
                <span className="material-symbols-outlined absolute left-3 top-3 pointer-events-none text-slate-400">
                  expand_more
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-slate-700 font-bold">مقطع تحصیلی مدنظر</label>
              <div className="relative">
                <select
                  value={selectedDegree}
                  onChange={e => setSelectedDegree(e.target.value)}
                  className="w-full h-12 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs sm:text-sm font-semibold appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="master">کارشناسی ارشد (Master)</option>
                  <option value="bachelor">کارشناسی (Bachelor)</option>
                  <option value="phd">دکتری و پسادکتری (PhD)</option>
                  <option value="college">کالج و دوره‌های زبان</option>
                </select>
                <span className="material-symbols-outlined absolute left-3 top-3 pointer-events-none text-slate-400">
                  expand_more
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-slate-700 font-bold">زمینه یا رشته تحصیلی</label>
              <input
                type="text"
                value={fieldOfStudy}
                onChange={e => setFieldOfStudy(e.target.value)}
                placeholder="مثال: کامپیوتر، مکانیک، مدیریت..."
                className="w-full h-12 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#003523] hover:bg-[#0f4d36] text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-[20px]">search</span>
                <span>بررسی فرصت‌های بورسیه</span>
              </button>
            </div>
          </form>

          {searchResult && (
            <div className="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-950 text-xs sm:text-sm font-bold flex flex-col sm:flex-row items-center justify-between gap-3 animate-fadeIn">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-emerald-700 text-2xl">check_circle</span>
                <span>{searchResult}</span>
              </div>
              <button
                onClick={() => onOpenConsultation({ country: selectedCountry, degree: selectedDegree, field: fieldOfStudy })}
                className="px-4 py-2 rounded-xl bg-[#003523] hover:bg-[#0f4d36] text-white text-xs font-bold shrink-0 transition-colors"
              >
                ثبت پرونده و مشاوره رایگان
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
