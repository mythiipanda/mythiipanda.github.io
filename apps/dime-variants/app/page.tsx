import { DimeMark, GithubMark } from "@/components/mark";
import ScrollFx from "@/components/stage/ScrollFx";
import UiClip from "@/components/stage/UiClip";
import { COUNTS, COVERAGE, README, REPO } from "@/lib/site";
import "./home.css";

const sections = [
  { href: "#evidence", label: "Evidence" },
  { href: "#artifacts", label: "Artifacts" },
  { href: "#charts", label: "Charts" },
  { href: "#warehouse", label: "Warehouse" },
];

export default function Home() {
  return (
    <div className="nx-landing">
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('nx-armed')" }} />
      <ScrollFx />
      <a href="#evidence" className="skip-link">Skip to content</a>

      <div className="notice">
        <div className="notice-inner">
          <span className="notice-pill"><span aria-hidden="true" className="notice-dot" />Open source</span>
          <span className="notice-copy">MIT-licensed NBA analysis that runs locally</span>
          <a href={README}>Read the quickstart <span aria-hidden="true">→</span></a>
        </div>
      </div>

      <header className="nav-shell">
        <nav className="nav-bar" aria-label="Primary">
          <div className="nav-left">
            {sections.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </div>
          <a href="#top" className="brand" aria-label="Dime home">
            <DimeMark size={32} color="currentColor" />
          </a>
          <div className="nav-right">
            <a href={REPO}>GitHub</a>
            <a href={README}>Quickstart</a>
            <a href={REPO} className="nav-cta">Get Dime</a>
            <details className="menu">
              <summary aria-label="Open navigation menu"><span /><span /><span /></summary>
              <div className="menu-panel">
                {sections.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
                <a href={REPO}>GitHub</a>
                <a href={README}>Quickstart</a>
              </div>
            </details>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="nx-wrap hero-copy">
            <h1 id="hero-title">Ask the basketball question. Dime shows the work.</h1>
            <p>An open-source NBA analyst on your machine. Every answer shows its SQL and rows.</p>
            <div className="actions">
              <a href={REPO} className="button button-primary" aria-label="Get Dime on GitHub"><GithubMark size={16} />Get Dime</a>
              <a href={README} className="button button-secondary">Quickstart</a>
            </div>
          </div>
          <figure className="nx-wrap media hero-media">
            <UiClip eager flat className="media-fill" src="/clips/hero.mp4" poster="/clips/hero-still.webp" w={2560} h={1638} label="Real product footage: the trade legality answer streaming in, with the illegal verdict panel showing the first-apron hard cap" />
          </figure>
        </section>

        <section id="evidence" className="section section-centered" aria-labelledby="evidence-title">
          <div className="nx-wrap">
            <h2 id="evidence-title" data-reveal>Every figure is checkable.</h2>
            <figure className="media feature-media" data-reveal>
              <UiClip flat className="media-fill" src="/clips/trade-zoom.mp4" poster="/clips/trade-zoom-poster.webp" w={1200} h={740} label="Real product footage: the illegal verdict panel with salary resolution for Dončić and Antetokounmpo, apron position, and the hard-cap explanation" />
            </figure>
            <div className="three-col">
              <div data-reveal>
                <h3>Illegal to the dollar</h3>
                <p>Luka for Giannis, straight up: post-trade payroll $209,989,325 against a $209,015,000 first apron, over by exactly $974,325.</p>
              </div>
              <div data-reveal>
                <h3>SQL stays attached</h3>
                <p>The answer keeps the query it ran next to the result, so the logic can be read instead of inferred.</p>
              </div>
              <div data-reveal>
                <h3>Rows stay attached</h3>
                <p>Salary resolution, apron position and source rows sit beside the verdict.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="artifacts" className="section" aria-labelledby="artifacts-title">
          <div className="nx-wrap">
            <h2 id="artifacts-title" data-reveal>The answer becomes a working artifact.</h2>
            <div className="three-col intro-grid">
              <div data-reveal>
                <h3>Rerun the SQL</h3>
                <p>Open the notebook, change a cell and rerun it. In the recorded example the table re-renders in 7 milliseconds.</p>
              </div>
              <div data-reveal>
                <h3>Follow up in context</h3>
                <p>Ask “and on the road?” after a scoring split. The pronoun resolves against evidence already on screen.</p>
              </div>
              <div data-reveal>
                <h3>Hand off the notebook</h3>
                <p>SQL, markdown and results travel together into the next review.</p>
              </div>
            </div>
            <div className="duo-media" aria-label="Notebook and follow-up product footage">
              <figure className="media" data-reveal>
                <UiClip flat className="media-fill" src="/clips/notebook-zoom.mp4" poster="/clips/notebook-zoom-poster.webp" w={1240} h={1130} label="Real product footage: the compiled notebook open in the editor, SQL cells and markdown, results table re-rendered after a live rerun" />
              </figure>
              <figure className="media" data-reveal>
                <UiClip flat className="media-fill" src="/clips/carryover-zoom.mp4" poster="/clips/carryover-zoom-poster.webp" w={1150} h={810} label="Real product footage: a follow-up question with a pronoun resolving against the evidence rows already on screen" />
              </figure>
            </div>
          </div>
        </section>

        <section id="charts" className="section" aria-labelledby="charts-title">
          <div className="nx-wrap">
            <div className="heading-row">
              <h2 id="charts-title" data-reveal>Charts come from the same rows.</h2>
              <a href={REPO} className="small-action">Inspect the code</a>
            </div>
            <div className="chart-grid">
              <figure data-reveal>
                <div className="media chart-media"><UiClip eager flat className="media-fill" poster="/clips/gfx-shotchart-poster.webp" w={1440} h={848} label="Real product screenshot: a shot chart with zone detail table, attempts and makes by zone, and league-average deltas" /></div>
                <figcaption><strong>Shot charts</strong><span>Attempts, makes and league-average deltas by zone.</span></figcaption>
              </figure>
              <figure data-reveal>
                <div className="media chart-media"><UiClip eager flat className="media-fill" poster="/clips/gfx-scatter-poster.webp" w={1440} h={848} label="Real product screenshot: a usage-versus-efficiency scatter with quadrant lines, league-average reference, and the evidence table with provenance" /></div>
                <figcaption><strong>Scatters</strong><span>Quadrants and reference lines drawn from the cited table.</span></figcaption>
              </figure>
              <figure data-reveal>
                <div className="media chart-media"><UiClip eager flat className="media-fill" poster="/clips/gfx-trend-poster.webp" w={1440} h={848} label="Real product screenshot: a scoring trend line with the game log behind it and a summary artifact of season figures" /></div>
                <figcaption><strong>Trend lines</strong><span>The game log stays with the chart it produced.</span></figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="warehouse" className="section" aria-labelledby="warehouse-title">
          <div className="nx-wrap">
            <h2 id="warehouse-title" data-reveal>A warehouse behind every answer.</h2>
            <p className="section-lede" data-reveal>The 2026-27 season as it is played, with the history behind it.</p>
            <dl className="stats">
              {COUNTS.map((c) => (
                <div key={c.label} data-reveal>
                  <dd>{c.n}</dd>
                  <dt>{c.label}</dt>
                </div>
              ))}
            </dl>
            <div className="warehouse-grid">
              <figure className="media warehouse-media" data-reveal>
                <UiClip flat className="media-fill" src="/clips/warehouse-zoom.mp4" poster="/clips/warehouse-zoom-poster.webp" w={1200} h={1120} label="Real product footage: the scoring-leaders answer streaming in with the artifact table of top scorers, exact figures, and sources" />
              </figure>
              <div className="coverage-block" data-reveal>
                <h3>Coverage, by dataset</h3>
                <dl className="coverage">
                  {COVERAGE.map((c) => (
                    <div key={c.name}>
                      <dt>{c.name}</dt>
                      <dd>{c.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="final-cta" aria-labelledby="cta-title">
          <div className="nx-wrap">
            <h2 id="cta-title" data-reveal>Clone Dime. Ask your own question.</h2>
            <div data-reveal className="clone-chip" aria-label="git clone https://github.com/mythiipanda/dime.git"><span aria-hidden="true">$</span><span className="clone-command"><span className="clone-verb">git clone</span> <span className="clone-url">https://github.com/mythiipanda/dime.git</span></span></div>
            <div className="actions">
              <a href={REPO} className="button button-primary"><GithubMark size={16} />mythiipanda/dime</a>
              <a href={README} className="button button-secondary">Quickstart</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="nx-wrap footer-grid">
          <div className="footer-note">
            <a href="#top" className="footer-brand" aria-label="Dime home"><DimeMark size={24} color="currentColor" /><span>dime</span></a>
            <p>Every figure arrives with the SQL it ran and the rows it used.</p>
          </div>
          <div className="footer-links">
            <div>
              <h2>Project</h2>
              <a href={REPO}>GitHub</a>
              <a href={README}>Quickstart</a>
              <a href={`${REPO}/blob/main/LICENSE`}>MIT license</a>
            </div>
            <div>
              <h2>Page</h2>
              {sections.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
