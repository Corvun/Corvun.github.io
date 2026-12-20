export default function Home() {
  return (
    <main>
      <h1>Corvun</h1>
      <p>Mathematics, research, handouts, projects, and other things.</p>

      <nav>
        <a href="#papers">Papers &amp; Handouts</a>
        <a href="#blog">Blog</a>
        <a href="https://github.com/Corvun" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </nav>

      <section id="papers">
        <h2>Papers &amp; Handouts</h2>
        <div className="card">
          <div className="card-title">Random Handout (Coming Soon)</div>
          <div className="card-meta">
            Drop PDFs into <code>public/papers/</code> and link them as{" "}
            <code>/papers/your-file.pdf</code>.
          </div>
        </div>
      </section>

      <section id="blog">
        <h2>Blog</h2>
        <div className="card">
          <div className="card-title">First Post (Coming Soon)</div>
          <div className="card-meta">
            Add new pages under <code>src/app/blog/</code>.
          </div>
        </div>
      </section>
    </main>
  );
}
