import type { FormEvent } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

export default function Contact() {
  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    const subject = encodeURIComponent(`Portfolio Contact: Message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    
    window.location.href = `mailto:ganeshdaware119@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="w-full bg-[#0a0a0a] text-neutral-200 py-32 border-t border-neutral-900 relative" id="contact">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-neutral-700 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          
          <div className="flex flex-col justify-between h-full space-y-12">
            <div className="space-y-6">
              <h2 className="text-sm font-bold tracking-widest uppercase text-neutral-500">05 / Start a Project</h2>
              <p className="text-4xl md:text-5xl font-bold leading-tight uppercase font-sans tracking-tight text-white">
                Let's Talk
              </p>
            </div>
            
            <div className="flex flex-col items-start gap-4 pt-12 md:pt-0">
              <a href="mailto:ganeshdaware119@gmail.com" className="group flex items-center gap-2 text-3xl md:text-5xl font-bold uppercase tracking-tighter text-neutral-300 hover:text-white transition-colors">
                <span className="group-hover:translate-x-2 transition-transform duration-300">E-MAIL</span>
                <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8 opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-300" />
              </a>
              <a href="https://github.com/blckspidey" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-3xl md:text-5xl font-bold uppercase tracking-tighter text-neutral-300 hover:text-white transition-colors">
                <span className="group-hover:translate-x-2 transition-transform duration-300">GITHUB</span>
                <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8 opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-300" />
              </a>
              <a href="https://www.linkedin.com/in/ganesh-daware-17989b295" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-3xl md:text-5xl font-bold uppercase tracking-tighter text-neutral-300 hover:text-white transition-colors">
                <span className="group-hover:translate-x-2 transition-transform duration-300">LINKEDIN</span>
                <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8 opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-300" />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <form className="space-y-10 w-full" onSubmit={handleFormSubmit}>
              <div className="relative group z-0 w-full mb-6">
                <input type="text" id="name" name="name" className="block py-4 px-0 w-full text-xl md:text-2xl text-white bg-transparent border-0 border-b-2 border-neutral-800 appearance-none focus:outline-none focus:ring-0 focus:border-white peer placeholder-transparent" placeholder="Your Name" required />
                <label htmlFor="name" className="absolute text-lg md:text-xl text-neutral-500 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-white peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-8">
                  Your Name
                </label>
              </div>
              <div className="relative group z-0 w-full mb-6">
                <input type="email" id="email" name="email" className="block py-4 px-0 w-full text-xl md:text-2xl text-white bg-transparent border-0 border-b-2 border-neutral-800 appearance-none focus:outline-none focus:ring-0 focus:border-white peer placeholder-transparent" placeholder="Your Email" required />
                <label htmlFor="email" className="absolute text-lg md:text-xl text-neutral-500 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-white peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-8">
                  Your Email
                </label>
              </div>
              <div className="relative group z-0 w-full mb-6">
                <textarea id="message" name="message" className="block py-4 px-0 w-full text-xl md:text-2xl text-white bg-transparent border-0 border-b-2 border-neutral-800 appearance-none focus:outline-none focus:ring-0 focus:border-white peer resize-none placeholder-transparent" placeholder="Tell me about your project" required rows={4}></textarea>
                <label htmlFor="message" className="absolute text-lg md:text-xl text-neutral-500 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-white peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-8">
                  Tell me about your project
                </label>
              </div>
              <button type="submit" className="group w-full py-6 md:py-8 text-xl md:text-2xl font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-between px-8 bg-white text-black hover:bg-neutral-200">
                <span className="flex items-center gap-3">Send Message</span>
                <ArrowRight className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-2 transition-transform" />
              </button>
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
}
