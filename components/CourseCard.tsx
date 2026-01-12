
import React from 'react';
import { Course } from '../types';
import { Users, BookOpen, Star } from 'lucide-react';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const getLevelColor = (level: string) => {
    switch(level) {
      case 'A1': return 'bg-emerald-500';
      case 'A2': return 'bg-blue-500';
      case 'B1': return 'bg-indigo-500';
      case 'B2': return 'bg-purple-500';
      case 'C1': return 'bg-rose-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="group bg-[#1e144f] border border-white/5 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-500 hover:-translate-y-2">
      <div className="relative h-56 overflow-hidden">
        <img 
          src={course.image} 
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className={`absolute top-4 left-4 px-3 py-1 rounded-lg text-white font-bold text-xs shadow-lg ${getLevelColor(course.level)}`}>
          {course.level} Level
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between backdrop-blur-md bg-white/10 p-3 rounded-xl border border-white/10">
          <div className="flex items-center gap-2 text-white text-xs font-semibold">
            <BookOpen size={14} />
            {course.lessons} Lessons
          </div>
          <div className="flex items-center gap-2 text-white text-xs font-semibold">
            <Users size={14} />
            {course.students} Students
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
          {course.title}
        </h3>
        <p className="text-white/60 text-sm line-clamp-2 leading-relaxed">
          {course.description}
        </p>

        <div className="pt-4 border-t border-white/5 flex items-center justify-between">
          <div className="flex gap-1 text-yellow-400">
            {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
          </div>
          <button className="text-white font-bold text-sm hover:text-indigo-400 transition-colors flex items-center gap-2">
            Enroll Now
            <span className="text-lg">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
