import React from 'react';
import { BookOpen, MessageCircle, Send, Globe, Users } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-brand-600 rounded-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-display font-bold text-white tracking-tight">Cuans</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Solusi belajar bisnis digital terdepan di Indonesia. Kami membantu Anda menguasai keahlian baru untuk masa depan yang lebih cerah.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors"><MessageCircle className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Send className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Globe className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Users className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Navigasi</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-brand-400 transition-colors">Beranda</a></li>
              <li><a href="#courses" className="hover:text-brand-400 transition-colors">Semua Kursus</a></li>
              <li><a href="#about" className="hover:text-brand-400 transition-colors">Tentang Kami</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Blog & Artikel</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Kategori</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-brand-400 transition-colors">Digital Marketing</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Startup & Business</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Influencer Strategy</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Remote Work Tips</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Berlangganan</h4>
            <p className="text-sm mb-4">Dapatkan update kursus gratis dan promo menarik setiap minggunya.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email Anda" 
                className="bg-slate-800 border-none rounded-lg px-4 py-2 text-sm w-full focus:ring-2 focus:ring-brand-500 outline-none"
              />
              <button className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-bold hover:bg-brand-700 transition-all">
                Gabung
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-wider uppercase font-medium">
          <p>© 2024 Cuans Online Course. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
