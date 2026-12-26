
import {
  ArrowUpRight,
  Menu,
  Monitor,
  Smartphone,
  Code2,
  CloudSun,
  Layers3,
  Sparkles,
} from "lucide-react";
import { useForm, ValidationError } from "@formspree/react";
import "./styles/main.scss";
import { useEffect, useState } from "react";


const services = [
  {
    number: "01",
    icon: Monitor,
    title: "Business Websites",
    description:
      "Professional websites that present your business and build trust with your customers.",
      link: "#business-websites", 
  },
  {
    number: "02",
    icon: Layers3,
    title: "Landing Pages",
    description:
      "Focused, modern landing pages designed to introduce your offer and encourage action.",
      link: "#landing-pages", 
  },
  {
    number: "03",
    icon: Smartphone,
    title: "Responsive Design",
    description:
      "Seamless website experiences across desktop, tablet and mobile devices.",
      link: "#responsive-design", 
  },
  {
    number: "04",
    icon: Code2,
    title: "React Development",
    description:
      "Interactive web interfaces built with modern front-end technologies.",
      link: "#react-development", 
  },
  {
    number: "05",
    icon: CloudSun,
    title: "API Integration",
    description:
      "Dynamic websites connected to external data and useful online services.",
       link: "#api-integration",
  },
  {
    number: "06",
    icon: Sparkles,
    title: "Website Redesign",
    description:
      "A fresh, thoughtful look for websites that need a more modern experience.",
      link: "#website-redesign", 
  },
];
const projects = [
  {
    number: "01",
    name: "WeatherNow",
    category: "Independent Project",
    description:
      "A weather application displaying forecast data from an external API.",
    tech: "React · TypeScript · Open-Meteo API",
    className: "project-weather",
    visual: "weather",
     link: "https://balina83.github.io/weather-app/",
  },
  {
    number: "02",
    name: "SportFit",
    category: "Independent Project",
    description:
      "A fitness web project developed independently using modern front-end technologies.",
    tech: "React · TypeScript",
    className: "project-sportfit",
    visual: "sportfit",
    link: "https://balina83.github.io/sportfit/",
  },
  {
    number: "03",
    name: "Personal Portfolio",
    category: "Independent Project",
    description:
      "A personal website presenting front-end skills and completed projects.",
    tech: "HTML · SCSS · JavaScript · Vite",
    className: "project-portfolio",
    visual: "portfolio",
    link: "https://balina83.github.io/portfolio/",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
   const [selectedService, setSelectedService] = useState("");
  const [serviceOpen, setServiceOpen] = useState(false);
  const [state, handleSubmit, reset] = useForm("maejlzvb");
   useEffect(() => {
    const sections = document.querySelectorAll(
      ".services, .work, .figma-work, .about"
    );

    const observer = new IntersectionObserver(
    
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    sections.forEach((section) => {
      section.classList.add("reveal-section");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []); 
  useEffect(() => {
  if (state.succeeded) {
    reset();
  }
}, [state.succeeded, reset]);
  return (
    <main className="website">
      <header className="header">
        <a className="logo" href="#home">
          webcraft<span>.</span>
        </a>

       <nav className="navigation">
  <a href="#services">Services</a>
  <a href="#work">Our Work</a>
  <a href="#figma-work">Figma to Code</a>
  <a href="#about">About</a>
</nav>

        <a className="header-contact" href="#contact">
          Let's talk <ArrowUpRight size={17} />
        </a>

       <button
  className="menu-button"
  aria-label="Menu"
  aria-expanded={menuOpen}
  onClick={() => setMenuOpen(!menuOpen)}
>
  <Menu size={24} />
</button>

{menuOpen && (
  <nav className="mobile-navigation">
    <a href="#services" onClick={() => setMenuOpen(false)}>
      Services
    </a>
    <a href="#work" onClick={() => setMenuOpen(false)}>
      Our Work
    </a>
    <a href="#figma-work" onClick={() => setMenuOpen(false)}>
      Figma to Code
    </a>
    <a href="#about" onClick={() => setMenuOpen(false)}>
      About
    </a>
    <a href="#contact" onClick={() => setMenuOpen(false)}>
      Let's talk
    </a>
  </nav>
)}
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">
            INDEPENDENT WEB DEVELOPMENT STUDIO
          </p>

          <h1>
            Websites that work.
            <br />
            <span>Designed to impress.</span>
          </h1>

          <p className="hero-description">
            Modern websites and digital solutions
            for businesses ready to grow.
          </p>

          <a className="primary-button" href="#contact">
            Discuss your project
            <ArrowUpRight size={19} />
          </a>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-center">
            <span>W</span>
          </div>
          <div className="visual-label">
            <span>CREATIVE</span>
            <span>TECHNOLOGY</span>
            <span>DESIGN</span>
          </div>
        </div>

        <div className="hero-footer">
          <span>DESIGN · DEVELOPMENT · DIGITAL</span>
         <a href="#services" className="scroll-link">
  SCROLL TO EXPLORE <span>↓</span>
</a>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WHAT I CAN DO</p>
            <h2>
              Digital solutions
              <br />
              <span>made with purpose.</span>
            </h2>
          </div>
          <p className="section-intro">
            From a simple landing page to an interactive
            web application — thoughtful development
            for your next idea.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.number}>
                <div className="service-top">
                  <span>{service.number}</span>
                  <Icon size={25} strokeWidth={1.5} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
               <a
  href={service.link}
  className="service-arrow"
  aria-label={`Learn more about ${service.title}`}
>
  <ArrowUpRight size={20} />
</a> 
              </article>
            );
          })}
        </div>
      </section>
     <section className="service-detail section" id="business-websites">
  <p className="eyebrow">01 — BUSINESS WEBSITES</p>

  <h2>
    Websites that build
    <br />
    <span>trust and credibility.</span>
  </h2>

  <p className="service-detail-description">
    A professional website is more than an online presence.
    It helps your business communicate its value, connect
    with customers and make a lasting impression.
  </p>

  <div className="service-detail-bottom">
    <span>STRATEGY · DESIGN · DEVELOPMENT</span>
    <a href="#contact">
      Let's discuss your project <ArrowUpRight size={18} />
    </a>
  </div>
</section> 
<section className="service-detail section" id="landing-pages">
  <p className="eyebrow">02 — LANDING PAGES</p>

  <h2>
    Clear messages.
    <br />
    <span>Meaningful results.</span>
  </h2>

  <p className="service-detail-description">
    Landing pages that introduce your product or service,
    highlight what makes it valuable and guide visitors
    towards the next step.
  </p>

  <div className="service-detail-bottom">
    <span>FOCUS · STRUCTURE · DEVELOPMENT</span>
    <a href="#contact">
      Let's discuss your project <ArrowUpRight size={18} />
    </a>
  </div>
</section>
<section className="service-detail section" id="responsive-design">
  <p className="eyebrow">03 — RESPONSIVE DESIGN</p>

  <h2>
    One website.
    <br />
    <span>Every screen.</span>
  </h2>

  <p className="service-detail-description">
    Every website should feel natural and easy to use
    on any device. I create responsive layouts that
    adapt smoothly to desktops, tablets and smartphones.
  </p>

  <div className="service-detail-bottom">
    <span>DESKTOP · TABLET · MOBILE</span>
    <a href="#contact">
      Let's discuss your project <ArrowUpRight size={18} />
    </a>
  </div>
</section>
<section className="service-detail section" id="react-development">
  <p className="eyebrow">04 — REACT DEVELOPMENT</p>

  <h2>
    Interactive experiences.
    <br />
    <span>Built with React.</span>
  </h2>

  <p className="service-detail-description">
    Modern web applications built with React and TypeScript.
    From dynamic interfaces to interactive features,
    every detail is developed with clarity and performance in mind.
  </p>

  <div className="service-detail-bottom">
    <span>REACT · TYPESCRIPT · MODERN FRONT-END</span>
    <a href="#contact">
      Let's discuss your project <ArrowUpRight size={18} />
    </a>
  </div>
</section>
<section className="service-detail section" id="api-integration">
  <p className="eyebrow">05 — API INTEGRATION</p>

  <h2>
    Real-time data.
    <br />
    <span>Connected experiences.</span>
  </h2>

  <p className="service-detail-description">
    I connect websites to external APIs to display
    useful, up-to-date information. From weather forecasts
    to dynamic content, data becomes part of the user experience.
  </p>

  <div className="service-detail-bottom">
    <span>API · DATA · INTEGRATION</span>
    <a href="#contact">
      Let's discuss your project <ArrowUpRight size={18} />
    </a>
  </div>
</section>
<section className="service-detail section" id="website-redesign">
  <p className="eyebrow">06 — WEBSITE REDESIGN</p>

  <h2>
    A fresh perspective.
    <br />
    <span>A better experience.</span>
  </h2>

  <p className="service-detail-description">
    I transform outdated websites into modern,
    responsive and visually consistent experiences.
    Better structure, thoughtful details and a fresh design
    help your website feel relevant again.
  </p>

  <div className="service-detail-bottom">
    <span>REDESIGN · RESPONSIVE · MODERN UI</span>
    <a href="#contact">
      Let's discuss your project <ArrowUpRight size={18} />
    </a>
  </div>
</section>
      <section className="work section" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SELECTED PROJECTS</p>
            <h2>
              A little of
              <br />
              <span>what I create.</span>
            </h2>
          </div>
          <p className="section-intro">
           Original UI design and front-end development — from initial concept to live interactive web apps.
          </p>
        </div>

       <div className="projects-grid">
  {projects.map((project) => (
    <a
  className={`project-card ${
  project.className === "project-portfolio" ? "project-card-featured" : ""
}`}
  key={project.number}
  href={project.link}
  target="_blank"
  rel="noopener noreferrer"
>
      <div className={`project-visual ${project.className}`}>
        <div className={`project-preview ${project.visual}`}>
          <span>{project.name}</span>
          <div className="preview-decoration" />
        </div>
        <span className="project-number">{project.number}</span>
      </div>

      <div className="project-info">
        <div>
          <p className="project-category">{project.category}</p>
          <h3>{project.name}</h3>
        </div>
        <ArrowUpRight size={21} />
      </div>

      <p className="project-description">{project.description}</p>
      <p className="project-tech">{project.tech}</p>
    </a>
  ))}
</div>
      </section>
<section className="figma-work section" id="figma-work">
  <div className="section-heading">
    <div>
      <p className="eyebrow">DESIGN TO DEVELOPMENT</p>
      <h2>
        From Figma
        <br />
        <span>to code.</span>
      </h2>
    </div>

    <p className="section-intro">
      Turning ready-made designs into responsive,
      pixel-conscious websites with clean code.
    </p>
  </div>

  <div className="figma-projects">
  {/* Hlegal */}
  <a
    className="figma-card"
    href="https://balina83.github.io/homework-1/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <div className="figma-visual figma-hlegal">
      <span>Hlegal</span>
      <div className="figma-decoration" />
    </div>

    <div className="figma-info">
      <p className="project-category">FIGMA TO CODE</p>
      <ArrowUpRight size={21} />
    </div>

    <p className="project-description">
      A responsive website developed from a Figma design.
    </p>

    <p className="project-tech">HTML · SCSS · JavaScript</p>
  </a>

  {/* WebStudio */}
  <a
    className="figma-card"
    href="https://balina83.github.io/webstudio/webstudio/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <div className="figma-visual figma-webstudio">
      <span>WebStudio</span>
      <div className="figma-decoration" />
    </div>

    <div className="figma-info">
      <p className="project-category">FIGMA TO CODE</p>
      <ArrowUpRight size={21} />
    </div>

    <p className="project-description">
      A structured website layout implemented from a Figma design.
    </p>

    <p className="project-tech">HTML · CSS · JavaScript</p>
  </a>


  </div>
</section>

      <section className="about section" id="about">
        <div className="about-visual">
          <div className="about-circle">
            <span>W.</span>
            <div className="about-small-circle" />
          </div>
          <p>THOUGHTFUL DESIGN. CLEAN CODE.</p>
        </div>

        <div className="about-content">
          <p className="eyebrow">A LITTLE ABOUT THE STUDIO</p>
          <h2>
            Good ideas deserve
            <br />
            <span>great websites.</span>
          </h2>
          <p>
            WebCraft Studio creates modern, responsive websites
            for businesses and individuals who want to build
            a clear and professional online presence.
          </p>
          <p>
            From the first idea to the final details, every project
            is developed with care. I focus on clean design,
            smooth functionality and reliable front-end code
            to create websites that work beautifully on every device.
          </p>

          <div className="about-values">
            <span>01 — Thoughtful approach</span>
            <span>02 — Responsive by design</span>
            <span>03 — Attention to detail</span>
          </div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
        <h2>
          Let's create
          <br />
          <span>something meaningful.</span>
        </h2>
        <p className="contact-description">
          Tell me about your idea. Let's explore how
          we can turn it into a modern digital experience.
        </p>
      

<p className="contact-label">GET IN TOUCH DIRECTLY</p>
<div className="contact-links">
<a
  className="contact-email"
  href="mailto:alina.bessonova83@gmail.com"
>
  alina.bessonova83@gmail.com
  <ArrowUpRight size={18} />
</a> 
      
<a
  className="contact-email"
  href="https://t.me/Alina100419"
  target="_blank"
  rel="noopener noreferrer"
>
  Telegram
  <ArrowUpRight size={18} />
</a>
</div>
<form
  className="contact-form"
  onSubmit={handleSubmit}
>
{state.succeeded && (
  <p className="form-success">
    Thank you! Your message has been sent successfully.
    I'll get back to you soon.
  </p>
)}  

  <input
    type="text"
    placeholder="Your name"
    name="name"
    required
  />

  <input
    type="email"
    placeholder="Your email"
    name="email"
    required
  />
  <ValidationError
  field="email"
  errors={state.errors}
/>

 <div className="custom-select">
  <select
    className="custom-select-native"
    name="service"
    value={selectedService}
    onChange={(e) => setSelectedService(e.target.value)}
    required
    tabIndex={-1}
    aria-hidden="true"
  >
    <option value="">Select a service</option>
    <option value="Business Website">Business Website</option>
    <option value="Landing Page">Landing Page</option>
    <option value="React Development">React Development</option>
    <option value="Website Redesign">Website Redesign</option>
    <option value="Other">Other</option>
  </select>

  <button
    type="button"
    className="custom-select-button"
    onClick={() => setServiceOpen(!serviceOpen)}
  >
    {selectedService || "Select a service"}
    <span className={serviceOpen ? "arrow rotated" : "arrow"}>↓</span>
  </button>

  {serviceOpen && (
    <div className="custom-select-options">
      {[
        "Business Website",
        "Landing Page",
        "React Development",
        "Website Redesign",
        "Other",
      ].map((service) => (
        <button
          type="button"
          key={service}
          onClick={() => {
            setSelectedService(service);
            setServiceOpen(false);
          }}
        >
          {service}
        </button>
      ))}
    </div>
  )}
</div>
  <textarea
    name="message"
    placeholder="Tell me about your project..."
    rows={5}
    required
  />

 <button
  type="submit"
  className="primary-button"
  disabled={state.submitting}
>
  {state.submitting ? "Sending..." : "Send Message"}
  <ArrowUpRight size={19} />
</button>
</form>
       
      </section>

      <footer className="footer">
        <a className="logo" href="#home">
          webcraft<span>.</span>
        </a>
        <p>Independent Web Development Studio</p>
        <span>© 2026 WebCraft Studio</span>
      </footer>
    </main>
  );
}

export default App;
