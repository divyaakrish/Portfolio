import { Code2, Database, Server, Terminal } from "lucide-react";

export function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">
        <h2 className="text-center text-3xl md:text-4xl mb-12">My <span className="text-accent">Skills</span></h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Frontend */}
          <div className="bg-secondary p-6 rounded-xl border border-white/5 hover:border-accent/30 transition-colors">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center text-accent mb-4">
              <Code2 size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Frontend</h3>
            <ul className="space-y-2 text-text-muted">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent rounded-full"></span>HTML5 & CSS3</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent rounded-full"></span>JavaScript (ES6+)</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent rounded-full"></span>React.js</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent rounded-full"></span>Tailwind CSS</li>
            </ul>
          </div>

          {/* Backend */}
          <div className="bg-secondary p-6 rounded-xl border border-white/5 hover:border-accent/30 transition-colors">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center text-accent mb-4">
              <Server size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Backend</h3>
            <ul className="space-y-2 text-text-muted">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent rounded-full"></span>Node.js</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent rounded-full"></span>Express.js</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent rounded-full"></span>REST APIs</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent rounded-full"></span>Authentication (JWT)</li>
            </ul>
          </div>

          {/* Database */}
          <div className="bg-secondary p-6 rounded-xl border border-white/5 hover:border-accent/30 transition-colors">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center text-accent mb-4">
              <Database size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Database</h3>
            <ul className="space-y-2 text-text-muted">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent rounded-full"></span>MongoDB</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent rounded-full"></span>MySQL / PostgreSQL</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent rounded-full"></span>Mongoose ODM</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent rounded-full"></span>Schema Design</li>
            </ul>
          </div>

          {/* Tools */}
          <div className="bg-secondary p-6 rounded-xl border border-white/5 hover:border-accent/30 transition-colors">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center text-accent mb-4">
              <Terminal size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Tools</h3>
            <ul className="space-y-2 text-text-muted">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent rounded-full"></span>Git & GitHub</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent rounded-full"></span>Postman</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent rounded-full"></span>VS Code</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent rounded-full"></span>Vite / Webpack</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
