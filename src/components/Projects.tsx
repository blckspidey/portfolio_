import { ArrowUpRight } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      name: "Hisab-Kitab",
      shortDesc: "AI-Powered Finance Manager",
      details: "Full-stack app for tracking budgets and recurring transactions. Features OCR receipt processing using Google Gemini AI and secure JWT authentication.",
      tech: ["React", "Node.js", "MongoDB", "AWS", "Docker"],
      link: "https://github.com/blckspidey/Hisab-Kitab"
    },
    {
      name: "SocioMart",
      shortDesc: "Local Marketplace Platform",
      details: "A comprehensive platform connecting local buyers and sellers with seamless UI, real-time updates, and secure transactions.",
      tech: ["React", "Express.js", "MongoDB", "Node.js"],
      link: "https://github.com/blckspidey/SocioMart"
    },
    {
      name: "GitSync",
      shortDesc: "GitHub Collaboration Tool",
      details: "Streamlined workflow application for developers to sync repositories and collaborate efficiently using secure OAuth integration.",
      tech: ["React", "Supabase", "OAuth", "Tailwind"],
      link: "https://github.com/blckspidey/GitSync"
    },
    {
      name: "CampusMatch",
      shortDesc: "College Discovery Platform",
      details: "An intuitive web application helping students discover and match with colleges based on intelligent filtering, analytics, and preferences.",
      tech: ["TypeScript", "React", "Node.js", "PostgreSQL"],
      link: "https://github.com/blckspidey/CampusMatch_.git"
    },
    {
      name: "Tax Chat Bot",
      shortDesc: "Income Tax AI Assistant",
      details: "Intelligent chatbot built to assist users with income tax queries, deductions, and filing rules using advanced Natural Language Processing.",
      tech: ["Python", "NLP", "Machine Learning"],
      link: "https://github.com/blckspidey/Income_Tax_Chat_Bot.git"
    },
    {
      name: "DeskLock",
      shortDesc: "Desktop Security Utility",
      details: "A robust system-level security utility designed to prevent unauthorized access and secure personal desktop environments.",
      tech: ["C++", "System APIs", "Security"],
      link: "https://github.com/blckspidey/DeskLock.git"
    },
    {
      name: "Mythic Trails",
      shortDesc: "Interactive Web Experience",
      details: "A dynamic and interactive application featuring rich multimedia experiences, fluid animations, and complex state management.",
      tech: ["JavaScript", "HTML5 Canvas", "CSS3"],
      link: "https://github.com/blckspidey/mythic_trails_344.git"
    }
  ];

  return (
    <section className="w-full bg-[#0a0a0a] text-neutral-200 py-32 cursor-default relative border-t border-neutral-900" id="work">
      <div className="px-6 md:px-12 mb-12">
        <h2 className="text-sm font-bold tracking-widest uppercase text-neutral-500">04 / Featured Work</h2>
      </div>
      <div className="w-full h-full">
        <div className="border-t border-neutral-800 mx-6 md:mx-12">
          {projects.map((project, idx) => (
            <a key={idx} href={project.link} target="_blank" rel="noopener noreferrer" className={`group relative block w-full transition-colors duration-500 ease-out border-b ${idx === projects.length - 1 ? 'border-b-4 border-neutral-900' : 'border-neutral-800'}`}>
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-y-0 items-center py-10 px-4 md:px-8 hover:bg-gradient-to-r hover:from-neutral-900/80 hover:to-[#0a0a0a] transition-all duration-300">
                
                {/* Number */}
                <div className="col-span-1 md:col-span-1 font-mono text-sm tracking-widest text-neutral-600 md:-translate-y-4">
                  (0{idx + 1})
                </div>
                
                {/* Title & Tech Tags */}
                <div className="col-span-1 md:col-span-5 flex flex-col justify-center">
                  <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tighter text-white mb-4 group-hover:text-neutral-300 transition-colors">
                    {project.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] sm:text-xs font-mono border border-neutral-800 rounded-full px-3 py-1 text-neutral-400 bg-neutral-900/30 group-hover:border-neutral-600 group-hover:text-neutral-300 transition-all">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Description */}
                <div className="col-span-1 md:col-span-5 flex flex-col justify-center md:text-right pt-4 md:pt-0">
                  <span className="font-mono text-sm uppercase tracking-wide text-neutral-300 mb-3 block">
                    {project.shortDesc}
                  </span>
                  <p className="text-sm text-neutral-500 leading-relaxed md:ml-auto max-w-sm group-hover:text-neutral-400 transition-colors">
                    {project.details}
                  </p>
                </div>
                
                {/* Arrow Icon */}
                <div className="col-span-1 md:col-span-1 flex justify-end text-white md:-translate-y-4 pt-4 md:pt-0">
                  <ArrowUpRight className="w-6 h-6 transform group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-300 text-neutral-500 group-hover:text-white" />
                </div>

              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
