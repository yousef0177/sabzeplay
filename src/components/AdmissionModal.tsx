import React from 'react';
import { Admission } from '../types';

interface AdmissionModalProps {
  admission: Admission | null;
  onClose: () => void;
  onRequestSimilar: (admission: Admission) => void;
}

export const AdmissionModal: React.FC<AdmissionModalProps> = ({
  admission,
  onClose,
  onRequestSimilar
}) => {
  if (!admission) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-8 animate-fadeIn text-right">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 left-5 text-slate-400 hover:text-slate-800 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
          aria-label="بستن"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2 mb-4">
          <span className="material-symbols-outlined text-emerald-600 text-2xl">verified</span>
          <div>
            <h3 className="text-xl font-black text-slate-900">سند استعلام و تاییدیه رسمی پذیرش دانشگاهی</h3>
            <span className="text-[11px] text-slate-400">شناسه پرونده معتبر در دیتابیس پذیرش‌های سبز اپلای</span>
          </div>
        </div>

        {/* Formal Simulated Offer Letter Sheet */}
        <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50 space-y-5 relative overflow-hidden">
          {/* Watermark */}
          <div className="absolute right-1/2 top-1/2 -translate-y-1/2 translate-x-1/2 pointer-events-none opacity-5 select-none text-center">
            <span className="text-8xl font-black font-mono">SABZAPPLY</span>
          </div>

          {/* Top Letter Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-200 gap-2">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">OFFICIAL LETTER OF ADMISSION</span>
              <h4 className="text-lg font-black text-[#003523] mt-0.5">{admission.universityName}</h4>
              <span className="text-xs text-slate-600 font-semibold">{admission.country} {admission.countryFlag}</span>
            </div>
            <div className="text-left sm:text-right text-xs text-slate-500 font-mono">
              <div>Ref: <span className="font-bold text-slate-800">{admission.referenceNumber}</span></div>
              <div>Date: {admission.issueDate}</div>
            </div>
          </div>

          {/* Student & Degree Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            <div className="p-3 rounded-xl bg-white border border-slate-200/80">
              <span className="text-slate-400 block text-[11px] mb-0.5">نام دانشجو (متقاضی):</span>
              <span className="font-bold text-slate-900 text-sm">{admission.studentName}</span>
            </div>

            <div className="p-3 rounded-xl bg-white border border-slate-200/80">
              <span className="text-slate-400 block text-[11px] mb-0.5">مقطع و سال پذیرش:</span>
              <span className="font-bold text-slate-900">{admission.degreeLevel} — سال {admission.year}</span>
            </div>

            <div className="p-3 rounded-xl bg-white border border-slate-200/80 sm:col-span-2">
              <span className="text-slate-400 block text-[11px] mb-0.5">رشته تحصیلی پذیرفته‌شده:</span>
              <span className="font-bold text-slate-900 text-sm">{admission.program}</span>
            </div>

            <div className="p-3 rounded-xl bg-white border border-slate-200/80">
              <span className="text-slate-400 block text-[11px] mb-0.5">معدل و سوابق:</span>
              <span className="font-bold text-slate-900">{admission.gpa}</span>
            </div>

            <div className="p-3 rounded-xl bg-white border border-slate-200/80">
              <span className="text-slate-400 block text-[11px] mb-0.5">مدرک زبان ارائه شده:</span>
              <span className="font-bold text-slate-900">{admission.languageScore}</span>
            </div>
          </div>

          {/* Scholarship details */}
          <div className="p-4 rounded-xl bg-[#f0faf4] border border-emerald-300">
            <span className="text-xs font-bold text-emerald-800 block mb-1">تسهیلات و بورسیه اعطایی:</span>
            <div className="text-sm font-black text-[#003523] leading-relaxed">
              {admission.scholarshipAmount}
            </div>
          </div>

          {/* Official Counselor Case Study Note */}
          <div className="text-xs text-slate-600 bg-white p-3.5 rounded-xl border border-slate-200/80 leading-relaxed">
            <span className="font-bold text-slate-800 block mb-1">تحلیل استراتژیک مشاور ارشد سبز اپلای:</span>
            {admission.officialNotes}
          </div>

          {/* Bottom Stamp */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-[11px] text-slate-500">
            <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
              <span className="material-symbols-outlined text-base">verified</span>
              <span>تایید شده توسط دپارتمان پذیرش‌های بین‌الملل سبز اپلای</span>
            </div>
            <div className="font-mono text-[10px]">VERIFIED-SABZ-SECURE</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={handlePrint}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">print</span>
            <span>چاپ و ذخیره تاییدیه</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onRequestSimilar(admission);
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#003523] hover:bg-[#0f4d36] text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 shadow-md transition-all"
          >
            <span>بررسی شانس قبولی من در {admission.universityName}</span>
            <span className="material-symbols-outlined text-[16px] rotate-180">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};
