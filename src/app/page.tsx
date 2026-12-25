import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <a href="/" className="brand">
          Shahd<span>.</span>
        </a>

        <div className="nav-links">
          {navigation.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-contact">
          Let's talk <span>↗</span>
        </a>
      </nav>

      <section className="hero" id="about">
        <div className="hero-content">
          <p className="eyebrow">
            <span className="status-dot" />
            CREATIVE DEVELOPER . EGYPT
          </p>

          <h1>
            Hello, I'm
            <br />
            <span className="name">Shahd Alasklany.</span>
            <br />
            I build things
            <br />
            <span className="outline-text">beyond code.</span>
          </h1>

          <p className="hero-description">
            A developer exploring the intersection of technology,
            creativity, and meaningful digital experiences.
          </p>

          <div className="hero-actions">
            <a href="#work" className="primary-button">
              Explore my work <span>↗</span>
            </a>

            <a href="#contact" className="text-link">
              Get in touch
            </a>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract geometric artwork">
          <div className="art-circle circle-one" />
          <div className="art-circle circle-two" />
          <div className="art-square" />
          <div className="art-ring" />
          <span className="art-star">✳</span>
          <span className="art-caption">A LITTLE BIT OF EVERYTHING.</span>
          <span className="art-number">01 / 03</span>
        </div>

        <div className="hero-footer">
            <span>SCROLL TO EXPLORE</span>
            <span>DESIGNING . BUILDING . EXPLORING</span>
        </div>
      </section>

      <section className="projects-section" id="work">
          <div className="projects-heading">
            <div>
              <p>01 _ SELECTED WORK</p>
              <h2>Things I've brought to life.</h2>
            </div>

            <span> A collection of experiments &amp; ideas.</span>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
      </section>    
      
      <section className="about-section" id="about-me">
            <div className="about-label">
              <p>02 _ A LITTLE ABOUT ME</p>
              <span>THE PERSON BEHIND THE SCREEN.</span>
            </div>

            <div className="about-content">
              <h2>
                I like turning ideas
                <span> into experiences.</span>
              </h2>
              
                <p>
                  I build digital experiences where technology meets creativity.
                  My work spans web development, mobile applications, and
                  different areas of computer science, with a focus on turning
                  ideas into functional, thoughtful, and engaging products.
                </p>

                <p>
                  I enjoy exploring different technologies, solving problems,
                  and bringing concepts to life through code and design.
                  I believe the best digital experiences are not only built to work —
                  they're built to connect with people.
                </p>

                <p>
                  For me, code is more than making things work.
                  It's another way to create, experiment, and express ideas.
                </p>

            </div>
            <div className="about-focus">
              <div>
                <span>01</span>
                <h3>Web Development</h3>
                <p>Building responsive and interactive web experiences.</p>
              </div>
              <div>
                <span>02</span>
                <h3>Mobile Development</h3>
                <p>Creating practical applications with thoughtful interfaces</p>
              </div>

              <div>
                <span>03</span>
                <h3>Creative Problem Solving</h3>
                <p>Exploring ideas, experimenting with technologies, 
                  and turning concepts into functional solutions.</p>
              </div>
            </div>
      </section>      

      <section className="contact-section" id="contact">
        <div>  
          <p>02 - GET IN TOUCH</p>
          <h2>
            Have something<br />
            <span>in mind?</span>
          </h2>
          <p className="contact-description">
            Have a project, an idea, or just want to connect?
            My inbox is always open.
          </p>
          <a 
            href="mailto:shahdalasklany@gmail.com"
            className="contact-email"
          >
            shahdalasklany@gmail.com <span>↗</span>
          </a>
        </div>
        <div className="contact-bottom">
            <span>LET'S CREATE SOMETHING MEANINGFUL.</span>
            <div className="social-links">
              <a 
                href="https://github.com/Shahdasklany"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/shahd-alasklany-2oo6"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>

              <a href="mailto:shahdalasklany@gmail.com">
                Email ↗
              </a>
            </div>
        </div>

        <footer className="site-footer">
            <a href="#" className="brand">S.A<span>.</span></a>
            <p>© 2026 Shahd. Made with curiosity & code.</p>
            <a href="#">Back to top ↑</a>
        </footer>
      </section>
    </main>
  );
}