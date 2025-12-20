import { Menu, X } from "lucide-react";
import profileImg from "@assets/stock_images/professional_develop_f9113f42.jpg";

interface HeroProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  scrollToSection: (e: React.MouseEvent<HTMLAnchorElement>, id: string) => void;
}

export function Hero({ isMenuOpen, setIsMenuOpen, scrollToSection }: HeroProps) {
  return (
    <>
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-primary/90 backdrop-blur-md border-b border-white/10">
        <div className="container-custom flex justify-between items-center py-4">
          <a href="#" className="text-2xl font-bold font-heading text-accent">
            Divya Portfolio<span className="text-white"></span>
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
              Hi, I'm <span className="text-accent">Divya Sasikumar</span>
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
    </>
  );
}
