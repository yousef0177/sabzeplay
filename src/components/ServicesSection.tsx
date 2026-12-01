import React from 'react';
import { SERVICES_DATA } from '../data/servicesData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section className="w-full py-12 bg-[#faf8ff]" id="services-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-extrabold text-emerald-800 bg-[#f0faf4] px-3.5 py-1 rounded-full border border-emerald-200">
              خدمات تخصصی سبز اپلای
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              از ارزیابی رزومه تا اقامت تحصیلی در اروپا و آمریکا
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
            تمام مراحل با همراهی منتورهای فارغ‌التحصیل همان دانشگاه و رشته انجام می‌گیرد تا ریسک ریجکتی به صفر نزدیک شود.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map(service => (
            <div
              key={service.id}
              className="p-7 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#f0faf4] group-hover:bg-[#003523] text-emerald-800 group-hover:text-white flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-2xl">{service.icon}</span>
                  </div>
                  <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                    {service.estimatedTime}
                  </span>
                </div>

                <div>
                  <span className="text-xs font-black text-emerald-700 block mb-1">
                    گام {service.stepNumber}: {service.badge}
                  </span>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-[#003523] transition-colors leading-snug">
                    {service.title}
                  </h3>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {service.shortDesc}
                </p>

                <ul className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                  {service.details.slice(0, 3).map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-emerald-600 text-[16px] shrink-0 mt-0.5">
                        check_circle
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={() => onSelectService(service)}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-[#003523] text-slate-800 hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm group-hover:bg-[#003523] group-hover:text-white"
                >
                  <span>ثبت درخواست این خدمت</span>
                  <span className="material-symbols-outlined text-[16px] rotate-180">arrow_forward</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
