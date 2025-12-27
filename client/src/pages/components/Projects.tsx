import { Github, ExternalLink } from "lucide-react";
import project1Img from "@assets/Screenshot_2025-12-21_202922_1766329440013.png";
import project2Img from "@assets/stock_images/dashboard_ui_design_343eb044.jpg";
import project3Img from "@assets/stock_images/mobile_app_interface_85754d0e.jpg";
import project4Img from "@assets/stock_images/ecommerce_website_mo_37f23bbb.jpg";

export function Projects() {
  return (
    <section id="projects" className="section-padding bg-secondary/30">
      <div className="container-custom">
        <h2 className="text-center text-3xl md:text-4xl mb-12">Featured <span className="text-accent">Projects</span></h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Project 1 */}
          <article className="group bg-primary rounded-xl overflow-hidden border border-white/5 hover:border-accent/50 transition-all hover:-translate-y-2">
            <div className="h-48 overflow-hidden">
              <img src={project1Img} alt="Code Editor" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-accent transition-colors">Smart Task Management System</h3>
              <p className="mb-4 text-sm">An interactive system that helps users organize, track, and manage their daily tasks efficiently and easily.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs px-2 py-1 bg-secondary rounded text-accent">HTML</span>
                <span className="text-xs px-2 py-1 bg-secondary rounded text-accent">CSS</span>
                <span className="text-xs px-2 py-1 bg-secondary rounded text-accent">JavaScript</span>
              </div>
              <div className="flex gap-4">
                <a href="https://github.com/divyaakrish/smart-ta.git" className="flex items-center gap-1 text-sm font-medium hover:text-accent"><Github size={16}/> GitHub</a>
                <a href="https://divyaakrish.github.io/smart-ta/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm font-medium hover:text-accent"><ExternalLink size={16}/> Live Demo</a>
              </div>
            </div>
          </article>

          {/* Project 2 */}
          <article className="group bg-primary rounded-xl overflow-hidden border border-white/5 hover:border-accent/50 transition-all hover:-translate-y-2">
            <div className="h-48 overflow-hidden">
              <img src={project2Img} alt="Dashboard" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-accent transition-colors">Analytics Dashboard</h3>
              <p className="mb-4 text-sm">Comprehensive data visualization dashboard for tracking sales, user engagement, and performance metrics.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs px-2 py-1 bg-secondary rounded text-accent">Next.js</span>
                <span className="text-xs px-2 py-1 bg-secondary rounded text-accent">D3.js</span>
                <span className="text-xs px-2 py-1 bg-secondary rounded text-accent">Tailwind</span>
              </div>
              <div className="flex gap-4">
                <a href="#" className="flex items-center gap-1 text-sm font-medium hover:text-accent"><Github size={16}/> GitHub</a>
                <a href="#" className="flex items-center gap-1 text-sm font-medium hover:text-accent"><ExternalLink size={16}/> Live Demo</a>
              </div>
            </div>
          </article>

          {/* Project 3 */}
          <article className="group bg-primary rounded-xl overflow-hidden border border-white/5 hover:border-accent/50 transition-all hover:-translate-y-2">
            <div className="h-48 overflow-hidden">
              <img src={project3Img} alt="Mobile App" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-accent transition-colors">TaskMaster App</h3>
              <p className="mb-4 text-sm">Productivity application with drag-and-drop task management, reminders, and team collaboration spaces.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs px-2 py-1 bg-secondary rounded text-accent">React Native</span>
                <span className="text-xs px-2 py-1 bg-secondary rounded text-accent">Firebase</span>
                <span className="text-xs px-2 py-1 bg-secondary rounded text-accent">Redux</span>
              </div>
              <div className="flex gap-4">
                <a href="#" className="flex items-center gap-1 text-sm font-medium hover:text-accent"><Github size={16}/> GitHub</a>
                <a href="#" className="flex items-center gap-1 text-sm font-medium hover:text-accent"><ExternalLink size={16}/> Live Demo</a>
              </div>
            </div>
          </article>

          {/* Project 4 */}
          <article className="group bg-primary rounded-xl overflow-hidden border border-white/5 hover:border-accent/50 transition-all hover:-translate-y-2">
            <div className="h-48 overflow-hidden">
              <img src={project4Img} alt="Ecommerce" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-accent transition-colors">ShopWave Store</h3>
              <p className="mb-4 text-sm">Full-featured e-commerce platform with secure payment integration, inventory management, and admin panel.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs px-2 py-1 bg-secondary rounded text-accent">MERN Stack</span>
                <span className="text-xs px-2 py-1 bg-secondary rounded text-accent">Stripe</span>
                <span className="text-xs px-2 py-1 bg-secondary rounded text-accent">Redis</span>
              </div>
              <div className="flex gap-4">
                <a href="#" className="flex items-center gap-1 text-sm font-medium hover:text-accent"><Github size={16}/> GitHub</a>
                <a href="#" className="flex items-center gap-1 text-sm font-medium hover:text-accent"><ExternalLink size={16}/> Live Demo</a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
