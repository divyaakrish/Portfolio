import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Code2, Database, Server, Terminal } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Import images
import profileImg from "@assets/stock_images/professional_develop_f9113f42.jpg";
import project1Img from "@assets/stock_images/modern_code_editor_s_cb42418b.jpg";
import project2Img from "@assets/stock_images/dashboard_ui_design_343eb044.jpg";
import project3Img from "@assets/stock_images/mobile_app_interface_85754d0e.jpg";
import project4Img from "@assets/stock_images/ecommerce_website_mo_37f23bbb.jpg";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { toast } = useToast();

  // Smooth scrolling for navigation links
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thanks for reaching out. I'll get back to you soon.",
    });
    // Reset form logic would go here
  };

  return (
    <div className="min-h-screen bg-primary text-text font-sans">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-primary/90 backdrop-blur-md border-b border-white/10">
        <div className="container-custom flex justify-between items-center py-4">
          <a href="#" className="text-2xl font-bold font-heading text-accent">
            DevPortfolio<span className="text-white">.</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8">
            {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={(e) => scrollToSection(e, item.toLowerCase())}
                className="text-sm font-medium hover:text-accent transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-secondary border-b border-white/10 p-4 flex flex-col gap-4 shadow-xl">
            {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={(e) => scrollToSection(e, item.toLowerCase())}
                className="text-base font-medium py-2 border-b border-white/5 last:border-0"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Home / Hero Section */}
      <section id="home" className="section-padding pt-32 md:pt-40 min-h-screen flex items-center">
        <div className="container-custom grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 space-y-6 animate-in slide-in-from-left duration-700">
            <div className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium mb-2">
              Available for hire
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Hi, I'm <span className="text-accent">Alex Dev</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-text-muted font-normal">
              Full Stack Developer
            </h2>
            <p className="text-lg text-text-muted max-w-lg">
              I build accessible, pixel-perfect, and performant web applications. 
              Turning complex problems into elegant solutions through code.
            </p>
            <div className="flex gap-4 pt-4">
              <a 
                href="#projects" 
                onClick={(e) => scrollToSection(e, "projects")}
                className="px-6 py-3 bg-accent text-primary font-bold rounded-lg hover:bg-accent/90 transition-transform hover:-translate-y-1"
              >
                View Projects
              </a>
              <a 
                href="#contact" 
                onClick={(e) => scrollToSection(e, "contact")}
                className="px-6 py-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors"
              >
                Contact Me
              </a>
            </div>
          </div>
          <div className="order-1 md:order-2 flex justify-center animate-in slide-in-from-right duration-700">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-accent/20 shadow-2xl shadow-accent/10">
              <img 
                src={profileImg} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-secondary/30">
        <div className="container-custom">
          <h2 className="text-center text-3xl md:text-4xl mb-12">About <span className="text-accent">Me</span></h2>
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <p className="text-lg">
              I am a passionate Full Stack Developer with a strong foundation in building scalable web applications. 
              Currently a final year Computer Science student, I have spent the last 3 years honing my skills in both frontend and backend technologies.
            </p>
            <p className="text-lg">
              My journey started with simple HTML pages and has evolved into building complex RESTful APIs and interactive React interfaces. 
              I enjoy solving algorithmic challenges and optimizing code for performance.
            </p>
            <p className="text-lg">
              <strong>Objective:</strong> To leverage my technical skills in a challenging role where I can contribute to innovative products 
              while continuing to learn and grow as a developer.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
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

      {/* Projects Section */}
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
                <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-accent transition-colors">DevFlow Editor</h3>
                <p className="mb-4 text-sm line-clamp-2">A browser-based code editor with real-time collaboration features and syntax highlighting for multiple languages.</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="text-xs px-2 py-1 bg-secondary rounded text-accent">React</span>
                  <span className="text-xs px-2 py-1 bg-secondary rounded text-accent">Socket.io</span>
                  <span className="text-xs px-2 py-1 bg-secondary rounded text-accent">Monaco</span>
                </div>
                <div className="flex gap-4">
                  <a href="#" className="flex items-center gap-1 text-sm font-medium hover:text-accent"><Github size={16}/> GitHub</a>
                  <a href="#" className="flex items-center gap-1 text-sm font-medium hover:text-accent"><ExternalLink size={16}/> Live Demo</a>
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
                <p className="mb-4 text-sm line-clamp-2">Comprehensive data visualization dashboard for tracking sales, user engagement, and performance metrics.</p>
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
                <p className="mb-4 text-sm line-clamp-2">Productivity application with drag-and-drop task management, reminders, and team collaboration spaces.</p>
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
                <p className="mb-4 text-sm line-clamp-2">Full-featured e-commerce platform with secure payment integration, inventory management, and admin panel.</p>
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

      {/* Experience Section */}
      <section id="experience" className="section-padding">
        <div className="container-custom">
          <h2 className="text-center text-3xl md:text-4xl mb-12">Work <span className="text-accent">Experience</span></h2>
          
          <div className="max-w-3xl mx-auto space-y-8">
            {/* Experience Item 1 */}
            <div className="relative pl-8 border-l-2 border-accent/30 hover:border-accent transition-colors">
              <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-accent"></span>
              <h3 className="text-2xl font-bold text-white">Full Stack Intern</h3>
              <div className="flex justify-between items-center mb-2">
                <span className="text-accent font-medium">TechSolutions Inc.</span>
                <span className="text-sm text-text-muted">June 2024 - Present</span>
              </div>
              <p className="mb-2 text-text-muted">
                Developed and maintained responsive web applications using React and Node.js. 
                Collaborated with the design team to implement pixel-perfect UIs.
              </p>
              <ul className="list-disc list-inside text-sm text-text-muted space-y-1">
                <li>Reduced page load time by 40% through image optimization</li>
                <li>Implemented secure user authentication utilizing JWT</li>
                <li>Assisted in database schema design for a new client project</li>
              </ul>
            </div>

            {/* Experience Item 2 */}
            <div className="relative pl-8 border-l-2 border-accent/30 hover:border-accent transition-colors">
              <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-secondary border-2 border-accent"></span>
              <h3 className="text-2xl font-bold text-white">Web Development Trainee</h3>
              <div className="flex justify-between items-center mb-2">
                <span className="text-accent font-medium">CodeCamp Academy</span>
                <span className="text-sm text-text-muted">Jan 2024 - May 2024</span>
              </div>
              <p className="mb-2 text-text-muted">
                Completed intensive training in full stack web development technologies.
                Built 5+ capstone projects demonstrating proficiency in MERN stack.
              </p>
              <ul className="list-disc list-inside text-sm text-text-muted space-y-1">
                <li>Mastered HTML, CSS, JavaScript and React fundamentals</li>
                <li>Learned version control best practices with Git & GitHub</li>
                <li>Participated in weekly code reviews and team pair programming</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-secondary/30">
        <div className="container-custom">
          <h2 className="text-center text-3xl md:text-4xl mb-12">Get In <span className="text-accent">Touch</span></h2>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-white">Let's Talk</h3>
              <p className="text-text-muted">
                I'm currently looking for new opportunities. Whether you have a question or just want to say hi, 
                my inbox is always open. I'll try my best to get back to you!
              </p>
              
              <div className="space-y-4">
                <a href="mailto:hello@alexdev.com" className="flex items-center gap-4 text-text-muted hover:text-accent transition-colors">
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-accent">
                    <Mail size={20} />
                  </div>
                  <span>hello@alexdev.com</span>
                </a>
                <a href="#" className="flex items-center gap-4 text-text-muted hover:text-accent transition-colors">
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-accent">
                    <Linkedin size={20} />
                  </div>
                  <span>linkedin.com/in/alexdev</span>
                </a>
                <a href="#" className="flex items-center gap-4 text-text-muted hover:text-accent transition-colors">
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-accent">
                    <Github size={20} />
                  </div>
                  <span>github.com/alexdev</span>
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 bg-primary p-6 rounded-xl border border-white/5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2 text-text-muted">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-secondary border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-accent transition-colors"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2 text-text-muted">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-secondary border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-accent transition-colors"
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2 text-text-muted">Message</label>
                <textarea 
                  id="message" 
                  rows={4} 
                  className="w-full bg-secondary border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-accent transition-colors"
                  placeholder="Your message here..."
                  required
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-accent text-primary font-bold py-3 rounded-lg hover:bg-accent/90 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/10 text-center text-text-muted text-sm bg-primary">
        <p>© 2025 Alex Dev. All rights reserved.</p>
        <p className="mt-2">Built with ❤️ and Coffee.</p>
      </footer>
    </div>
  );
}
