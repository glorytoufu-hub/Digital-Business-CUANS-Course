import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CourseCard from '../components/CourseCard';
import Footer from '../components/Footer';
import { COURSES } from '../constants/courses';
import { motion } from 'motion/react';
import { TrendingUp, Target, Zap, Globe, Rocket, Users2 } from 'lucide-react';

const Home = () => {
  const categories = [
    { title: 'Digital Marketing', icon: TrendingUp, count: 12 },
    { title: 'Influencer', icon: Target, count: 8 },
    { title: 'Streamer', icon: Zap, count: 15 },
    { title: 'Business Analyst', icon: Globe, count: 6 },
    { title: 'Startup', icon: Rocket, count: 10 },
    { title: 'Remote Work', icon: Users2, count: 14 },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Categories Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Kategori Kursus Terpopuler</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Pilih bidang yang sesuai dengan minat dan tujuan karir Anda. Mulailah perjalanan sukses Anda hari ini.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 rounded-3xl border border-slate-100 bg-slate-50 hover:bg-brand-600 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-2xl hover:shadow-brand-500/20"
              >
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  <cat.icon className="w-7 h-7 text-brand-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-white mb-2">{cat.title}</h3>
                <p className="text-sm text-slate-500 group-hover:text-brand-100">{cat.count} Kursus tersedia</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Mulai Belajar Hari Ini</h2>
              <p className="text-slate-500">Kumpulan kursus terbaik untuk bekal karir digital Anda.</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-brand-500/20 active:scale-95">
                Semua
              </button>
              <button className="px-4 py-2 bg-white text-slate-600 rounded-lg text-sm font-bold border border-slate-200 hover:bg-slate-50 active:scale-95">
                Gratis
              </button>
              <button className="px-4 py-2 bg-white text-slate-600 rounded-lg text-sm font-bold border border-slate-200 hover:bg-slate-50 active:scale-95">
                Berbayar
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-all shadow-sm">
              Tampilkan Selengkapnya
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-brand-600 relative overflow-hidden">
        {/* Decor */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
                Misi Kami: Mencetak 1 Juta Digital Entrepeneur di Indonesia
              </h2>
              <p className="text-brand-100 text-lg mb-8 leading-relaxed">
                Cuans hadir untuk menjawab tantangan ekonomi digital. Kami percaya setiap orang berhak memiliki akses pendidikan berkualitas tinggi yang praktis dan relevan dengan industri saat ini.
              </p>
              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <div className="text-3xl font-bold text-white mb-2">98%</div>
                  <p className="text-brand-200 text-sm">Tingkat Kepuasan Siswa</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-2">50+</div>
                  <p className="text-brand-200 text-sm">Instruktur Berpengalaman</p>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-10 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6 font-display">Mengapa Belajar di Cuans?</h3>
              <ul className="space-y-6">
                {[
                  'Kurikulum disusun langsung oleh praktisi industri',
                  'Sertifikat resmi setelah menyelesaikan kursus',
                  'Akses materi selamanya (Lifetime Access)',
                  'Komunitas eksklusif untuk networking & support'
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 items-start">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                    <span className="text-white font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
