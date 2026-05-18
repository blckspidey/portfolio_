import { Code2, Terminal, Server, Database, GraduationCap, Palette } from 'lucide-react';

export default function About() {
  return (
    <section className="relative w-full min-h-[60vh] overflow-hidden bg-white text-black border-t border-black/5" id="about">
      <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
         <Code2 className="absolute text-black/5 w-64 h-64 -top-10 -left-10 animate-float" />
         <Server className="absolute text-black/5 w-96 h-96 top-1/4 -right-20 animate-pulse-slow" />
         <Terminal className="absolute text-black/5 w-72 h-72 bottom-0 left-1/4 animate-float" style={{ animationDelay: '2s' }} />
         <Database className="absolute text-black/5 w-80 h-80 top-1/2 left-1/3 animate-spin-slow" />
      </div>
      
      <div className="relative z-10 py-32 px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-x-6">
        <div className="col-span-1 md:col-span-2 text-neutral-500 text-sm font-mono uppercase tracking-widest mb-8 md:mb-0">
          02 / About
        </div>
        <div className="col-span-1 md:col-span-8 text-neutral-800 text-lg md:text-xl font-light leading-relaxed space-y-8">
          <h3 className="text-[10vw] md:text-[4.5vw] leading-[0.9] font-bold tracking-tighter uppercase font-sans text-neutral-900 mb-12">
            HI<br/><span className="text-neutral-400">THERE</span>
          </h3>
          <p>
            I'm a Computer Science and Engineering student at the <strong>Indian Institute of Information Technology (IIIT), Dharwad</strong> (2023 - 2027), with a strong foundation in data structures, operating systems, and networking concepts.
          </p>
          <p>
            My expertise lies in building scalable backend services using Node.js, Express, and Python, while also creating seamless web applications with React. I care deeply about clean architecture, performance optimization, and reliable infrastructure. Beyond writing code, I have hands-on exposure to Linux environments, containerization with Docker, and cloud deployments on AWS.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 mt-12 border-t border-neutral-200">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-neutral-900 font-bold uppercase tracking-tight">
                <GraduationCap className="w-6 h-6" />
                <h4 className="text-xl">Education</h4>
              </div>
              <p className="text-neutral-600 text-base leading-relaxed">
                <strong>B.Tech in Computer Science and Engineering</strong><br/>
                IIIT Dharwad, Karnataka<br/>
                <span className="text-sm font-medium text-neutral-500 mt-1 block">CGPA: 8.12| 2023 – 2027</span>
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-neutral-900 font-bold uppercase tracking-tight">
                <Palette className="w-6 h-6" />
                <h4 className="text-xl">Extracurriculars</h4>
              </div>
              <p className="text-neutral-600 text-base leading-relaxed">
                <strong>Member, Mosaic Art Club</strong><br/>
                Non-Technical Club at IIIT Dharwad<br/>
                <span className="text-sm font-medium text-neutral-500 mt-1 block">Actively participating in creative art activities and collaborative club events.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
