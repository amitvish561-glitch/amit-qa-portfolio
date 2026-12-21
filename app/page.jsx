import {
  ArrowUpRight,
  ArrowDown,
  MapPin,
  MonitorPlay,
  CalendarDays,
  ShoppingBag,
  ArrowUp,
  Mail,
} from "lucide-react";
import Demo from "./demo";
const work = [
  [
    MonitorPlay,
    "Screenova for Digital Signage",
    "I tested how users create, edit, search for and delete records in UAT. I checked navigation, dropdowns, table filters and form controls across the application.",
    ["UAT", "Regression", "Selenium"],
  ],
  [
    CalendarDays,
    "Screenova for Meeting",
    "I checked meeting forms and navigation, then turned recurring scenarios into reusable regression checks. I used XPath and CSS selectors to locate controls.",
    ["Web UI", "XPath", "Automation"],
  ],
  [
    ShoppingBag,
    "E-commerce Platform Testing",
    "I designed and ran manual tests from registration to order tracking, covering product filters, wishlists, cart updates, checkout and payment.",
    ["Manual QA", "Test cases", "Defect tracking"],
  ],
];
const skills = [
  [
    "Manual testing",
    "Functional, regression, smoke, sanity, integration, UAT, UI, end-to-end and cross-browser testing",
  ],
  [
    "Automation",
    "Selenium WebDriver, ChromeDriver, Java, Flutter, Dart, TestNG, JUnit, Maven and Page Object Model",
  ],
  [
    "Web and locators",
    "HTML, CSS, JavaScript, Chrome DevTools, DOM inspection, XPath and CSS selectors",
  ],
  [
    "Databases and code",
    "SQL, MySQL, Oracle SQL, CRUD validation and basic Python",
  ],
  [
    "Test management",
    "Test design, execution, defect reporting, retesting, Jira, TestRail, Bugzilla and TestLink",
  ],
  [
    "Development tools",
    "Git, GitHub, VS Code, Eclipse, IntelliJ IDEA, Agile, Scrum, SDLC and STLC",
  ],
];
const jobs = [
  [
    "Jul 2026 – Present",
    "QA Analyst",
    "Mumbai, Maharashtra",
    "I test web workflows manually and with automation, inspect UI elements, report defects and retest fixes during regression cycles.",
  ],
  [
    "May 2025 – Sep 2025",
    "Software Testing Virtual Intern",
    "TechNest Intern · Remote",
    "I ran manual and automated tests using Selenium WebDriver, Java and TestNG. I documented defects in Jira and contributed to test plans, smoke tests and regression checks.",
  ],
];
export default function Home() {
  return (
    <>
      <header id="top">
        <nav>
          <a className="logo" href="#top" aria-label="Amit Vishwakarma home">
            AV<b>.</b>
          </a>
          <div className="links">
            {["About", "Projects", "Skills", "Experience"].map((s) => (
              <a key={s} href={"#" + s.toLowerCase()}>
                {s}
              </a>
            ))}
          </div>
          <a className="outline" href="#contact">
            Contact me <ArrowUpRight size={17} />
          </a>
        </nav>
      </header>
      <main>
        <section id="about">
          <div className="hero">
            <div>
              <div className="status">
                <i />
                Open to QA opportunities
              </div>
              <h1>
                Amit
                <br />
                Vishwakarma<b>.</b>
              </h1>
              <div className="role">
                QA Analyst <span />
                <MapPin size={17} /> Mumbai, India
              </div>
              <p>
                I test web applications by hand and automate repeat checks with
                Selenium WebDriver. I focus on the steps where users can get
                stuck, from login to checkout.
              </p>
              <div className="actions">
                <a className="primary" href="#projects">
                  View projects <ArrowDown size={18} />
                </a>
                <a href="https://www.linkedin.com/in/amit-sanjayvishwakarma/">
                  LinkedIn <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
            <Demo />
          </div>
        </section>
        <section id="projects">
          <small>01 / PROJECTS</small>
          <h2>Selected work</h2>
          <div className="grid">
            {work.map(([Icon, title, body, tags]) => (
              <article key={title}>
                <Icon size={28} />
                <h3>{title}</h3>
                <p>{body}</p>
                <div className="tags">
                  {tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="skills">
          <small>02 / SKILLS</small>
          <h2>Testing toolkit</h2>
          <div className="grid">
            {skills.map(([title, body]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="experience">
          <small>03 / EXPERIENCE</small>
          <h2>Career timeline</h2>
          {jobs.map(([date, role, place, body]) => (
            <div className="job" key={role}>
              <code>{date}</code>
              <div>
                <h3>{role}</h3>
                {place}
                <p>{body}</p>
              </div>
            </div>
          ))}
        </section>
        <section id="contact">
          <small>04 / CONTACT</small>
          <h2>Let’s talk QA.</h2>
          <p>I’m open to manual and automation testing roles.</p>
          <div className="actions">
            <a className="primary" href="mailto:vishwakarmaav2001@gmail.com">
              <Mail size={17} />
              vishwakarmaav2001@gmail.com
            </a>
            <a href="https://github.com/amitvish561-glitch">
              GitHub <ArrowUpRight size={16} />
            </a>
            <a href="https://www.linkedin.com/in/amit-sanjayvishwakarma/">
              LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
      </main>
      <footer>
        © {new Date().getFullYear()} Amit Vishwakarma
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  );
}
