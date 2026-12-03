const focusAreas = [
  {
    number: "01",
    title: "Web development",
    description: "Building clean, responsive interfaces with HTML, CSS, and JavaScript.",
  },
  {
    number: "02",
    title: "Problem solving",
    description: "Turning complex questions into clear, testable solutions and algorithms.",
  },
  {
    number: "03",
    title: "Computer systems",
    description: "Exploring how software, data, networks, and hardware work together.",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 6l4 4-4 4" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M6.7 3.5 8 6.8 6.4 8.2c.8 2.1 2.4 3.7 4.5 4.5l1.4-1.6 3.3 1.3-.4 3c-.1.7-.7 1.2-1.4 1.2A10.4 10.4 0 0 1 3.4 6.2c0-.7.5-1.3 1.2-1.4l2.1-.3Z" />
    </svg>
  );
}

export default function App() {
  return (
    <main>
      <nav className="nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Gerrison home">
          <span className="brand-mark">G</span>
          <span>Gerrison</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#focus">Focus</a>
          <a className="nav-contact" href="tel:+254762687151">
            Contact
          </a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            Computer science student
          </div>

          <h1>
            Learning to build
            <br />
            <span>what matters.</span>
          </h1>

          <p className="hero-intro">
            Hi, I’m Gerrison. I’m growing my skills in software development,
            computer systems, and thoughtful problem solving.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="tel:+254762687151">
              <PhoneIcon />
              Call Gerrison
            </a>
            <a
              className="button button-secondary"
              href="https://wa.me/254762687151"
              target="_blank"
              rel="noreferrer"
            >
              Send a message
              <ArrowIcon />
            </a>
          </div>
        </div>

        <aside className="code-card" aria-label="Gerrison profile summary">
          <div className="code-card-top">
            <div className="window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span>profile.html</span>
          </div>
          <div className="code-lines">
            <p>
              <span className="line-number">01</span>
              <span className="tag">&lt;student</span>
            </p>
            <p className="indent">
              <span className="line-number">02</span>
              <span className="attribute">name</span>=
              <span className="value">&quot;Gerrison&quot;</span>
            </p>
            <p className="indent">
              <span className="line-number">03</span>
              <span className="attribute">course</span>=
              <span className="value">&quot;Computer Science&quot;</span>
            </p>
            <p className="indent">
              <span className="line-number">04</span>
              <span className="attribute">goal</span>=
              <span className="value">&quot;Build. Learn. Improve.&quot;</span>
            </p>
            <p>
              <span className="line-number">05</span>
              <span className="tag">/&gt;</span>
            </p>
          </div>
          <div className="card-note">
            <span>Based in Kenya</span>
            <span className="card-rule" />
            <span>Open to learning</span>
          </div>
        </aside>
      </section>

      <section className="about" id="about">
        <p className="section-label">About me</p>
        <div className="about-grid">
          <h2>
            Curious by nature.
            <br />
            Driven by progress.
          </h2>
          <div className="about-copy">
            <p>
              I approach computer science with curiosity and patience. Every
              project is a chance to understand a new idea, sharpen a skill,
              and create something useful.
            </p>
            <a href="tel:+254762687151">
              +254 762 687 151
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="focus" id="focus">
        <div className="focus-heading">
          <p className="section-label">Current focus</p>
          <h2>What I’m learning</h2>
        </div>

        <div className="focus-list">
          {focusAreas.map((area) => (
            <article className="focus-item" key={area.number}>
              <span className="focus-number">{area.number}</span>
              <div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </div>
              <span className="focus-arrow" aria-hidden="true">
                <ArrowIcon />
              </span>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <div>
          <p className="footer-kicker">Have an idea or opportunity?</p>
          <h2>Let’s talk.</h2>
        </div>
        <a className="footer-phone" href="tel:+254762687151">
          <span>
            <PhoneIcon />
          </span>
          <div>
            <small>Phone</small>
            <strong>+254 762 687 151</strong>
          </div>
        </a>
      </footer>
    </main>
  );
}
