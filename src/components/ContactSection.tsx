import React, { useState } from 'react';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    country: 'ایتالیا',
    degree: 'کارشناسی ارشد',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      setSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        country: 'ایتالیا',
        degree: 'کارشناسی ارشد',
        message: ''
      });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <section className="w-full py-14 bg-white" id="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-extrabold text-emerald-800 bg-[#f0faf4] px-3.5 py-1 rounded-full border border-emerald-200">
            راه‌های ارتباطی و مراجعه حضوری
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            با مشاوران سبز اپلای در ارتباط باشید
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            مشاوره حضوری در دفتر تهرانپارس با تعیین وقت قبلی یا مشاوره تلفنی و آنلاین از سراسر دنیا
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details (5 cols) */}
          <div className="lg:col-span-5 space-y-4 text-right">
            {/* Address */}
            <div className="p-6 rounded-3xl bg-[#faf8ff] border border-slate-200 flex items-start gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">location_on</span>
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 text-base">دفتر مرکزی تهران</h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  تهران، تهرانپارس، بزرگراه شهید سلیمانی (رسالت شرق)، پلاک ۱۷۸، طبقه ۳، موسسه سبز اپلای
                </p>
                <span className="text-[11px] text-emerald-700 font-bold block mt-2">
                  دسترسی سریع از ایستگاه مترو تهرانپارس
                </span>
              </div>
            </div>

            {/* Phone */}
            <div className="p-6 rounded-3xl bg-[#faf8ff] border border-slate-200 flex items-start gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">call</span>
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 text-base">تماس تلفنی مستقیم</h4>
                <a
                  href="tel:02191018593"
                  dir="ltr"
                  className="text-base font-black text-[#003523] mt-1 block font-mono hover:text-emerald-700 transition-colors"
                >
                  021-91018593
                </a>
                <span className="text-xs text-slate-500 mt-1 block">
                  شنبه تا چهارشنبه ۹:۰۰ الی ۱۸:۰۰ | پنجشنبه‌ها تا ۱۴:۰۰
                </span>
              </div>
            </div>

            {/* Email */}
            <div className="p-6 rounded-3xl bg-[#faf8ff] border border-slate-200 flex items-start gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">mail</span>
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 text-base">ایمیل رسمی</h4>
                <a
                  href="mailto:sabzapply@gmail.com"
                  dir="ltr"
                  className="text-sm font-semibold text-[#003523] mt-1 block hover:text-emerald-700 transition-colors"
                >
                  sabzapply@gmail.com
                </a>
                <span className="text-xs text-slate-500 mt-1 block">
                  پاسخگویی حداکثر ظرف ۲۴ ساعت کاری
                </span>
              </div>
            </div>
          </div>

          {/* Contact Message Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#faf8ff] p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md text-right">
            <h3 className="text-lg sm:text-xl font-black text-slate-900 mb-1">
              ارسال پیام مستقیم به کارشناسان
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              فرم زیر را تکمیل نمایید تا مشاور کشور انتخابی شما در اولین فرصت تماس بگیرد.
            </p>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-300 text-center space-y-2 animate-fadeIn">
                <span className="material-symbols-outlined text-4xl text-emerald-700">check_circle</span>
                <h4 className="text-base font-black text-emerald-950">پیام شما با موفقیت ثبت شد</h4>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  کارشناسان سبز اپلای در اسرع وقت با شما تماس خواهند گرفت. از شکیبایی شما سپاسگزاریم.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700">
                      نام و نام خانوادگی <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="مثال: محمد امینی"
                      className="w-full h-11 px-3.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700">
                      شماره تماس فعال <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      dir="ltr"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="09123456789"
                      className="w-full h-11 px-3.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700">کشور مورد نظر</label>
                    <select
                      value={formData.country}
                      onChange={e => setFormData({ ...formData, country: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="ایتالیا">ایتالیا (بورسیه استانی DSU)</option>
                      <option value="آلمان">آلمان (تحصیل رایگان)</option>
                      <option value="کانادا">کانادا</option>
                      <option value="سایر">سایر مقاصد</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700">مقطع تحصیلی</label>
                    <select
                      value={formData.degree}
                      onChange={e => setFormData({ ...formData, degree: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="کارشناسی ارشد">کارشناسی ارشد</option>
                      <option value="کارشناسی">کارشناسی</option>
                      <option value="دکتری">دکتری و فاند پژوهشی</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700">پیام یا توضیح کوتاه</label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="معدل، سطح زبان یا پرسش خود را مرقوم فرمایید..."
                    className="w-full p-3.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-12 rounded-xl bg-[#003523] hover:bg-[#0f4d36] text-white font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">send</span>
                  <span>ارسال پیام به مشاور سبز اپلای</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
