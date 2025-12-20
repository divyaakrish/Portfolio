export function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="container-custom">
        <h2 className="text-center text-3xl md:text-4xl mb-12">Learning <span className="text-accent">Experience</span></h2>
        
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Experience Item 1 */}
          <div className="relative pl-8 border-l-2 border-accent/30 hover:border-accent transition-colors">
            <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-accent"></span>
            <h3 className="text-2xl font-bold text-white">MERN Stack Intern</h3>
            <div className="flex justify-between items-center mb-2">
              <span className="text-accent font-medium">Specified Mentor</span>
              <span className="text-sm text-text-muted">Nov 2025 - Present</span>
            </div>
            <p className="mb-2 text-text-muted">
              Developed and maintained responsive web applications using React and Node.js. 
            </p>
            <ul className="list-disc list-inside text-sm text-text-muted space-y-1">
              <li>Reduced page load time by 40% through image optimization</li>
              <li>Implemented secure user authentication utilizing JWT</li>
            </ul>
          </div>

          {/* Experience Item 2 */}
          <div className="relative pl-8 border-l-2 border-accent/30 hover:border-accent transition-colors">
            <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-secondary border-2 border-accent"></span>
            <h3 className="text-2xl font-bold text-white">Full Stack Development Training</h3>
            <div className="flex justify-between items-center mb-2">
              <span className="text-accent font-medium">Nxtwave Academy</span>
              <span className="text-sm text-text-muted">Aug 2024 - Present</span>
            </div>
            <p className="mb-2 text-text-muted">
              Doing intensive training in full stack web development technologies.
              Gaining hands-on experience in HTML, CSS, JavaScript, React, Node.js, and MongoDB.

            </p>
            <ul className="list-disc list-inside text-sm text-text-muted space-y-1">
              <li>Mastered HTML, CSS, JavaScript and React fundamentals</li>
              <li>Built multiple responsive web applications and projects as part of the curriculum.
</li>
              <li>Participated in weekly code reviews</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
