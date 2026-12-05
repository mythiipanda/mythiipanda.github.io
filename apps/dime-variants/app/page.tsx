import { DimeMark, GithubMark } from "@/components/mark";
import UiClip from "@/components/stage/UiClip";
import { COUNTS, README, REPO } from "@/lib/site";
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
            <a href={REPO} className="flex h-11 items-center gap-2 text-ink transition-colors hover:text-accent">
              <GithubMark size={16} />
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap pb-14 pt-16 md:pb-20 md:pt-24">
          <div className="mx-auto flex max-w-[760px] flex-col items-center gap-6 text-center">
            <h1 className="display enter max-w-[16ch]">Ask the basketball question. Judge the evidence.</h1>
            <div className="enter flex flex-col items-center gap-6" style={{ "--i": 1 } as React.CSSProperties}>
              <p className="lede mx-auto max-w-[58ch]">
                Dime is an open-source NBA analyst that runs on your machine. It writes the SQL, executes it against a local warehouse with the in-progress 2026-27 season, and cites every figure it uses.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
                <a href={REPO} className="btn btn-primary">
                  <GithubMark size={16} />
                  Get Dime on GitHub
                </a>
                <a href={README} className="btn btn-ghost">Quickstart</a>
              </div>
            </div>
          </div>
          <div className="enter hero-still mt-10 md:mt-14" style={{ "--i": 2 } as React.CSSProperties}>
            <UiClip eager className="max-md:h-auto" src="/clips/hero.mp4" poster="/clips/hero-still.webp" w={1600} h={1024} label="Real product footage: the trade legality answer streaming in, with the illegal verdict panel showing the first-apron hard cap" />
            <p className="caption">The Dončić-for-Antetokounmpo verdict, streaming in real time. Real footage from one continuous 34-minute session.</p>
          </div>
        </section>

        <section id="work" className="wrap flex scroll-mt-8 flex-col gap-20 pb-20 pt-6 md:gap-28 md:pb-28">
          <div className="feat grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
            <div className="flex flex-col gap-5">
              <h2 className="title">A trade verdict with the exact arithmetic</h2>
              <p className="body-copy">
                Luka Dončić for Giannis Antetokounmpo, straight up: illegal. Post-trade payroll of $209,989,325 against a first apron of $209,015,000. Over by exactly $974,325 through the expanded traded player exception and its hard-cap chain.
              </p>
              <p className="body-copy">
                Every verdict states the salary-matching rule that decides it, the figures behind the rule, and the source rows. You check the math; the machine shows it.
              </p>
            </div>
            <UiClip className="max-md:h-auto" src="/clips/trade.mp4" poster="/clips/trade-still.webp" w={1440} h={921} label="Real product footage: the illegal verdict panel with salary resolution for Dončić and Antetokounmpo, apron position, and the hard-cap explanation" />
          </div>

          <div className="feat grid items-center gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-14">
            <UiClip className="max-md:order-last max-md:h-auto" src="/clips/notebook.mp4" poster="/clips/notebook-still.webp" w={1440} h={921} label="Real product footage: the compiled notebook open in the editor, SQL cells and markdown, results table re-rendered after a live rerun" />
            <div className="flex flex-col gap-5">
              <h2 className="title">The analysis is a notebook you can rerun</h2>
              <p className="body-copy">
                Dime compiles its analysis into a notebook of SQL cells and markdown. Open the editor, change the query, rerun the cell: the results table re-renders in 7 milliseconds.
              </p>
              <p className="body-copy">
                Notebooks persist as objects. A reload lands on the completed answer, not on a chat scrollback.
              </p>
            </div>
          </div>

          <div className="feat flex flex-col gap-8 md:gap-10">
            <div className="flex max-w-[640px] flex-col gap-5">
              <h2 className="title">Charts minted inline from warehouse evidence</h2>
              <p className="body-copy">
                Shot charts, scatters with quadrant and reference lines, trend lines, percentile ladders. Each artifact is minted from the same rows the answer cites, and each carries its sources, its provenance, and a data-table view of the numbers behind it.
              </p>
            </div>
            <div className="gfx-grid">
              <UiClip className="max-md:h-auto" poster="/clips/gfx-scatter-poster.webp" w={1440} h={848} label="Real product screenshot: a usage-versus-efficiency scatter with quadrant lines, league-average reference, and the evidence table with provenance" />
              <UiClip className="max-md:h-auto" poster="/clips/gfx-shotchart-poster.webp" w={1440} h={848} label="Real product screenshot: a shot chart with zone detail table, attempts and makes by zone, and league-average deltas" />
              <UiClip className="max-md:h-auto" poster="/clips/gfx-trend-poster.webp" w={1440} h={848} label="Real product screenshot: a scoring trend line with the game log behind it and a summary artifact of season figures" />
            </div>
          </div>

          <div className="feat grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
            <div className="flex flex-col gap-5">
              <h2 className="title">A warehouse with the season still in progress</h2>
              <p className="body-copy">
                The 2026-27 season as it is played, plus historical depth behind it. Figures come back exact, with the source rows attached, so a claim is never further than one click from its evidence.
              </p>
              <dl className="counts">
                {COUNTS.map((c) => (
                  <div key={c.label} className="counts-row">
                    <dt>{c.label}</dt>
                    <dd className="num">{c.n}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <UiClip className="max-md:h-auto" src="/clips/warehouse.mp4" poster="/clips/warehouse-still.webp" w={1440} h={921} label="Real product footage: the scoring-leaders answer streaming in with the artifact table of top scorers, exact figures, and sources" />
          </div>

          <div className="feat grid items-center gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-14">
            <UiClip className="max-md:order-last max-md:h-auto" src="/clips/carryover.mp4" poster="/clips/carryover-still.webp" w={1440} h={921} label="Real product footage: the follow-up question 'And how many of those players are in each conference?' resolving against the previous answer and returning a sourced breakdown" />
            <div className="flex flex-col gap-5">
              <h2 className="title">Follow-ups resolve against the rows above</h2>
              <p className="body-copy">
                “And how many of those players are in each conference?” No restating the question. The pronoun resolves against the evidence rows of the previous turn, and the answer comes back grounded in the same sources.
              </p>
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="wrap flex flex-col items-center gap-7 py-16 text-center md:py-24">
            <h2 className="display max-w-[18ch]">Clone it. Ask your own question.</h2>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
              <a href={REPO} className="btn btn-primary">
                <GithubMark size={16} />
                mythiipanda/dime
              </a>
              <a href={README} className="btn btn-ghost">Quickstart</a>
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
