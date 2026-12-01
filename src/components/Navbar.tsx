import React, { useState } from 'react';

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  onOpenConsultModal: () => void;
  onOpenLoginModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  onOpenConsultModal,
  onOpenLoginModal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'صفحه اصلی' },
    { id: 'admissions', label: 'کارنامه پذیرش‌ها' },
    { id: 'consultation', label: 'درخواست مشاوره' },
    { id: 'services', label: 'خدمات ما' },
    { id: 'destinations', label: 'مهاجرت تحصیلی' },
    { id: 'courses', label: 'دوره‌ها' },
    { id: 'blog', label: 'وبلاگ' },
    { id: 'about', label: 'درباره ما' },
    { id: 'contact', label: 'تماس' },
  ];

  const handleNavClick = (tabId: string) => {
    onSelectTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 w-full z-50 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      {/* Top utility bar */}
      <div className="bg-[#003523] text-white text-[11px] sm:text-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-12 h-8 sm:h-10 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-6 shrink-0">
            <a
              href="mailto:sabzapply@gmail.com"
              className="flex items-center gap-1 sm:gap-1.5 text-white/90 hover:text-emerald-300 transition-colors"
            >
              <span className="material-symbols-outlined text-[14px] sm:text-[16px]">mail</span>
              <span className="hidden sm:inline">sabzapply@gmail.com</span>
              <span className="sm:hidden text-[10px]">ایمیل</span>
            </a>
            <span className="opacity-40">|</span>
            <a
              href="tel:02191018593"
              dir="ltr"
              className="flex items-center gap-1 sm:gap-1.5 text-white/90 hover:text-emerald-300 transition-colors text-[10px] sm:text-xs font-mono"
            >
              <span>021-91018593</span>
              <span className="material-symbols-outlined text-[14px] sm:text-[16px]">call</span>
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <span className="opacity-80 hidden md:inline text-[11px]">
              مشاوره حضوری و آنلاین: شنبه تا چهارشنبه ۹ تا ۱۸
            </span>
            <div className="flex items-center gap-1">
              <a
                href="https://t.me/sabzapply"
                target="_blank"
                rel="noreferrer"
                title="تلگرام سبز اپلای"
                className="w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <span className="material-symbols-outlined text-[12px] sm:text-[14px]">send</span>
              </a>
              <a
                href="https://instagram.com/sabzapply"
                target="_blank"
                rel="noreferrer"
                title="اینستاگرام سبز اپلای"
                className="w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <span className="material-symbols-outlined text-[12px] sm:text-[14px]">photo_camera</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="h-16 sm:h-20 bg-white/95 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-12 h-full flex items-center justify-between gap-1.5 sm:gap-4">
          {/* Logo & Navigation - Guaranteed shrink-0 and clean spacing to prevent overlap */}
          <div className="flex items-center gap-1 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-1 sm:p-2 rounded-lg text-[#003523] hover:bg-emerald-50 transition-colors shrink-0"
              aria-label="منو"
            >
              <span className="material-symbols-outlined text-[20px] sm:text-[26px]">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>

            {/* Logo Button - Zero overlap guaranteed with constrained logo width and clean typography */}
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-1 sm:gap-2.5 text-right focus:outline-none shrink-0"
            >
              <img
                src="https://lh3.googleusercontent.com/aida/AEtjO1WW9M3hcBJRRjMBzKsuEMoFIwPtL7O-e2-gYOWtDeW3NAFGevpXUv0GJSo2CVQgeWD0isSkjXpOORbaKHWPfeK__9t0YA6NG4yqvSZF4jx3itb5Sp2GhlwHZCHdggitEKQz0TN1ki9CgaJHO09gxAVGESwWyo0eS2lmMTHFdXNPLBHHMQsUqxbgwokFwEmLby9xlFjjF9-C-GW2iHm44jGlJAlG5M2KwaVCIjZJJMIbg6-Xtg7lLigJKQw"
                alt="SabzApply Logo"
                className="h-6 sm:h-8 md:h-9 w-auto max-w-[90px] sm:max-w-none object-contain shrink-0"
              />
              <div className="flex flex-col text-right justify-center">
                <span className="font-black text-[13px] sm:text-[18px] text-[#003523] leading-none whitespace-nowrap">
                  سبز اپلای
                </span>
                <span className="text-[9px] sm:text-[10px] text-slate-500 font-semibold hidden md:inline mt-0.5">
                  مشاور تخصصی مهاجرت تحصیلی
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-1 font-semibold text-sm text-slate-600 mr-2">
              {navLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-2 rounded-lg transition-all ${
                    currentTab === link.id
                      ? 'bg-[#f0faf4] text-[#003523] font-bold'
                      : 'hover:text-[#003523] hover:bg-slate-100'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Action buttons on left (RTL) - Fixed mobile padding & shrink-0 with generous clearance */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Client Portal Login (visible on md+) */}
            <button
              onClick={onOpenLoginModal}
              className="hidden md:inline-flex items-center px-4 py-2 rounded-full font-semibold text-sm text-[#003523] hover:bg-[#f0faf4] transition-all border border-[#003523]/25"
            >
              ورود مشتریان
            </button>

            {/* Free Consultation CTA */}
            <button
              onClick={onOpenConsultModal}
              className="inline-flex items-center gap-1 sm:gap-2 px-2.5 sm:px-5 py-1.5 sm:py-2.5 rounded-full bg-[#0f4d36] text-white font-bold text-[11px] sm:text-sm hover:bg-[#003523] transition-all shadow-sm hover:shadow active:scale-95 shrink-0 whitespace-nowrap"
            >
              <span>مشاوره رایگان</span>
              <span className="material-symbols-outlined text-[13px] sm:text-[18px] rotate-180 hidden sm:inline">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-5 py-4 shadow-2xl transition-all animate-fadeIn">
          <nav className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-right py-2 px-3 rounded-xl transition-all ${
                  currentTab === link.id
                    ? 'bg-[#f0faf4] text-[#003523] font-bold'
                    : 'hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            ))}

            <div className="pt-3 mt-1 border-t border-slate-200 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLoginModal();
                }}
                className="w-full py-2.5 text-center rounded-xl border border-[#003523]/25 text-[#003523] font-bold text-xs hover:bg-[#f0faf4] transition-colors"
              >
                ورود مشتریان به پنل پرونده
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultModal();
                }}
                className="w-full py-2.5 text-center rounded-xl bg-[#0f4d36] text-white font-bold text-xs hover:bg-[#003523] transition-colors"
              >
                درخواست وقت مشاوره رایگان
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
