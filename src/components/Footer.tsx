import React, { useState } from 'react';

interface FooterProps {
  onSelectTab: (tab: string) => void;
  onOpenConsultModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectTab,
  onOpenConsultModal
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleNav = (tabId: string) => {
    onSelectTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#003523] text-white pt-16 pb-8 border-t border-[#0f4d36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 pb-12">
        {/* Brand column */}
        <div className="sm:col-span-2 lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img
              src="https://lh3.googleusercontent.com/aida/AEtjO1WW9M3hcBJRRjMBzKsuEMoFIwPtL7O-e2-gYOWtDeW3NAFGevpXUv0GJSo2CVQgeWD0isSkjXpOORbaKHWPfeK__9t0YA6NG4yqvSZF4jx3itb5Sp2GhlwHZCHdggitEKQz0TN1ki9CgaJHO09gxAVGESwWyo0eS2lmMTHFdXNPLBHHMQsUqxbgwokFwEmLby9xlFjjF9-C-GW2iHm44jGlJAlG5M2KwaVCIjZJJMIbg6-Xtg7lLigJKQw"
              alt="SabzApply Logo"
              className="h-9 w-auto object-contain brightness-0 invert"
            />
            <span className="font-extrabold text-2xl text-white">سبز اپلای</span>
          </div>
          <p className="text-sm text-emerald-100/80 leading-relaxed max-w-md">
            ما تیم تماماً دانشجویی سبز اپلاییم؛ جمعی از دانشجویان و فارغ‌التحصیلان برترین دانشگاه‌های جهان که تجارب واقعی و تخصصی خودمان را صادقانه برای تحقق رویای تحصیلی شما به کار بسته‌ایم.
          </p>

          <div className="flex flex-col gap-2 text-xs sm:text-sm text-emerald-100/90 pt-1">
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-[18px] text-emerald-300 shrink-0 mt-0.5">
                location_on
              </span>
              <span>تهران، تهرانپارس، بزرگراه شهید سلیمانی، پلاک ۱۷۸، طبقه ۳</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-emerald-300 shrink-0">
                call
              </span>
              <span dir="ltr" className="font-mono">021-91018593</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-emerald-300 shrink-0">
                mail
              </span>
              <span>sabzapply@gmail.com</span>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://t.me/sabzapply"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-[#0f4d36] text-white flex items-center justify-center hover:bg-emerald-600 transition-colors"
              title="تلگرام"
            >
              <span className="material-symbols-outlined text-[20px]">send</span>
            </a>
            <a
              href="https://instagram.com/sabzapply"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-[#0f4d36] text-white flex items-center justify-center hover:bg-emerald-600 transition-colors"
              title="اینستاگرام"
            >
              <span className="material-symbols-outlined text-[20px]">photo_camera</span>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-base text-white mb-4">دسترسی سریع</h4>
          <ul className="flex flex-col gap-2.5 text-sm text-emerald-100/80">
            <li>
              <button onClick={() => handleNav('home')} className="hover:text-emerald-300 transition-colors text-right">
                صفحه اصلی
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('admissions')} className="hover:text-emerald-300 transition-colors text-right">
                کارنامه پذیرش‌ها
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('consultation')} className="hover:text-emerald-300 transition-colors text-right">
                فرم درخواست مشاوره
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('services')} className="hover:text-emerald-300 transition-colors text-right">
                خدمات تخصصی
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('destinations')} className="hover:text-emerald-300 transition-colors text-right">
                مهاجرت تحصیلی (کشورها)
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('courses')} className="hover:text-emerald-300 transition-colors text-right">
                دوره‌ها و بوت‌کمپ‌ها
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('blog')} className="hover:text-emerald-300 transition-colors text-right">
                وبلاگ و مقالات
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('about')} className="hover:text-emerald-300 transition-colors text-right">
                درباره ما
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('contact')} className="hover:text-emerald-300 transition-colors text-right">
                تماس با کارشناسان
              </button>
            </li>
          </ul>
        </div>

        {/* Services List */}
        <div>
          <h4 className="font-bold text-base text-white mb-4">خدمات سبز اپلای</h4>
          <ul className="flex flex-col gap-2.5 text-sm text-emerald-100/80">
            <li>
              <button onClick={() => handleNav('services')} className="hover:text-emerald-300 transition-colors text-right">
                ارزیابی پرونده تحصیلی
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('services')} className="hover:text-emerald-300 transition-colors text-right">
                نگارش انگیزه‌نامه (SOP) و رزومه
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('destinations')} className="hover:text-emerald-300 transition-colors text-right">
                بورسیه استانی DSU ایتالیا
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('courses')} className="hover:text-emerald-300 transition-colors text-right">
                آمادگی مصاحبه سفارت (Mock)
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('services')} className="hover:text-emerald-300 transition-colors text-right">
                مکاتبه با اساتید و فاند RA/TA
              </button>
            </li>
            <li>
              <button onClick={onOpenConsultModal} className="hover:text-emerald-300 transition-colors text-right">
                مشاوره ویزای دانشجویی
              </button>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="sm:col-span-2 lg:col-span-1 flex flex-col gap-3">
          <h4 className="font-bold text-base text-white">خبرنامه تحصیلی</h4>
          <p className="text-xs text-emerald-100/80 leading-relaxed">
            آخرین بورسیه‌ها و ددلاین‌های دانشگاه‌های ایتالیا، آلمان و کانادا را در ایمیل خود دریافت کنید.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col gap-2 pt-1">
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="ایمیل شما (مثال: student@mail.com)"
              dir="ltr"
              className="w-full h-11 px-3.5 rounded-xl bg-white text-slate-800 text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
            <button
              type="submit"
              className="w-full h-11 rounded-xl bg-[#006c49] hover:bg-emerald-500 hover:text-[#002113] text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
            >
              <span>عضویت در خبرنامه</span>
              <span className="material-symbols-outlined text-[18px] rotate-180">arrow_forward</span>
            </button>
          </form>

          {subscribed && (
            <div className="p-2.5 rounded-lg bg-emerald-900/80 border border-emerald-400 text-emerald-200 text-xs text-center">
              ایمیل شما با موفقیت در خبرنامه ثبت گردید!
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-6 border-t border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-200/70">
        <p>تمامی حقوق مادی و معنوی برای موسسه مهاجرت تحصیلی سبز اپلای محفوظ می‌باشد © ۱۴۰۳</p>
        <div className="flex items-center gap-4">
          <button onClick={() => handleNav('about')} className="hover:text-white transition-colors">
            قوانین و حریم خصوصی
          </button>
          <span>•</span>
          <button onClick={() => handleNav('contact')} className="hover:text-white transition-colors">
            پشتیبانی متقاضیان
          </button>
        </div>
      </div>
    </footer>
  );
};
