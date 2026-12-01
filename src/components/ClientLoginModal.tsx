import React, { useState } from 'react';

interface ClientLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ClientLoginModal: React.FC<ClientLoginModalProps> = ({
  isOpen,
  onClose
}) => {
  const [caseId, setCaseId] = useState('');
  const [password, setPassword] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (caseId.trim() && password.trim()) {
      setStatusMsg('در حال اتصال ایمن به سامانه مدیریت پرونده‌های سبز اپلای...');
      setTimeout(() => {
        setStatusMsg('پرونده با موفقیت بارگذاری شد! وضعیت فعلی: تایید مدارک و آماده‌سازی سابمیت دانشگاه.');
      }, 1200);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative text-right animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-5 left-5 text-slate-400 hover:text-slate-800 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
          aria-label="بستن"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>

        <div className="flex items-center gap-3 mb-2">
          <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">account_circle</span>
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900">ورود به پورتال پرونده</h3>
            <p className="text-xs text-slate-500">جهت پیگیری آنلاین وضعیت اپلای و نامه‌های پذیرش</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 pt-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700">
              شماره پرونده یا شماره تلفن همراه <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              dir="ltr"
              value={caseId}
              onChange={e => setCaseId(e.target.value)}
              placeholder="0912XXXXXXX یا SA-1403"
              className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700">
              رمز عبور یا کد پیامک‌شده <span className="text-rose-500">*</span>
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {statusMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 text-xs font-bold">
              {statusMsg}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#003523] hover:bg-[#0f4d36] text-white font-extrabold text-sm shadow-md transition-all active:scale-95"
          >
            ورود به پنل کاربری
          </button>
        </form>

        <div className="mt-4 pt-3 border-t border-slate-100 text-center text-xs text-slate-500">
          شماره پرونده خود را فراموش کرده‌اید؟ با واحد پشتیبانی تماس بگیرید: ۰۲۱-۹۱۰۱۸۵۹۳
        </div>
      </div>
    </div>
  );
};
