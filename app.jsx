import React from "react";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Code2,
  Palette,
  Monitor,
  Menu
} from "lucide-react";
import "./App.css";

function App() {
  const skills = [
    "HTML5", "CSS3", "JavaScript",
    "React.js", "Responsive Design",
    "UI/UX Design"
  ];

  const projects = [
    {
      number: "01",
      title: "Garden Website",
      description:
        "A beautiful and responsive website designed for a garden business.",
      tech: "HTML • CSS • JavaScript"
    },
    {
      number: "02",
      title: "Personal Portfolio",
      description:
        "A modern portfolio website showcasing my skills and projects.",
      tech: "React • CSS • JavaScript"
    },
    {
      number: "03",
      title: "Creative Web Design",
      description:
        "A creative website concept with modern layouts and responsive elements.",
      tech: "HTML • CSS • JavaScript"
    }
  ];

  return (
    <div className="website">

      <nav className="navbar">
        <a href="#home" className="logo">
          FRANCIS<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <ArrowUpRight size={16}/>
        </a>
      </nav>

      <main>

        <section className="hero" id="home">
          <div className="hero-content">
            <div className="availability">
              <span></span> WELCOME TO MY PORTFOLIO
            </div>

            <p className="intro">Hello, I'm Francis 👋</p>

            <h1>
              Creative Mind.
              <br/>
              <span>Digital Creator.</span>
            </h1>

            <p className="hero-description">
              I create modern, beautiful and responsive
              websites with creativity and passion.
              Welcome to my digital space.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore My Work <ArrowUpRight size={18}/>
              </a>

              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>
            </div>

            <div className="socials">
              <a href="https://github.com/" aria-label="GitHub">
                <Github/>
              </a>
              <a href="https://linkedin.com/" aria-label="LinkedIn">
                <Linkedin/>
              </a>
              <a href="mailto:your-email@example.com" aria-label="Email">
                <Mail/>
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-circle">
              <div className="visual-inner">
                <Code2 size={85}/>
                <span>DESIGN & DEVELOPMENT</span>
              </div>
            </div>
            <div className="floating-card">
              <Palette size={22}/>
              <div>
                <strong>Creative Design</strong>
                <small>Ideas into reality</small>
              </div>
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-label">01 — ABOUT ME</div>
          <h2>Turning ideas into <span>digital experiences.</span></h2>

          <p className="section-description">
            I'm Francis, an aspiring web developer who loves
            technology, creativity and designing websites.
            I enjoy learning new technologies and building
            digital experiences that are simple, attractive
            and useful.
          </p>

          <div className="about-cards">
            <div className="info-card">
              <Code2/>
              <h3>Web Development</h3>
              <p>Building responsive and functional websites.</p>
            </div>
            <div className="info-card">
              <Palette/>
              <h3>Creative Design</h3>
              <p>Creating attractive and user-friendly designs.</p>
            </div>
            <div className="info-card">
              <Monitor/>
              <h3>Technology</h3>
              <p>Exploring modern web technologies.</p>
            </div>
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="section-label">02 — MY SKILLS</div>
          <h2>Technologies I <span>work with.</span></h2>

          <div className="skill-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill}>
                <span>0{index + 1}</span>
                <h3>{skill}</h3>
                <div className="skill-line"></div>
              </div>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-label">03 — MY WORK</div>
          <h2>Featured <span>Projects.</span></h2>

          <div className="project-grid">
            {projects.map((project) => (
              <div className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.number}</span>
                  <ArrowUpRight/>
                </div>

                <div className="project-icon">
                  <Code2 size={42}/>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <small>{project.tech}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="section-label">04 — CONTACT</div>
          <h2>Let's create something <span>amazing.</span></h2>
          <p>
            Have a project or an idea? I'd love to hear from you.
          </p>

          <a
            href="mailto:your-email@example.com"
            className="primary-btn"
          >
            Get In Touch <ArrowUpRight/>
          </a>
        </section>

      </main>

      <footer>
        <a href="#home" className="logo">FRANCIS<span>.</span></a>
        <p>© 2026 Francis. All Rights Reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>

    </div>
  );
}

export default App;