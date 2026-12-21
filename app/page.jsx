import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  MapPin,
  Mail,
  Plus,
  Check,
  Monitor,
  CalendarDays,
  ShoppingBag,
  CodeXml,
  ClipboardCheck,
  Database,
  Bug,
  PanelsTopLeft,
  Wrench,
} from "lucide-react";
import Demo, { Motion, Stage } from "./demo";
const linkedin = "https://www.linkedin.com/in/amit-sanjayvishwakarma/";
const github = "https://github.com/amitvish561-glitch";
const email = "vishwakarmaav2001@gmail.com";
const projects = [
  [
    Monitor,
    "Screenova for Digital Signage",
    "I tested how users create, edit and delete records in the UAT environment. I also checked whether search results and filters reflected those changes.",
    ["UAT", "Regression", "Selenium"],
    "Rename a record, save it and search for its new name.",
    "The renamed record appears once. Its other fields stay unchanged.",
  ],
  [
    CalendarDays,
    "Screenova for Meeting",
    "I tested meeting forms and navigation, then wrote reusable regression scenarios. I used XPath and CSS selectors to locate form controls.",
    ["Web UI", "XPath", "CSS selectors"],
    "Leave a required field empty and try to save a meeting.",
    "The form identifies the missing field and prevents submission.",
  ],
  [
    ShoppingBag,
    "E-commerce checkout",
    "I designed and ran manual tests for the shopping journey, from account registration and product search to payment and order tracking.",
    ["Manual QA", "End-to-end", "Checkout"],
    "Change an item’s quantity in the cart, then go to checkout.",
    "Checkout shows the updated quantity and recalculated subtotal.",
  ],
];
const skills = [
  [
    ClipboardCheck,
    "Manual testing",
    "Functional, regression, smoke, sanity, integration, cross-browser and user acceptance testing (UAT)",
  ],
  [
    CodeXml,
    "Test automation",
    "Selenium WebDriver, Java, TestNG, JUnit, Maven, Page Object Model, Flutter and Dart",
  ],
  [
    PanelsTopLeft,
    "Browser testing",
    "Chrome DevTools, DOM inspection, XPath, CSS selectors, HTML, CSS and JavaScript",
  ],
  [
    Database,
    "Data validation",
    "SQL queries and checks for create, read, update and delete operations in MySQL and Oracle",
  ],
  [
    Bug,
    "Defect tracking",
    "Test cases, reproduction steps, defect reports and retesting with Jira, TestRail, Bugzilla and TestLink",
  ],
  [
    Wrench,
    "Development tools",
    "Git, GitHub, VS Code, Eclipse, IntelliJ IDEA, ChromeDriver and basic Python scripting",
  ],
];
function Illustration() {
  return (
    <svg
      viewBox="0 0 520 455"
      className="art"
      aria-hidden="true"
      fill="none"
      stroke="#142546"
      strokeWidth="3.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <linearGradient id="glass" x2="1" y2="1">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#b8eaff" />
        </linearGradient>
        <linearGradient id="metal" x2=".8" y2="1">
          <stop stopColor="#92f4ff" />
          <stop offset=".45" stopColor="#819fff" />
          <stop offset="1" stopColor="#8044fb" />
        </linearGradient>
        <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.5" stroke="none" fill="#829ff2" />
        </pattern>
      </defs>
      <circle
        cx="265"
        cy="226"
        r="205"
        stroke="none"
        fill="#8b81ff"
        opacity=".13"
      />
      <path
        fill="url(#dots)"
        stroke="none"
        d="M21 229h150v128H21zM336 32h122v115H336z"
      />
      <path
        d="M27 181Q-6 74 243 40T484 290Q440 439 181 413"
        className="orbit"
        stroke="#9dcaff"
        strokeDasharray="5 10"
        strokeWidth="2"
      />
      <g transform="rotate(-7 254 220)">
        <rect x="74" y="95" width="354" height="255" rx="19" fill="#132647" />
        <rect x="65" y="84" width="354" height="255" rx="19" fill="white" />
        <path
          d="M65 132v-29q0-19 19-19h316q19 0 19 19v29Z"
          fill="url(#metal)"
        />
        {[90, 108, 126].map((x) => (
          <circle key={x} cx={x} cy="108" r="5" fill="white" stroke="none" />
        ))}
        <path stroke="white" d="M360 108h33" />
        <rect
          x="88"
          y="155"
          width="110"
          height="159"
          rx="10"
          stroke="none"
          fill="#ecf2ff"
        />
        {[180, 226, 272].map((y, i) => (
          <g key={y}>
            <rect
              x="100"
              y={y - 9}
              width="21"
              height="21"
              rx="5"
              fill={i === 2 ? "white" : "#70ebbf"}
              strokeWidth="2"
            />
            {i < 2 && <path d={"M105 " + y + "l4 5 8-9"} strokeWidth="2.5" />}
            <path d={"M133 " + y + "h48"} stroke="#8599bf" strokeWidth="7" />
          </g>
        ))}
        <path
          d="M223 167h140m-140 31h90m-90 104h140"
          stroke="#cddaf5"
          strokeWidth="10"
        />
      </g>
      <g className="badge">
        <g transform="rotate(-11 410 89)">
          <rect x="366" y="54" width="96" height="76" rx="18" fill="#142546" />
          <rect x="361" y="48" width="96" height="76" rx="18" fill="#71efbf" />
          <path d="M388 84l15 16 28-30" strokeWidth="9" />
        </g>
      </g>
      <g className="lens">
        <path d="M356 302l32 31" strokeWidth="24" />
        <path d="M384 326l76 75" strokeWidth="42" />
        <path d="M384 326l76 75" stroke="#3665fb" strokeWidth="34" />
        <path d="M386 316l73 72" stroke="#88aaff" strokeWidth="5" />
        <circle cx="293" cy="242" r="99" fill="#173362" />
        <circle cx="289" cy="236" r="98" fill="url(#metal)" />
        <circle cx="289" cy="236" r="81" fill="url(#glass)" />
        <path d="M225 219q8-34 45-46" stroke="#bddfff" strokeWidth="8" />
        <g className="bug">
          <g transform="rotate(15 289 236)" strokeWidth="5">
            <path d="M274 202l-9-13m39 13 9-13m-50 38-17-11v-9m17 34h-21m21 14-17 10v10m69-48 17-11v-9m-17 34h21m-21 14 17 10v10" />
            <circle cx="289" cy="216" r="18" fill="#132647" />
            <rect
              x="262"
              y="216"
              width="54"
              height="60"
              rx="24"
              fill="#ff955c"
            />
            <path d="M289 233v42" />
          </g>
        </g>
        <path
          className="scan"
          d="M226 236h126"
          stroke="#215fff"
          strokeWidth="3"
        />
      </g>
      <g className="codeBox">
        <g transform="rotate(8 104 334)">
          <rect x="40" y="300" width="126" height="72" rx="16" fill="#142546" />
          <rect x="35" y="294" width="126" height="72" rx="16" fill="white" />
          <path
            d="M74 317l-15 13 15 13m48-26 15 13-15 13m-17-32-14 38"
            stroke="#2855ef"
            strokeWidth="6"
          />
        </g>
      </g>
      <path
        className="shine"
        d="M60 44l6 22 21 6-21 6-6 22-6-22-21-6 21-6Z"
        fill="#ffbd55"
      />
      <path
        d="M473 188v27m-13-14h26M206 383v24m-12-12h24"
        stroke="#8fe7ff"
        strokeWidth="5"
      />
    </svg>
  );
}
function Project({ data, index }) {
  const [Icon, title, desc, tags, step, result] = data;
  return (
    <article>
      <div className={"cover cover" + index} aria-hidden="true">
        <div className="mock">
          <div className="toolbar">● ● ●</div>
          <div className="screen">
            <Icon size={36} />
            <div className="lines">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
        <span>
          <Check size={22} strokeWidth={3} />
        </span>
      </div>
      <div className="copy">
        <div className="tags">
          {tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <h3>{title}</h3>
        <p>{desc}</p>
        <details>
          <summary>
            Sample test case <Plus size={18} />
          </summary>
          <p>
            <strong>Steps</strong> {step}
          </p>
          <p>
            <strong>Expected result</strong> {result}
          </p>
        </details>
      </div>
    </article>
  );
}
export default function Home() {
  return (
    <>
      <Motion />
      <header id="top">
        <nav>
          <a className="logo" href="#top" aria-label="Amit Vishwakarma home">
            AV<span>.</span>
          </a>
          <div className="links">
            {["About", "Projects", "Experience", "Skills", "Demo"].map((t) => (
              <a key={t} href={"#" + t.toLowerCase()}>
                {t}
              </a>
            ))}
          </div>
          <a className="dark" href="#contact">
            Get in touch <ArrowUpRight size={17} />
          </a>
        </nav>
      </header>
      <main>
        <section id="about">
          <svg
            className="waves"
            viewBox="0 0 1440 250"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ribbon">
                <stop stopColor="#43dbff" />
                <stop offset=".48" stopColor="#8070ff" />
                <stop offset="1" stopColor="#ff78de" />
              </linearGradient>
            </defs>
            {Array.from({ length: 26 }, (_, i) => (
              <path
                key={i}
                d={`M-10 ${130 + i * 5} C460 ${360 - i * 6} 840 ${-20 + i * 12} 1450 ${170 - i * 6}`}
                stroke="url(#ribbon)"
                strokeWidth="1.2"
                fill="none"
              />
            ))}
          </svg>
          <div className="wrap hero">
            <div>
              <div className="status">
                <i />
                Open to QA roles
              </div>
              <h1>
                Amit <br />
                <span>Vishwakarma.</span>
              </h1>
              <div className="role">
                QA Analyst <em>•</em> Manual &amp; Automation Testing
              </div>
              <p>
                I test web applications, document bugs and automate regression
                checks with Selenium WebDriver. My work covers digital signage,
                meeting management and online shopping.
              </p>
              <div className="actions">
                <a className="primary" href="#projects">
                  View projects <ArrowDown size={18} />
                </a>
                <a className="plain" href={linkedin}>
                  LinkedIn <ArrowUpRight size={17} />
                </a>
              </div>
              <div className="location">
                <MapPin size={16} /> Mumbai, India
              </div>
            </div>
            <Stage>
              <Illustration />
            </Stage>
          </div>
        </section>
        <section id="projects" className="wrap">
          <small>Projects</small>
          <h2>What I’ve tested</h2>
          <div className="cards">
            {projects.map((data, i) => (
              <Project key={data[1]} data={data} index={i} />
            ))}
          </div>
        </section>
        <section id="experience">
          <div className="wrap split">
            <div>
              <small>Experience</small>
              <h2>My QA roles</h2>
            </div>
            <div className="timeline">
              {[
                [
                  "Jul 2026 – Present",
                  "QA Analyst",
                  "Mumbai, India",
                  "I write and run test cases for web applications, reproduce defects and document the steps for developers. After a fix, I retest the affected workflow and run regression checks.",
                ],
                [
                  "May 2025 – Sep 2025",
                  "Software Testing Intern",
                  "TechNest Intern · Remote",
                  "I ran manual tests and automated browser checks with Java, Selenium WebDriver and TestNG. I logged defects in Jira and helped prepare test plans for smoke and regression testing.",
                ],
              ].map(([date, title, place, body]) => (
                <div className="job" key={date}>
                  <time>{date}</time>
                  <h3>{title}</h3>
                  {place}
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="skills" className="wrap">
          <small>Skills</small>
          <h2>Methods and tools</h2>
          <div className="skills">
            {skills.map(([Icon, title, body]) => (
              <div key={title}>
                <Icon size={25} />
                <h3>{title}</h3>
                <p>{body}.</p>
              </div>
            ))}
          </div>
        </section>
        <section className="wrap split lab" id="demo">
          <div>
            <small>Interactive demo</small>
            <h2>Test this page</h2>
            <p>
              Run four quick checks in your browser. They verify the projects
              link, section IDs, email link format and mobile viewport setting.
            </p>
          </div>
          <Demo />
        </section>
        <section id="contact">
          <div className="wrap">
            <small>Contact</small>
            <h2>Hiring a QA analyst?</h2>
            <p>
              I’m based in Mumbai and open to manual and automation testing
              roles.
            </p>
            <div className="actions">
              <a className="primary" href={"mailto:" + email}>
                <Mail size={18} />
                {email}
              </a>
              <a href={linkedin}>
                LinkedIn <ArrowUpRight size={16} />
              </a>
              <a href={github}>
                GitHub <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap">
        © {new Date().getFullYear()} Amit Vishwakarma
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  );
}
