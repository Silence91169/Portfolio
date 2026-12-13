import { gridItems } from "@/data";

const Grid = () => {
  return (
    <section id="about" className="w-full py-20">
      <h2 className="heading">
        Engineering with <span className="text-purple">evidence</span>
      </h2>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {gridItems.map((item) => (
          <article
            key={item.id}
            className="min-h-48 rounded-3xl border border-white/10 bg-gradient-to-br from-[#080b25] to-[#0c0e23] p-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-purple">
              {String(item.id).padStart(2, "0")}
            </p>
            <h3 className="mt-4 text-xl font-bold leading-8 text-white">
              {item.title}
            </h3>
            {item.description && (
              <p className="mt-3 text-sm leading-6 text-white-100">
                {item.description}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

export default Grid;
