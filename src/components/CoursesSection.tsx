import React from 'react';
import { COURSES_DATA } from '../data/coursesData';
import { CourseItem } from '../types';

interface CoursesSectionProps {
  onRegisterCourse: (course: CourseItem) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ onRegisterCourse }) => {
  return (
    <section className="w-full py-12 bg-[#faf8ff]" id="courses-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-extrabold text-emerald-800 bg-[#f0faf4] px-3.5 py-1 rounded-full border border-emerald-200">
              آکادمی مهارتی و اپلای سبز اپلای
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              دوره‌های آموزشی و بوت‌کمپ‌های تخصصی اپلای
            </h2>
          </div>
          <div className="text-xs font-bold text-emerald-800 bg-white px-4 py-2.5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-2">
            <span className="material-symbols-outlined text-emerald-600 text-[18px]">videocam</span>
            <span>برگزاری آنلاین و تعاملی + فیلم ضبط‌شده کامل</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COURSES_DATA.map(course => (
            <div
              key={course.id}
              className={`p-7 rounded-3xl bg-white border ${
                course.badgePopular ? 'border-emerald-500 shadow-lg ring-2 ring-emerald-500/20' : 'border-slate-200 shadow-sm'
              } flex flex-col justify-between space-y-6 relative group`}
            >
              {course.badgePopular && (
                <span className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-black shadow-md">
                  پرمخاطب‌ترین دوره
                </span>
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                  <span className="bg-[#f0faf4] text-emerald-800 px-2.5 py-1 rounded-lg">
                    {course.badge}
                  </span>
                  <span>{course.capacityText}</span>
                </div>

                <h3 className="text-lg font-black text-slate-900 leading-snug">
                  {course.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {course.description}
                </p>

                <ul className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                  {course.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-emerald-600 text-[16px]">check</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] text-slate-400 block">شهریه ثبت‌نام:</span>
                  <span className="text-base font-black text-[#003523]">{course.price}</span>
                </div>

                <button
                  onClick={() => onRegisterCourse(course)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
                    course.badgePopular
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'bg-[#003523] hover:bg-[#0f4d36] text-white'
                  }`}
                >
                  ثبت‌نام دوره
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
