/**
 * Where each stream comes from (Dec 2026). Unis's own model only, from
 * ../math.ts and the help center's "Earnings and payouts".
 */

const SOURCES = [
  {
    title: "Unis Plus",
    color: "var(--unis-tint)",
    body: "When a supporter pays $4.99 for Unis Plus, $2.50 goes to you whatever they play. Half of what’s left after card fees is shared among the artists they played.",
  },
  {
    title: "Supporters",
    color: "var(--unis-gold)",
    body: "Each person who picks you as their artist sends you 15% of their slice of the monthly pot, from all their listening.",
  },
  {
    title: "Song sales",
    color: "var(--unis-live)",
    body: "You keep the price minus Unis’s fee: 10%, or the card fee plus 1¢ if that’s higher. Songs start at $0.94.",
  },
  {
    title: "Invites",
    color: "var(--unis-text-2)",
    body: "Bring people in with your code and get 10% of their slice, plus 5% and 2% from the people they bring.",
  },
];

export function PaySources() {
  return (
    <section aria-labelledby="pay-sources" className="mt-16 sm:mt-20">
      <h2 id="pay-sources" className="u-h2">Where each one comes from</h2>
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {SOURCES.map((s) => (
          <div key={s.title} className="u-card u-card--well p-6">
            <p className="m-0 flex items-center gap-2.5 text-[20px] font-extrabold">
              <span className="h-3 w-3 rounded-[3px]" style={{ background: s.color }} aria-hidden />
              {s.title}
            </p>
            <p className="m-0 mt-2.5 text-[16px] leading-[1.55]" style={{ color: "var(--unis-text-2)" }}>{s.body}</p>
          </div>
        ))}
      </div>
      <div className="u-card u-card--well mt-4 flex flex-col gap-7 p-7 md:flex-row">
        <div className="min-w-0 flex-1">
          <p className="m-0 text-[18px] font-extrabold">The monthly pot</p>
          <p className="m-0 mt-2 text-[15px] leading-[1.55]" style={{ color: "var(--unis-text-2)" }}>
            Everything Unis earns goes into one pot each month, divided by counted plays. Each listener&rsquo;s slice goes
            15% to the artist they support, 10%, 5% and 2% up their invite chain, and 68% stays with Unis to run it.
          </p>
        </div>
        <div className="min-w-0 flex-1">
          <p className="m-0 text-[18px] font-extrabold">Nothing taken off the top</p>
          <p className="m-0 mt-2 text-[15px] leading-[1.55]" style={{ color: "var(--unis-text-2)" }}>
            Nobody is paid per ad seen. Whatever Unis owes for songwriter royalties comes out of Unis&rsquo;s own share,
            never yours.
          </p>
        </div>
      </div>
    </section>
  );
}
