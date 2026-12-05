import { DimeMark, GithubMark } from "@/components/mark";
import UiClip from "@/components/stage/UiClip";
import { COUNTS, COVERAGE, README, REPO } from "@/lib/site";
import "./home.css";

export default function Home() {
  return (
    <div className="hx-landing">
      <a href="#work" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-[14px] focus:text-canvas">
        Skip to content
      </a>
      <header className="site-head">
        <div className="wrap flex h-[64px] items-center justify-between">
          <a href="#top" className="flex items-center gap-0 text-[22px] font-semibold leading-none tracking-[-0.02em] text-ink" aria-label="Dime home">
            <DimeMark size={19} />
            ime
          </a>
          <nav className="flex items-center gap-7 text-[14px] font-medium text-ink-2" aria-label="Primary">
            <a href={README} className="hidden h-11 items-center transition-colors hover:text-white sm:flex">Quickstart</a>
            <a href={REPO} className="flex h-11 items-center gap-2 text-ink transition-colors hover:text-accent">
              <GithubMark size={16} />
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap flex flex-col items-center pb-[72px] pt-28 text-center md:pb-[96px] md:pt-36">
            <div className="mx-auto flex max-w-[780px] flex-col items-center gap-7">
              <h1 className="display enter max-w-[17ch]">Ask the basketball question. Dime shows the work.</h1>
              <div className="enter flex flex-col items-center gap-8" style={{ "--i": 1 } as React.CSSProperties}>
                <p className="lede mx-auto">
                  An open-source NBA analyst that runs on your machine. Every figure arrives with the SQL it ran and the rows it used.
                </p>
                <div className="btn-row">
                  <a href={REPO} className="btn btn-primary">
                    <GithubMark size={16} />
                    Get Dime on GitHub
                  </a>
                  <a href={README} className="btn btn-ghost">Read the quickstart</a>
                </div>
              </div>
            </div>
            <figure className="enter hero-still mt-20 md:mt-[128px]" style={{ "--i": 2 } as React.CSSProperties}>
              <UiClip eager className="max-md:h-auto" src="/clips/hero.mp4" poster="/clips/hero-still.webp" w={1600} h={1024} label="Real product footage: the trade legality answer streaming in, with the illegal verdict panel showing the first-apron hard cap" />
            </figure>
          </div>
        </section>

        <div id="work" className="scroll-mt-8">

          <section className="band band-light">
            <div className="wrap-wide feat grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
              <div className="flex flex-col gap-5">
                <h2 className="title">A trade verdict you can <span className="accent">audit to the dollar</span></h2>
                <p className="body-copy">
                  Luka for Giannis, straight up: illegal. Post-trade payroll $209,989,325 against a $209,015,000 first apron, over by exactly $974,325.
                </p>
              </div>
              <figure className="evidence">
                <UiClip className="max-md:h-auto" src="/clips/trade.mp4" poster="/clips/trade-still.webp" w={1440} h={921} label="Real product footage: the illegal verdict panel with salary resolution for Dončić and Antetokounmpo, apron position, and the hard-cap explanation" />
              </figure>
            </div>
          </section>

          <section className="band band-cobalt">
            <div className="wrap-wide feat grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
              <figure className="evidence max-lg:order-last">
                <UiClip className="max-md:h-auto" src="/clips/notebook.mp4" poster="/clips/notebook-still.webp" w={1440} h={921} label="Real product footage: the compiled notebook open in the editor, SQL cells and markdown, results table re-rendered after a live rerun" />
              </figure>
              <div className="flex flex-col gap-5">
                <h2 className="title">The answer becomes a <span className="accent">notebook you can rerun</span></h2>
                <p className="body-copy">
                  Open the editor, change the SQL, rerun the cell. The table re-renders in 7 milliseconds. The notebook is the artifact you hand to the next person.
                </p>
              </div>
            </div>
          </section>

          <section className="band band-light">
            <div className="wrap-wide feat flex flex-col gap-10 md:gap-12">
              <div className="flex max-w-[640px] flex-col gap-5">
                <h2 className="title">Charts drawn from the <span className="accent">same rows as the answer</span></h2>
                <p className="body-copy">
                  Shot charts, scatters, trend lines: each minted inline from the rows the answer cites.
                </p>
              </div>
              <figure className="evidence">
                <div className="gfx-grid">
                  <UiClip className="max-md:h-auto" poster="/clips/gfx-scatter-poster.webp" w={1440} h={848} label="Real product screenshot: a usage-versus-efficiency scatter with quadrant lines, league-average reference, and the evidence table with provenance" />
                  <UiClip className="max-md:h-auto" poster="/clips/gfx-shotchart-poster.webp" w={1440} h={848} label="Real product screenshot: a shot chart with zone detail table, attempts and makes by zone, and league-average deltas" />
                  <UiClip className="max-md:h-auto" poster="/clips/gfx-trend-poster.webp" w={1440} h={848} label="Real product screenshot: a scoring trend line with the game log behind it and a summary artifact of season figures" />
                </div>
              </figure>
            </div>
          </section>

          <section className="band band-cobalt">
            <div className="wrap-wide feat grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
              <figure className="evidence max-lg:order-last">
                <UiClip className="max-md:h-auto" src="/clips/carryover.mp4" poster="/clips/carryover-still.webp" w={1440} h={921} label="Real product footage: a follow-up question with a pronoun resolving against the evidence rows already on screen" />
              </figure>
              <div className="flex flex-col gap-5">
                <h2 className="title">Follow-ups <span className="accent">carry the evidence with them</span></h2>
                <p className="body-copy">
                  Ask “and on the road?” after a scoring split. The pronoun resolves against the rows already on screen, and the new answer cites its own.
                </p>
              </div>
            </div>
          </section>

          <section className="band band-light warehouse">
            <div className="wrap-wide flex flex-col gap-12 md:gap-16">
              <div className="flex max-w-[680px] flex-col gap-5">
                <h2 className="title">A warehouse that <span className="accent">keeps up with the season</span></h2>
                <p className="body-copy">
                  The 2026-27 season as it is played, with the history behind it. Every claim one click from its evidence.
                </p>
              </div>
              <dl className="stats">
                {COUNTS.map((c) => (
                  <div key={c.label} className="stats-cell">
                    <dd className="num">{c.n}</dd>
                    <dt>{c.label}</dt>
                  </div>
                ))}
              </dl>
              <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
                <figure className="evidence">
                  <UiClip className="max-md:h-auto" src="/clips/warehouse.mp4" poster="/clips/warehouse-still.webp" w={1440} h={921} label="Real product footage: the scoring-leaders answer streaming in with the artifact table of top scorers, exact figures, and sources" />
                </figure>
                <div className="flex flex-col gap-4 lg:pt-8">
                  <h3 className="coverage-title">Coverage, by dataset</h3>
                  <dl className="coverage">
                    {COVERAGE.map((c) => (
                      <div key={c.name} className="coverage-row">
                        <dt>{c.name}</dt>
                        <dd className="num">{c.label}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </section>

        </div>

        <section className="cta">
          <div className="wrap flex flex-col items-center gap-9 py-24 text-center md:py-32">
            <h2 className="display max-w-[18ch]">Clone Dime. Ask your own question.</h2>
            <div className="clone-chip" aria-label="git clone https://github.com/mythiipanda/dime.git">
              <span className="clone-dollar" aria-hidden="true">$</span> git clone https://github.com/mythiipanda/dime.git
            </div>
            <div className="btn-row">
              <a href={REPO} className="btn btn-primary">
                <GithubMark size={16} />
                mythiipanda/dime
              </a>
              <a href={README} className="btn btn-ghost">Read the quickstart</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8 text-[13px] text-ink-2">
          <span className="flex items-center gap-0 text-[18px] font-semibold leading-none tracking-[-0.02em] text-ink">
            <DimeMark size={15} />
            ime
          </span>
          <nav className="flex items-center gap-6" aria-label="Project">
            <a href={REPO} className="transition-colors hover:text-ink">GitHub</a>
            <a href={README} className="transition-colors hover:text-ink">Quickstart</a>
            <a href={`${REPO}/blob/main/LICENSE`} className="transition-colors hover:text-ink">MIT license</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
