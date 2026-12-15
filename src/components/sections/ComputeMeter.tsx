/**
 * Home page figure (site v2): what an organisation pays at each stage of the data journey.
 * Six columns, bottom-aligned. From the bottom up: caption, a black numbered stage label (an arrow
 * pointing to the next stage), a grey "Source system" block, one block per charge so far (the charge
 * added at that stage in brand red on top, earlier charges in a pale red tint), then "N× paid".
 * Built in HTML/CSS; scrolls sideways on small screens; the visual is hidden from screen readers and
 * described in text instead.
 */

const STAGES: { name: string; charge?: string; paid?: string; caption: string }[] = [
  { name: "Systems of record", caption: "Data is created once, in the source system." },
  { name: "Ingest", charge: "Ingest · Spark", paid: "1×", caption: "Paid to store it in the lakehouse." },
  { name: "Lakehouse", charge: "Transform · Spark", paid: "2×", caption: "Paid again to clean, conform and aggregate it." },
  { name: "Resolve and connect", charge: "Resolve · Spark", paid: "3×", caption: "Paid again to resolve the same records." },
  { name: "Score and serve", charge: "Serve · Memory 24/7", paid: "4×", caption: "Paid again to score it, then to hold it in memory." },
  { name: "AI agents", charge: "Agents · Tokens", paid: "5×", caption: "Paid again every time an agent asks a question." },
];

const block = "flex h-9 items-center justify-center rounded-lg px-2 text-center text-[0.8rem] font-semibold leading-tight";

export function ComputeMeter() {
  return (
    <figure>
      <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        <div className="grid min-w-[56rem] grid-cols-6 items-end gap-3">
          {STAGES.map((stage, i) => {
            const charges = STAGES.slice(1, i + 1).map((s) => s.charge as string).reverse();
            return (
              <div key={stage.name} className="flex h-full flex-col justify-end">
                {stage.paid && (
                  <p className="mb-2 text-right font-display text-2xl font-light tracking-tight text-q-gray-600">
                    <span className="font-medium text-q-brand-ember">{stage.paid}</span> paid
                  </p>
                )}
                <div className="flex flex-col gap-1.5">
                  {charges.map((charge, j) => (
                    <div key={charge} className={`${block} ${j === 0 ? "bg-q-brand text-white" : "bg-q-brand/[0.08] text-q-brand-deep"}`}>
                      {charge}
                    </div>
                  ))}
                  <div className={`${block} bg-q-gray-200 text-q-gray-600`}>Source system</div>
                </div>
                <div
                  className="mt-2 flex h-14 items-center gap-2 bg-q-ink pl-3 pr-6 text-[0.85rem] font-semibold leading-tight text-white"
                  style={{ clipPath: i < STAGES.length - 1 ? "polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%)" : undefined }}
                >
                  <span className="text-q-brand-ember">{String(i + 1).padStart(2, "0")}</span>
                  <span>{stage.name}</span>
                </div>
                <p className="mt-3 min-h-[3rem] text-sm leading-snug text-q-gray-600">{stage.caption}</p>
              </div>
            );
          })}
        </div>
      </div>
      <figcaption className="rule-top mt-10 pt-8 font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.02em] text-q-ink">
        Organisations pay again and again <span className="text-q-brand-deep">when trying to create AI ready data.</span>
      </figcaption>
    </figure>
  );
}
