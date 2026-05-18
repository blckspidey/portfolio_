import { Code2, Monitor, Server, Database, Cloud, Layers } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: "LANGUAGES",
      icon: Code2,
      skills: ['C / C++', 'Python', 'Java', 'JavaScript', 'TypeScript', 'SQL']
    },
    {
      title: "FRONTEND",
      icon: Monitor,
      skills: ['React.js', 'Next.js', 'Tailwind CSS', 'HTML / CSS', 'DOM APIs']
    },
    {
      title: "BACKEND",
      icon: Server,
      skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'MVC Architecture']
    },
    {
      title: "DATABASES",
      icon: Database,
      skills: [ 'PostgreSQL','MongoDB', 'MySQL', 'Database Design']
    },
    {
      title: "CLOUD & DEVOPS",
      icon: Cloud,
      skills: ['AWS Cloud', 'Docker','Kubernetes', 'Linux Administration', 'CI/CD Pipelines']
    },
    {
      title: "TOOLS & CORE CS",
      icon: Layers,
      skills: ['Git & GitHub', 'VS Code','Postman', 'System Design' , 'Data Structures', 'OOP Concepts']
    }
  ];

  return (
    <section className="w-full bg-[#0a0a0a] border-t border-neutral-800 text-neutral-200" id="skills">
      <div className="flex flex-col lg:flex-row h-full">
        <div className="w-full lg:w-64 border-b lg:border-b-0 lg:border-r border-neutral-800 p-6 md:p-8 flex-shrink-0 bg-[#0a0a0a] lg:sticky lg:top-0 lg:h-screen z-20">
          <h2 className="text-sm font-bold tracking-widest uppercase text-neutral-500 sticky top-24">03 / Skills</h2>
        </div>
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="group relative border-b p-8 transition-colors duration-300 hover:bg-neutral-900/50 border-r-0 md:border-r border-neutral-800 lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-last-child(-n+3)]:border-b-0">
              <h3 className="text-base font-bold text-white mb-6 uppercase tracking-tight">{category.title}</h3>
              <ul className="space-y-4">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-sm font-mono text-neutral-400">
                    <category.icon className="w-4 h-4 text-neutral-500 group-hover:text-neutral-300 transition-colors" />
                    <span className="group-hover:text-neutral-200 transition-colors">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
