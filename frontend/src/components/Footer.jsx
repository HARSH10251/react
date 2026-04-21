import React from 'react';
import { Diamond, Github, Twitter, Dribbble } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-[#1e1b16] mt-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <div className="flex items-center gap-2">
            <Diamond className="w-5 h-5 text-[#D4AF7A]" />
            <span className="font-display text-2xl">Folio</span>
          </div>
          <p className="mt-4 text-sm text-[#9a9285] max-w-sm leading-relaxed">
            A premium portfolio website builder for designers, engineers, writers, and quiet professionals with something to say.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a href="#" className="w-9 h-9 rounded-full border border-[#2a251e] flex items-center justify-center hover:border-[#D4AF7A] hover:text-[#D4AF7A] transition-colors"><Github className="w-4 h-4" /></a>
            <a href="#" className="w-9 h-9 rounded-full border border-[#2a251e] flex items-center justify-center hover:border-[#D4AF7A] hover:text-[#D4AF7A] transition-colors"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="w-9 h-9 rounded-full border border-[#2a251e] flex items-center justify-center hover:border-[#D4AF7A] hover:text-[#D4AF7A] transition-colors"><Dribbble className="w-4 h-4" /></a>
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-[#6b6456] mb-4">Product</div>
          <ul className="space-y-2 text-sm text-[#c9c2b2]">
            <li><a href="/themes" className="hover:text-[#D4AF7A]">Themes</a></li>
            <li><a href="/editor" className="hover:text-[#D4AF7A]">Editor</a></li>
            <li><a href="/dashboard" className="hover:text-[#D4AF7A]">Dashboard</a></li>
            <li><a href="#features" className="hover:text-[#D4AF7A]">Features</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-[#6b6456] mb-4">Resources</div>
          <ul className="space-y-2 text-sm text-[#c9c2b2]">
            <li><a href="#" className="hover:text-[#D4AF7A]">Inspiration</a></li>
            <li><a href="#" className="hover:text-[#D4AF7A]">Changelog</a></li>
            <li><a href="#" className="hover:text-[#D4AF7A]">Guides</a></li>
            <li><a href="#" className="hover:text-[#D4AF7A]">Support</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-[#6b6456] mb-4">Company</div>
          <ul className="space-y-2 text-sm text-[#c9c2b2]">
            <li><a href="#" className="hover:text-[#D4AF7A]">About</a></li>
            <li><a href="#" className="hover:text-[#D4AF7A]">Privacy</a></li>
            <li><a href="#" className="hover:text-[#D4AF7A]">Terms</a></li>
            <li><a href="#" className="hover:text-[#D4AF7A]">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#1e1b16]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-[#6b6456]">
          <div>© {new Date().getFullYear()} Folio Studio. Handcrafted in Brooklyn.</div>
          <div className="font-editorial italic">Every portfolio is a self-portrait.</div>
        </div>
      </div>
    </footer>
  );
}
