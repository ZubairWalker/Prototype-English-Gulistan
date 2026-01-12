
import React from 'react';
import Navbar from './Navbar';
import { User, Course } from '../types';
import CourseCard from './CourseCard';
import { Search } from 'lucide-react';

const COURSES: Course[] = [
  {
    id: '1',
    level: 'A1',
    title: 'Beginner Foundations',
    description: 'Perfect for those starting from scratch. Master basic vocabulary and simple sentence structures.',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800',
    lessons: 24,
    students: 1250
  },
  {
    id: '2',
    level: 'A2',
    title: 'Elementary English',
    description: 'Build confidence in daily conversations. Learn to talk about your life, hobbies, and travel.',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800',
    lessons: 30,
    students: 980
  },
  {
    id: '3',
    level: 'B1',
    title: 'Intermediate Fluency',
    description: 'Express your opinions clearly and start understanding nuanced native speaker discussions.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800',
    lessons: 45,
    students: 750
  },
  {
    id: '4',
    level: 'B2',
    title: 'Upper-Intermediate Skills',
    description: 'Interact with degree of fluency and spontaneity. Focus on academic and professional contexts.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800',
    lessons: 52,
    students: 420
  },
  {
    id: '5',
    level: 'C1',
    title: 'Advanced Mastery',
    description: 'Speak like a pro. Master complex idiomatic expressions and high-level formal writing.',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800',
    lessons: 60,
    students: 180
  }
];

interface HomePageProps {
  user: User;
  onLogout: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ user, onLogout }) => {
  return (
    <div className="bg-[#110b33] min-h-screen pb-20">
      <Navbar user={user} onLogout={onLogout} />

      <main className="pt-32 px-8 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="flex flex-col lg:flex-row items-center justify-between gap-12 mb-24">
          <div className="lg:w-1/2 space-y-8">
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight">
              Best courses are <br />
              waiting to enrich <br />
              <span className="text-indigo-400">your skill</span> <span className="text-indigo-400">+++</span>
            </h1>
            <p className="text-white/60 text-lg max-w-lg">
              Provides you with the latest online learning system and material 
              that help your knowledge growing at your own pace.
            </p>
            
            <div className="relative max-w-md group">
              <input 
                type="text" 
                placeholder="Want to learn?"
                className="w-full h-14 bg-white rounded-full pl-6 pr-32 text-indigo-950 focus:outline-none shadow-lg"
              />
              <button className="absolute right-1 top-1 bottom-1 px-8 bg-indigo-500 text-white rounded-full font-bold hover:bg-indigo-600 transition-colors flex items-center gap-2">
                <Search size={18} />
                Explore
              </button>
            </div>

            <div className="pt-8 space-y-4">
              <p className="text-white/40 text-sm font-semibold uppercase tracking-widest">Our Course Partners</p>
              <div className="flex flex-wrap gap-8 items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3f/HubSpot_Logo.svg" className="h-6" alt="HubSpot" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/GitLab_logo.svg" className="h-6" alt="GitLab" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/39/Loom_logo.svg" className="h-6" alt="Loom" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/a/aa/Monday_logo.svg" className="h-6" alt="Monday" />
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="w-full aspect-square max-w-md mx-auto relative">
              <div className="absolute inset-0 bg-indigo-500/20 rounded-full animate-pulse" />
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
                className="relative z-10 w-full h-full object-cover rounded-3xl shadow-2xl border-4 border-indigo-500/20"
                alt="Learning"
              />
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center -rotate-12 shadow-xl animate-bounce">
                <span className="text-indigo-950 font-black text-center leading-none">FREE<br/>DEMO</span>
              </div>
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section id="courses">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-bold text-white">Popular Courses</h2>
            <div className="flex gap-4 p-1 bg-white/5 rounded-xl border border-white/10 overflow-x-auto no-scrollbar max-w-[calc(100vw-4rem)] md:max-w-none">
              {['Design', 'Development', 'Business', 'Data Science', 'Marketing'].map((cat, i) => (
                <button key={cat} className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${i === 0 ? 'bg-indigo-500 text-white' : 'text-white/60 hover:text-white'}`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
