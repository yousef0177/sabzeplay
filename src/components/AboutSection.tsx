import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <section className="w-full py-14 bg-[#faf8ff]" id="about-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Right Narrative */}
          <div className="lg:col-span-6 space-y-5 text-right">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-emerald-800 bg-[#f0faf4] px-3.5 py-1 rounded-full border border-emerald-200">
              <span className="material-symbols-outlined text-[16px]">groups</span>
              <span>داستان و ارزش‌های خانواده سبز اپلای</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
              ما تیمی تماماً دانشجویی هستیم؛ تجربه زیسته ما مسیر روشن آینده شماست
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              سبز اپلای از دل دغدغه‌های واقعی دانشجویانی متولد شد که خودشان مسیر پر فراز و نشیب اپلای، آزمون‌های زبان، نامه‌نگاری با اساتید و مصاحبه‌های سفارت را تا دانشگاه‌های تراز اول میلان، مونیخ و تورنتو پیموده‌اند.
            </p>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              ما باور داریم که مهاجرت تحصیلی صرفاً یک معامله تجاری نیست، بلکه یک تعهد اخلاقی و همراهی دلسوزانه است. پرونده شما توسط دانشجویان رتبه برتر همان رشته و دانشگاه بررسی و مدیریت می‌شود.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <span className="material-symbols-outlined text-[#003523] text-3xl">psychology_alt</span>
                <h4 className="font-bold text-slate-900 text-sm mt-2">منتورشیپ تخصصی</h4>
                <p className="text-xs text-slate-500 mt-1">مشاوره با فارغ‌التحصیلان مقیم کشور مقصد</p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <span className="material-symbols-outlined text-[#003523] text-3xl">handshake</span>
                <h4 className="font-bold text-slate-900 text-sm mt-2">شفافیت ۱۰۰ درصدی</h4>
                <p className="text-xs text-slate-500 mt-1">دسترسی مستقیم متقاضی به پورتال اپلای</p>
              </div>
            </div>
          </div>

          {/* Left Promises Card */}
          <div className="lg:col-span-6 bg-white p-7 sm:p-9 rounded-3xl border border-slate-200 shadow-xl space-y-6 text-right">
            <h3 className="text-lg sm:text-xl font-black text-[#003523] flex items-center gap-2">
              <span className="material-symbols-outlined text-2xl text-emerald-600">workspace_premium</span>
              <span>تعهدات بنیادی موسسه سبز اپلای به متقاضیان</span>
            </h3>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#003523] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  ۱
                </span>
                <p>
                  <strong>صداقت کامل در بررسی شانس پذیرش:</strong> چنانچه شرایط فرد برای مقصدی مناسب نباشد، صادقانه اعلام شده و راهکارهای ارتقای رزومه پیشنهاد می‌شود.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#003523] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  ۲
                </span>
                <p>
                  <strong>شخصی‌سازی متون و عدم استفاده از هوش مصنوعی:</strong> کلیه متون SOP و توصیه‌نامه‌ها کاملاً انسانی و مختص دانشگاه مقصد نگارش می‌گردد.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#003523] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  ۳
                </span>
                <p>
                  <strong>پشتیبانی تا ورود و دریافت کارت اقامت:</strong> همراهی ما با صدور ویزا متوقف نشده و تا تحویل خوابگاه و افتتاح حساب بانکی ادامه دارد.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#f0faf4] border border-emerald-200 text-xs text-emerald-900 flex items-center gap-3">
              <span className="material-symbols-outlined text-2xl text-emerald-700">verified</span>
              <span>دارای دفتر رسمی مراجعه حضوری در تهرانپارس با امکان استعلام اسناد</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
