export default function Home() {
  return (
    <>
      <header className="site-header">
        <nav className="container nav">
          <div className="logo">
            <span className="logo-dot" />
            basic
          </div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#docs">Docs</a>
            <a href="#about">About</a>
          </div>
        </nav>

        <section className="container hero">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Built with Next.js 15
          </span>
          <h1>
            Build something great. <br />
            <span className="gradient-text">Start with basic.</span>
          </h1>
          <p className="lead">
            A minimal starter that gets out of your way — modern styling, fast
            page loads, and zero clutter. Edit one file to make it yours.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href="#get-started">
              Get started →
            </a>
            <a className="btn btn-ghost" href="#docs">
              Read the docs
            </a>
          </div>
        </section>
      </header>

      <main>
        <section id="features" className="container features">
          <div className="card">
            <div className="card-icon">⚡</div>
            <h3>Fast by default</h3>
            <p>Server components, streaming, and zero-config optimization out of the box.</p>
          </div>
          <div className="card">
            <div className="card-icon">🎨</div>
            <h3>Modern styling</h3>
            <p>Thoughtful typography, subtle gradients, and a dark palette that respects your eyes.</p>
          </div>
          <div className="card">
            <div className="card-icon">🧩</div>
            <h3>Easy to extend</h3>
            <p>One page, one layout, one stylesheet. Add what you need, skip what you don't.</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">© 2026 basic. Built with Next.js.</div>
      </footer>
    </>
  );
}
