import { Mail, Linkedin, Github } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function Contact() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thanks for reaching out. I'll get back to you soon.",
    });
  };

  return (
    <section id="contact" className="section-padding bg-secondary/30">
      <div className="container-custom">
        <h2 className="text-center text-3xl md:text-4xl mb-12">Get In <span className="text-accent">Touch</span></h2>
        
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white">Let's Talk</h3>
            <p className="text-text-muted">
              I'm currently looking for new opportunities. Whether you have a question or just want to say Hello, 
              my inbox is always open.
            </p>
            
            <div className="space-y-4">
              <a href="mailto:divyasasikumarr@gmail.com" className="flex items-center gap-4 text-text-muted hover:text-accent transition-colors">
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-accent">
                  <Mail size={20} />
                </div>
                <span>divyasasikumarr@gmail.com</span>
              </a>
              <a href="https://linkedin.com/in/divyasasikumar31" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-text-muted hover:text-accent transition-colors">
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-accent">
                  <Linkedin size={20} />
                </div>
                <span>linkedin.com/in/divyasasikumar31</span>
              </a>
              <a href="https://github.com/divyaakrish" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-text-muted hover:text-accent transition-colors">
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-accent">
                  <Github size={20} />
                </div>
                <span>github.com/divyaakrish</span>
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
                placeholder="Enter Name"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2 text-text-muted">Email</label>
              <input 
                type="email" 
                id="email" 
                className="w-full bg-secondary border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-accent transition-colors"
                placeholder="xyz@example.com"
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
  );
}
