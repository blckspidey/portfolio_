import { ArrowDownRight, FileText } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen w-full pt-32 pb-12 px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-12 items-start content-between relative">
      <div className="col-span-1 md:col-span-12 relative z-10 flex flex-col justify-center mt-12 md:mt-0">
        <h1 className="text-[14vw] md:text-[15.5vw] leading-[0.8] font-bold tracking-tighter uppercase font-sans text-white drop-shadow-2xl">
          Ganesh<br/><span className="text-neutral-500">Daware</span>
        </h1>
        <h2 className="text-[5vw] md:text-[6vw] leading-[0.9] font-bold tracking-tight uppercase font-sans text-transparent bg-clip-text bg-gradient-to-r from-neutral-400 to-white mt-4 ml-2">
          Software Engineer
        </h2>
      </div>
      
      <div className="col-span-1 md:col-span-5 md:col-start-8 mt-12 md:mt-24">
        <p className="text-xl md:text-2xl leading-snug tracking-tight font-light text-neutral-400">
          Computer Science student focusing on scalable backend infrastructure, robust API design, and full-stack development.
        </p>
        <div className="mt-8 flex items-center gap-6">
          <a href="#work" className="group flex items-center gap-2 text-white border-b border-white/20 pb-1 hover:border-white transition-colors uppercase text-sm tracking-wide">
            Project Logs
            <ArrowDownRight size={14} className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
          </a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-white border-b border-white/20 pb-1 hover:border-white transition-colors uppercase text-sm tracking-wide">
            View Resume
            <FileText size={14} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      <div className="col-span-1 md:col-span-12 flex flex-col md:flex-row justify-between items-end md:items-center mt-auto border-t border-white/10 pt-6">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
          </span>
          <span className="uppercase text-xs tracking-widest text-neutral-500 font-medium">Available for new projects</span>
        </div>
        <div className="flex items-center gap-2 uppercase text-xs tracking-widest text-neutral-500 font-mono mt-4 md:mt-0">
          <span>Student @ IIIT Dharwad</span>
        </div>
      </div>
    </section>
  );
}
