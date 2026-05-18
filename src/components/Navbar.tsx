import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-4 md:px-12 md:py-8 transition-all duration-300 backdrop-blur-xl md:backdrop-blur-none bg-[#0a0a0a]/80 md:bg-transparent border-b border-white/5 md:border-transparent">
        <a className="px-2 py-1 transition-colors duration-300 text-white hover:text-neutral-400 text-sm font-bold tracking-tight uppercase" href="/">
          Ganesh Daware
        </a>
        <div className="hidden md:flex flex-row gap-3 items-center">
          <a href="#about" className="px-2 py-1 transition-colors duration-300 text-white hover:text-neutral-400 text-xs font-medium tracking-wide uppercase cursor-pointer">About</a>
          <a href="#skills" className="px-2 py-1 transition-colors duration-300 text-white hover:text-neutral-400 text-xs font-medium tracking-wide uppercase cursor-pointer">Skills</a>
          <a href="#work" className="px-2 py-1 transition-colors duration-300 text-white hover:text-neutral-400 text-xs font-medium tracking-wide uppercase cursor-pointer">Featured Work</a>
          <a href="#contact" className="px-2 py-1 transition-colors duration-300 text-white hover:text-neutral-400 text-xs font-medium tracking-wide uppercase cursor-pointer">Contact</a>
        </div>
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden relative w-8 h-6 flex flex-col justify-between items-center z-[60]" 
          aria-label="Toggle menu"
        >
          <span className={`block w-full h-[2px] rounded-full transition-all duration-300 origin-center bg-white ${isMenuOpen ? 'rotate-45 translate-y-[11px]' : ''}`}></span>
          <span className={`block w-full h-[2px] rounded-full transition-all duration-300 bg-white ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`block w-full h-[2px] rounded-full transition-all duration-300 origin-center bg-white ${isMenuOpen ? '-rotate-45 -translate-y-[11px]' : ''}`}></span>
        </button>
      </nav>

      <div className={`fixed inset-0 z-40 bg-[#0a0a0a] flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <a href="#about" onClick={() => setIsMenuOpen(false)} className={`text-3xl font-bold uppercase tracking-tight text-white hover:text-neutral-400 transition-all duration-500 ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>About</a>
        <a href="#skills" onClick={() => setIsMenuOpen(false)} className={`text-3xl font-bold uppercase tracking-tight text-white hover:text-neutral-400 transition-all duration-500 ${isMenuOpen ? 'translate-y-0 opacity-100 delay-75' : 'translate-y-4 opacity-0'}`}>Skills</a>
        <a href="#work" onClick={() => setIsMenuOpen(false)} className={`text-3xl font-bold uppercase tracking-tight text-white hover:text-neutral-400 transition-all duration-500 ${isMenuOpen ? 'translate-y-0 opacity-100 delay-100' : 'translate-y-4 opacity-0'}`}>Featured Work</a>
        <a href="#contact" onClick={() => setIsMenuOpen(false)} className={`text-3xl font-bold uppercase tracking-tight text-white hover:text-neutral-400 transition-all duration-500 ${isMenuOpen ? 'translate-y-0 opacity-100 delay-200' : 'translate-y-4 opacity-0'}`}>Contact</a>
      </div>
    </>
  );
}
