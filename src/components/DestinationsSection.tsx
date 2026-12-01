import React from 'react';
import { DESTINATIONS_INFO } from '../data/servicesData';

interface DestinationsSectionProps {
  onOpenConsultation: (countryName: string) => void;
}

export const DestinationsSection: React.FC<DestinationsSectionProps> = ({
  onOpenConsultation
}) => {
  const imagesMap: Record<string, string> = {
    italy: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAK5o7ADSnxJnWKAY7sUpf97kther8w9V3rqWFqGyY05R7cudNaJladCF1jWw42jaVI57ht05nRxpAZPADyNwmv-DLGhCL2WOERVN2Oq6O_zfWWHZfjZng-H816JYD4mVYiho-CeUrafoOFQr43qrWOFxveoD2CXo-ISOHmPTbep3ARgneSHmJFy8v--Ua6Tp61uMkP5Zn-Yg8uxNf3AQWu0BeoQHm5T7VLhfmVaMxsiNewe3WJgSfM',
    germany: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDuTAqwXc2CcRjFB_ogFa8L9UkCLaEg0XB8bolH0WZ-NqvkuF67spAdn5JkU9Ht4jE9kPNRISf1rCNWkHAR3CQuQ7ZsaOk36vE-m4zUJBM6SISVUNVN6DLg0UIxVBAIkduQhPS2Yn3drCgQAORRjgkDlnc4rmBLehBoR7IAz1XScF1UjJ7fKMJrBm56CfZTw3-6wU5lhRn2_oGLnvxmY5hGIlnPIF3btpCMNVGj-5m7dHwq_F8n0XAA',
    canada: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSs-5hixmqTAXn-3UbcvJfGfStex718HQYAOJ0iilacQxi5mi8ZkbyAZ1dm4Er-EFE1RZiWuI5nsOHrQeh5gH4BNOFHLoGXdr-Gp-d000J4qB4nA5rxmskbt-yC7vm67bWI3a6IVQAh6dlRlp5CAACPxoXXnC8wH9KPbcRpUdNcr2TZ2rPRfhe_L2VKC8qLfiadKUelPgrZELs0rThImqded5IBordXZJUweo_OjF36LmbgyTnMzVA'
  };

  return (
    <section className="w-full py-12 bg-white" id="destinations-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-extrabold text-emerald-800 bg-[#f0faf4] px-3.5 py-1 rounded-full border border-emerald-200">
            مقاصد پرطرفدار مهاجرت تحصیلی
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            بهترین کشورها برای تحصیل با کمترین هزینه و بالاترین شانس ویزا
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            بررسی شرایط اخذ ویزا، هزینه‌های اقامت، بورسیه‌های استانی و کار پس از فارغ‌التحصیلی در کشورهای تاپ دنیا
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {DESTINATIONS_INFO.map(dest => (
            <div
              key={dest.id}
              className="rounded-3xl bg-[#faf8ff] border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                {/* Destination Image with Badge */}
                <div className="h-52 relative overflow-hidden">
                  <img
                    src={imagesMap[dest.id] || imagesMap['italy']}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#003523]/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 right-4 text-white">
                    <span className="text-[11px] font-black bg-emerald-500 text-slate-950 px-3 py-1 rounded-full shadow-sm">
                      {dest.highlightBadge}
                    </span>
                    <h3 className="text-xl font-black mt-1.5 flex items-center gap-1.5">
                      <span>{dest.name}</span>
                      <span>{dest.flag}</span>
                    </h3>
                  </div>
                </div>

                {/* Destination details body */}
                <div className="p-6 space-y-4">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {dest.summary}
                  </p>

                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">شهریه دانشگاه:</span>
                      <span className="font-bold text-emerald-800">{dest.tuition}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">شرایط زبان:</span>
                      <span className="font-bold text-slate-800">{dest.language}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">اجازه کار:</span>
                      <span className="font-bold text-slate-800">{dest.workPermit}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-800 block">مزایای کلیدی:</span>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {dest.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="material-symbols-outlined text-emerald-600 text-[16px] shrink-0 mt-0.5">
                            check_circle
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <span className="text-[11px] text-slate-400 block mb-1">برخی دانشگاه‌های هدف:</span>
                    <div className="flex flex-wrap gap-1">
                      {dest.topUniversities.map((uni, i) => (
                        <span key={i} className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-semibold">
                          {uni}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => onOpenConsultation(dest.name)}
                  className="w-full py-3 rounded-xl bg-[#003523] hover:bg-[#0f4d36] text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>بررسی شرایط مهاجرت به {dest.name}</span>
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
