import React, { useState } from 'react';
import { ConsultationFormData } from '../types';

interface ConsultationWizardProps {
  initialPrefill?: { country?: string; degree?: string; field?: string };
  onSuccessSubmitted?: () => void;
}

export const ConsultationWizard: React.FC<ConsultationWizardProps> = ({
  initialPrefill,
  onSuccessSubmitted
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [trackingCode, setTrackingCode] = useState<string>('');

  const [formData, setFormData] = useState<ConsultationFormData>({
    fullName: '',
    email: '',
    phone: '',
    age: '',
    city: '',
    maritalStatus: 'مجرد',
    targetCountry: initialPrefill?.country || 'ایتالیا (بورسیه استانی DSU)',
    targetDegree: initialPrefill?.degree || 'کارشناسی ارشد (Master)',
    fieldOfStudy: initialPrefill?.field || '',
    currentDegree: 'کارشناسی',
    currentGpa: '',
    languageStatus: 'در حال آمادگی برای آزمون زبان',
    budgetRange: 'تا ۵,۰۰۰ یورو (هدف بورسیه استانی یا رایگان)',
    startSemester: 'پاییز ۲۰۲۵ (سپتامبر/اکتبر)',
    notes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'لطفاً نام و نام خانوادگی خود را وارد نمایید.';
      if (!formData.phone.trim()) newErrors.phone = 'شماره تماس الزامی است.';
      if (!formData.age.trim()) newErrors.age = 'لطفاً سن خود را وارد نمایید.';
      if (!formData.city.trim()) newErrors.city = 'لطفاً شهر محل سکونت را وارد نمایید.';
    } else if (step === 2) {
      if (!formData.targetCountry) newErrors.targetCountry = 'انتخاب کشور مقصد الزامی است.';
      if (!formData.targetDegree) newErrors.targetDegree = 'انتخاب مقطع تحصیلی الزامی است.';
    } else if (step === 3) {
      if (!formData.currentGpa.trim()) newErrors.currentGpa = 'لطفاً معدل تقریبی یا دقیق خود را وارد نمایید.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 4));
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(currentStep)) {
      const code = `SA-${Math.floor(100000 + Math.random() * 900000)}`;
      setTrackingCode(code);
      setIsSubmitted(true);
      if (onSuccessSubmitted) onSuccessSubmitted();
    }
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setCurrentStep(1);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      age: '',
      city: '',
      maritalStatus: 'مجرد',
      targetCountry: 'ایتالیا (بورسیه استانی DSU)',
      targetDegree: 'کارشناسی ارشد (Master)',
      fieldOfStudy: '',
      currentDegree: 'کارشناسی',
      currentGpa: '',
      languageStatus: 'در حال آمادگی برای آزمون زبان',
      budgetRange: 'تا ۵,۰۰۰ یورو (هدف بورسیه استانی یا رایگان)',
      startSemester: 'پاییز ۲۰۲۵ (سپتامبر/اکتبر)',
      notes: ''
    });
  };

  return (
    <div className="w-full py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Breadcrumb & Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
            <span>خانه</span>
            <span className="material-symbols-outlined text-[14px] rotate-180">chevron_left</span>
            <span className="text-emerald-800 font-bold">درخواست مشاوره</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f0faf4] text-[#003523] text-xs font-bold mb-3 border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>شروع مسیر مهاجرت تحصیلی</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mb-3">
            درخواست مشاوره
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            اطلاعات زیر را با دقت تکمیل فرمایید تا مشاوران سبز اپلای بتوانند شرایط تحصیلی، مقصد مناسب و مسیر اقدام شما را به بهترین شکل ارزیابی کنند.
          </p>
        </div>

        {/* 4-Step Progress Indicator */}
        <div className="max-w-4xl mx-auto mb-10">
          <div className="grid grid-cols-4 gap-2 sm:gap-4 relative">
            {/* Step 1 */}
            <div
              onClick={() => currentStep > 1 && setCurrentStep(1)}
              className={`flex flex-col items-center p-2.5 sm:p-3 rounded-2xl cursor-pointer transition-all border ${
                currentStep === 1
                  ? 'bg-white border-[#0f4d36] shadow-md ring-2 ring-[#0f4d36]/20'
                  : currentStep > 1
                  ? 'bg-emerald-50 border-emerald-300'
                  : 'bg-white/60 border-slate-200 opacity-60'
              }`}
            >
              <div
                className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center mb-1.5 transition-colors ${
                  currentStep === 1
                    ? 'bg-[#0f4d36] text-white'
                    : currentStep > 1
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                <span className="material-symbols-outlined text-[20px] sm:text-[22px]">
                  {currentStep > 1 ? 'check' : 'person'}
                </span>
              </div>
              <span className={`text-[11px] sm:text-xs font-bold text-center ${currentStep === 1 ? 'text-[#0f4d36]' : 'text-slate-700'}`}>
                اطلاعات فردی
              </span>
            </div>

            {/* Step 2 */}
            <div
              onClick={() => currentStep > 2 && setCurrentStep(2)}
              className={`flex flex-col items-center p-2.5 sm:p-3 rounded-2xl cursor-pointer transition-all border ${
                currentStep === 2
                  ? 'bg-white border-[#0f4d36] shadow-md ring-2 ring-[#0f4d36]/20'
                  : currentStep > 2
                  ? 'bg-emerald-50 border-emerald-300'
                  : 'bg-white/60 border-slate-200 opacity-60'
              }`}
            >
              <div
                className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center mb-1.5 transition-colors ${
                  currentStep === 2
                    ? 'bg-[#0f4d36] text-white'
                    : currentStep > 2
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                <span className="material-symbols-outlined text-[20px] sm:text-[22px]">
                  {currentStep > 2 ? 'check' : 'explore'}
                </span>
              </div>
              <span className={`text-[11px] sm:text-xs font-bold text-center ${currentStep === 2 ? 'text-[#0f4d36]' : 'text-slate-700'}`}>
                مقصد و خدمات
              </span>
            </div>

            {/* Step 3 */}
            <div
              onClick={() => currentStep > 3 && setCurrentStep(3)}
              className={`flex flex-col items-center p-2.5 sm:p-3 rounded-2xl cursor-pointer transition-all border ${
                currentStep === 3
                  ? 'bg-white border-[#0f4d36] shadow-md ring-2 ring-[#0f4d36]/20'
                  : currentStep > 3
                  ? 'bg-emerald-50 border-emerald-300'
                  : 'bg-white/60 border-slate-200 opacity-60'
              }`}
            >
              <div
                className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center mb-1.5 transition-colors ${
                  currentStep === 3
                    ? 'bg-[#0f4d36] text-white'
                    : currentStep > 3
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                <span className="material-symbols-outlined text-[20px] sm:text-[22px]">
                  {currentStep > 3 ? 'check' : 'school'}
                </span>
              </div>
              <span className={`text-[11px] sm:text-xs font-bold text-center ${currentStep === 3 ? 'text-[#0f4d36]' : 'text-slate-700'}`}>
                سوابق تحصیلی
              </span>
            </div>

            {/* Step 4 */}
            <div
              className={`flex flex-col items-center p-2.5 sm:p-3 rounded-2xl transition-all border ${
                currentStep === 4
                  ? 'bg-white border-[#0f4d36] shadow-md ring-2 ring-[#0f4d36]/20'
                  : 'bg-white/60 border-slate-200 opacity-60'
              }`}
            >
              <div
                className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center mb-1.5 transition-colors ${
                  currentStep === 4 ? 'bg-[#0f4d36] text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                <span className="material-symbols-outlined text-[20px] sm:text-[22px]">
                  account_balance_wallet
                </span>
              </div>
              <span className={`text-[11px] sm:text-xs font-bold text-center ${currentStep === 4 ? 'text-[#0f4d36]' : 'text-slate-700'}`}>
                شرایط و بودجه
              </span>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Right Column: Active Step Form */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit}>
                {/* STEP 1: Personal Info */}
                {currentStep === 1 && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="border-b border-slate-100 pb-3">
                      <span className="text-xs text-emerald-800 font-extrabold block mb-1">مرحله ۱ از ۴</span>
                      <h3 className="text-xl font-black text-slate-900">اطلاعات فردی</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">
                          نام و نام خانوادگی <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.fullName}
                          onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="مثال: علی حسینی"
                          className={`w-full h-12 px-4 rounded-xl bg-slate-50 border ${
                            errors.fullName ? 'border-rose-400' : 'border-slate-200'
                          } text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                        />
                        {errors.fullName && <span className="text-[11px] text-rose-500">{errors.fullName}</span>}
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">آدرس ایمیل</label>
                        <input
                          type="email"
                          dir="ltr"
                          value={formData.email}
                          onChange={e => setFormData({ ...formData, email: e.target.value })}
                          placeholder="student@example.com"
                          className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>

                      {/* Phone */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">
                          شماره تماس <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="tel"
                          dir="ltr"
                          value={formData.phone}
                          onChange={e => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="09123456789"
                          className={`w-full h-12 px-4 rounded-xl bg-slate-50 border ${
                            errors.phone ? 'border-rose-400' : 'border-slate-200'
                          } text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                        />
                        <span className="text-[10px] text-slate-400">شماره‌ای معتبر و در دسترس وارد فرمایید</span>
                        {errors.phone && <span className="text-[11px] text-rose-500">{errors.phone}</span>}
                      </div>

                      {/* Age */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">
                          سن <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.age}
                          onChange={e => setFormData({ ...formData, age: e.target.value })}
                          placeholder="مثال: ۲۴"
                          className={`w-full h-12 px-4 rounded-xl bg-slate-50 border ${
                            errors.age ? 'border-rose-400' : 'border-slate-200'
                          } text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                        />
                        {errors.age && <span className="text-[11px] text-rose-500">{errors.age}</span>}
                      </div>

                      {/* City */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">
                          ساکن کدام شهر هستید؟ <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.city}
                          onChange={e => setFormData({ ...formData, city: e.target.value })}
                          placeholder="مثال: تهران، اصفهان، شیراز..."
                          className={`w-full h-12 px-4 rounded-xl bg-slate-50 border ${
                            errors.city ? 'border-rose-400' : 'border-slate-200'
                          } text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                        />
                        {errors.city && <span className="text-[11px] text-rose-500">{errors.city}</span>}
                      </div>

                      {/* Marital status */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">وضعیت تاهل</label>
                        <div className="relative">
                          <select
                            value={formData.maritalStatus}
                            onChange={e => setFormData({ ...formData, maritalStatus: e.target.value as 'مجرد' | 'متاهل' })}
                            className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          >
                            <option value="مجرد">مجرد</option>
                            <option value="متاهل">متاهل</option>
                          </select>
                          <span className="material-symbols-outlined absolute left-3 top-3.5 pointer-events-none text-slate-400">
                            expand_more
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end pt-4">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#0f4d36] hover:bg-[#003523] text-white font-bold text-sm shadow-md transition-all active:scale-95"
                      >
                        <span>مرحله بعد</span>
                        <span className="material-symbols-outlined text-[18px] rotate-180">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: Destination & Services */}
                {currentStep === 2 && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="border-b border-slate-100 pb-3">
                      <span className="text-xs text-emerald-800 font-extrabold block mb-1">مرحله ۲ از ۴</span>
                      <h3 className="text-xl font-black text-slate-900">مقصد و خدمات مورد تقاضا</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">
                          کشور مقصد اولویت اول <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                          <select
                            value={formData.targetCountry}
                            onChange={e => setFormData({ ...formData, targetCountry: e.target.value })}
                            className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          >
                            <option value="ایتالیا (بورسیه استانی DSU)">ایتالیا (بورسیه استانی DSU تا ۸,۲۰۰ یورو)</option>
                            <option value="آلمان (تحصیل رایگان)">آلمان (تحصیل رایگان دولتی)</option>
                            <option value="کانادا (کار پس از تحصیل)">کانادا (مجوز کار ۳ ساله PGWP)</option>
                            <option value="آمریکا (فاند کامل پژوهشی)">ایالات متحده آمریکا (فاند کامل)</option>
                            <option value="فرانسه و سایر کشورهای اروپایی">فرانسه / مجارستان / هلند</option>
                          </select>
                          <span className="material-symbols-outlined absolute left-3 top-3.5 pointer-events-none text-slate-400">
                            expand_more
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">
                          مقطع تحصیلی هدف <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                          <select
                            value={formData.targetDegree}
                            onChange={e => setFormData({ ...formData, targetDegree: e.target.value })}
                            className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          >
                            <option value="کارشناسی ارشد (Master)">کارشناسی ارشد (Master)</option>
                            <option value="کارشناسی (Bachelor)">کارشناسی (Bachelor)</option>
                            <option value="دکتری تخصصی (PhD)">دکتری تخصصی (PhD)</option>
                            <option value="کالج و دوره‌های زبان">کالج یا دوره زبان</option>
                          </select>
                          <span className="material-symbols-outlined absolute left-3 top-3.5 pointer-events-none text-slate-400">
                            expand_more
                          </span>
                        </div>
                      </div>

                      <div className="sm:col-span-2 flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">رشته یا زمینه تحصیلی مدنظر</label>
                        <input
                          type="text"
                          value={formData.fieldOfStudy}
                          onChange={e => setFormData({ ...formData, fieldOfStudy: e.target.value })}
                          placeholder="مثال: هوش مصنوعی، مهندسی مکانیک، مدیریت، معماری، بیوتکنولوژی..."
                          className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                    </div>

                    <div className="flex justify-between pt-4">
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-50 transition-all"
                      >
                        مرحله قبل
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#0f4d36] hover:bg-[#003523] text-white font-bold text-sm shadow-md transition-all active:scale-95"
                      >
                        <span>مرحله بعد</span>
                        <span className="material-symbols-outlined text-[18px] rotate-180">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: Educational History */}
                {currentStep === 3 && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="border-b border-slate-100 pb-3">
                      <span className="text-xs text-emerald-800 font-extrabold block mb-1">مرحله ۳ از ۴</span>
                      <h3 className="text-xl font-black text-slate-900">سوابق تحصیلی و زبان</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">آخرین مدرک اخذ شده یا در حال تحصیل</label>
                        <div className="relative">
                          <select
                            value={formData.currentDegree}
                            onChange={e => setFormData({ ...formData, currentDegree: e.target.value })}
                            className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          >
                            <option value="کارشناسی">کارشناسی (لیسانس)</option>
                            <option value="کارشناسی ارشد">کارشناسی ارشد (فوق لیسانس)</option>
                            <option value="دیپلم / پیش‌دانشگاهی">دیپلم متوسطه یا پیش‌دانشگاهی</option>
                            <option value="دکتری">دکتری تخصصی</option>
                          </select>
                          <span className="material-symbols-outlined absolute left-3 top-3.5 pointer-events-none text-slate-400">
                            expand_more
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">
                          معدل کل (از ۲۰) <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.currentGpa}
                          onChange={e => setFormData({ ...formData, currentGpa: e.target.value })}
                          placeholder="مثال: ۱۶.۷۵"
                          className={`w-full h-12 px-4 rounded-xl bg-slate-50 border ${
                            errors.currentGpa ? 'border-rose-400' : 'border-slate-200'
                          } text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                        />
                        {errors.currentGpa && <span className="text-[11px] text-rose-500">{errors.currentGpa}</span>}
                      </div>

                      <div className="sm:col-span-2 flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">وضعیت مدرک زبان خارجی</label>
                        <div className="relative">
                          <select
                            value={formData.languageStatus}
                            onChange={e => setFormData({ ...formData, languageStatus: e.target.value })}
                            className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          >
                            <option value="دارای مدرک معتبر (IELTS / TOEFL / Duolingo / Goethe)">
                              دارای مدرک زبان رسمی (آیلتس، تافل، دولینگو یا گوته)
                            </option>
                            <option value="در حال آمادگی برای آزمون زبان">
                              در حال مطالعه و آماده‌سازی برای آزمون در ماه‌های آتی
                            </option>
                            <option value="نیاز به راهنمایی در انتخاب آزمون دارم">
                              نیاز به راهنمایی و تعیین سطح زبان دارم
                            </option>
                            <option value="علاقه‌مند به دوره‌های پذیرش کاندیشنال یا بدون مدرک زبان">
                              علاقه‌مند به دوره‌های پذیرش مشروط (Conditional) یا بدون مدرک زبان اولیه
                            </option>
                          </select>
                          <span className="material-symbols-outlined absolute left-3 top-3.5 pointer-events-none text-slate-400">
                            expand_more
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between pt-4">
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-50 transition-all"
                      >
                        مرحله قبل
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#0f4d36] hover:bg-[#003523] text-white font-bold text-sm shadow-md transition-all active:scale-95"
                      >
                        <span>مرحله بعد</span>
                        <span className="material-symbols-outlined text-[18px] rotate-180">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 4: Budget & Submit */}
                {currentStep === 4 && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="border-b border-slate-100 pb-3">
                      <span className="text-xs text-emerald-800 font-extrabold block mb-1">مرحله ۴ از ۴</span>
                      <h3 className="text-xl font-black text-slate-900">شرایط، بودجه و ثبت نهایی</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">بازه بودجه مالی سالانه در دسترس</label>
                        <div className="relative">
                          <select
                            value={formData.budgetRange}
                            onChange={e => setFormData({ ...formData, budgetRange: e.target.value })}
                            className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          >
                            <option value="تا ۵,۰۰۰ یورو (هدف بورسیه استانی یا رایگان)">
                              تا ۵,۰۰۰ یورو (اولویت ۱۰۰٪ بورسیه استانی DSU یا رایگان)
                            </option>
                            <option value="بین ۵,۰۰۰ تا ۱۰,۰۰۰ یورو سالانه">
                              بین ۵,۰۰۰ تا ۱۰,۰۰۰ یورو سالانه
                            </option>
                            <option value="بالای ۱۰,۰۰۰ یورو سالانه (کانادا / انگلستان)">
                              بالای ۱۰,۰۰۰ یورو سالانه (کانادا یا شهریه‌دار)
                            </option>
                          </select>
                          <span className="material-symbols-outlined absolute left-3 top-3.5 pointer-events-none text-slate-400">
                            expand_more
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">نیم‌سال تحصیلی مدنظر جهت اعزام</label>
                        <div className="relative">
                          <select
                            value={formData.startSemester}
                            onChange={e => setFormData({ ...formData, startSemester: e.target.value })}
                            className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          >
                            <option value="پاییز ۲۰۲۵ (سپتامبر/اکتبر)">پاییز ۲۰۲۵ (سپتامبر/اکتبر)</option>
                            <option value="زمستان ۲۰۲۶ (ژانویه/فوریه)">زمستان ۲۰۲۶ (ژانویه/فوریه)</option>
                            <option value="پاییز ۲۰۲۶">پاییز ۲۰۲۶ به بعد</option>
                          </select>
                          <span className="material-symbols-outlined absolute left-3 top-3.5 pointer-events-none text-slate-400">
                            expand_more
                          </span>
                        </div>
                      </div>

                      <div className="sm:col-span-2 flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">توضیحات تکمیلی یا سوالات شما</label>
                        <textarea
                          rows={3}
                          value={formData.notes}
                          onChange={e => setFormData({ ...formData, notes: e.target.value })}
                          placeholder="اگر نکته‌ای درباره گپ تحصیلی، سابقه کار، وضعیت نظام وظیفه یا سوال خاصی دارید مرقوم فرمایید..."
                          className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                    </div>

                    <div className="flex justify-between pt-4">
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-50 transition-all"
                      >
                        مرحله قبل
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#003523] hover:bg-[#0f4d36] text-white font-extrabold text-sm shadow-xl transition-all active:scale-95"
                      >
                        <span className="material-symbols-outlined text-[20px]">send</span>
                        <span>ثبت نهایی درخواست مشاوره رایگان</span>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            ) : (
              /* Success confirmation state */
              <div className="text-center py-8 space-y-5 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-4xl">task_alt</span>
                </div>
                <h3 className="text-2xl font-black text-slate-900">
                  درخواست شما با موفقیت ثبت شد!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  مشاور ارشد سبز اپلای شرایط تحصیلی و شانس بورسیه شما را بررسی نموده و حداکثر ظرف ۲۴ ساعت کاری با شماره ثبت‌شده تماس خواهد گرفت.
                </p>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 inline-block text-right min-w-[280px]">
                  <div className="text-xs text-slate-500 mb-1">کد پیگیری پرونده شما:</div>
                  <div className="text-lg font-mono font-black text-[#0f4d36]">{trackingCode}</div>
                  <div className="text-[11px] text-slate-400 mt-1">این کد به شماره تلفن همراه شما نیز پیامک خواهد شد.</div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={resetForm}
                    className="px-6 py-2.5 rounded-xl border border-[#0f4d36] text-[#0f4d36] font-bold text-xs hover:bg-emerald-50 transition-colors"
                  >
                    ثبت درخواست مشاوره برای متقاضی دیگر
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Left Column: Reassurance Cards */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* Card 1: Advisor Review */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#f0faf4] text-emerald-800 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">manage_accounts</span>
              </div>
              <div className="text-right">
                <h4 className="text-sm font-bold text-slate-900 mb-1">بررسی توسط مشاور</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  اطلاعات برای شناخت دقیق‌تر شرایط تحصیلی و انتخاب مسیر مناسب بررسی می‌شود.
                </p>
              </div>
            </div>

            {/* Card 2: Multi-step & Quick */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#f0faf4] text-emerald-800 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">schedule</span>
              </div>
              <div className="text-right">
                <h4 className="text-sm font-bold text-slate-900 mb-1">فرم مرحله‌ای و سریع</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  فرم در چهار بخش کوتاه تنظیم شده تا بتوانید با آرامش و بدون سردرگمی آن را تکمیل کنید.
                </p>
              </div>
            </div>

            {/* Card 3: Confidential */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#f0faf4] text-emerald-800 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">shield</span>
              </div>
              <div className="text-right">
                <h4 className="text-sm font-bold text-slate-900 mb-1">اطلاعات محرمانه</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  اطلاعات شخصی فقط برای ارزیابی درخواست مشاوره استفاده خواهد شد.
                </p>
              </div>
            </div>

            {/* Card 4: Dark Green Before Submitting Warning */}
            <div className="p-5 rounded-2xl bg-[#003523] text-white shadow-md flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">check_circle</span>
              </div>
              <div className="text-right">
                <h4 className="text-sm font-bold text-white mb-1">قبل از ارسال</h4>
                <p className="text-xs text-emerald-100/85 leading-relaxed">
                  معدل، بودجه، مدرک زبان و زمان مدنظر خود را دقیق وارد نمایید؛ ارزیابی اصولی نیازمند اطلاعات واقعی است.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Reassurance Banner */}
        <div className="mt-10 p-6 sm:p-7 rounded-3xl bg-[#f0faf4] border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-right">
            <div className="w-11 h-11 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-2xl">verified_user</span>
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-extrabold text-slate-900">
                آماده‌اید مسیر اپلای خود را آغاز کنید؟
              </h4>
              <p className="text-xs text-slate-600 mt-0.5">
                مشاوره اولیه کاملاً رایگان است — بدون هیچ‌گونه تعهد مالی
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setCurrentStep(1);
              window.scrollTo({ top: 300, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#003523] hover:bg-[#0f4d36] text-white font-bold text-xs sm:text-sm shadow-md transition-all shrink-0 active:scale-95"
          >
            <span>درخواست مشاوره رایگان</span>
            <span className="material-symbols-outlined text-[16px] rotate-180">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};
