import React from 'react';
import { Star, Clock, User, BarChart3 } from 'lucide-react';
import { Course } from '../types';
import { formatRupiah } from '../lib/utils';
import { motion } from 'motion/react';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-brand-500/10 transition-all group"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img 
          src={course.image} 
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur shadow-sm rounded-full text-[10px] font-bold uppercase tracking-wider text-brand-600">
          {course.category}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1 px-2 py-0.5 bg-yellow-50 rounded text-yellow-700 text-xs font-bold">
            <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
            {course.rating}
          </div>
          <span className="text-xs text-slate-400 font-medium">({course.students} Siswa)</span>
        </div>
        
        <h3 className="text-lg font-bold text-slate-900 mb-3 leading-tight group-hover:text-brand-600 transition-colors line-clamp-2 min-h-[3.5rem]">
          {course.title}
        </h3>
        
        <div className="flex items-center gap-3 mb-6 text-slate-500 text-xs">
          <div className="flex items-center gap-1">
            <User className="w-3.5 h-3.5" />
            {course.instructor}
          </div>
          <div className="flex items-center gap-1">
            <BarChart3 className="w-3.5 h-3.5" />
            {course.level}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {course.duration}
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-top border-slate-50">
          <div className="text-lg font-bold text-slate-900">
            {formatRupiah(course.price)}
          </div>
          <button className="text-brand-600 text-sm font-bold hover:underline flex items-center gap-1">
            Daftar Sekarang
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;
