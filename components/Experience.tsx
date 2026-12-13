import { workExperience } from "@/data";

const Experience = () => {
  return (
    <section className="py-20 w-full">
      <h2 className="heading">
        Engineering <span className="text-purple">evidence</span>
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {workExperience.map((card) => (
          <article
            key={card.id}
            className="rounded-3xl border border-white/10 bg-[#080b25] p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-purple">
              Proof {card.id}
            </p>
            <h3 className="mt-4 text-xl font-bold text-white md:text-2xl">
              {card.title}
            </h3>
            <p className="mt-3 leading-7 text-white-100">
              {card.desc}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
