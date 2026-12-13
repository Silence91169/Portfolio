const steps = [
  {
    title: "Understand the system",
    description:
      "Start from the architecture, failure modes, data boundaries, and existing evidence before changing implementation details.",
  },
  {
    title: "Make the smallest durable change",
    description:
      "Fix a real correctness, security, reproducibility, or maintainability problem without hiding limitations or overengineering the solution.",
  },
  {
    title: "Verify and communicate",
    description:
      "Run meaningful tests, audit dependencies, record exact results, and keep claims tied to reproducible commands and artifacts.",
  },
];

const Approach = () => {
  return (
    <section className="w-full py-20">
      <h2 className="heading">
        My <span className="text-purple">approach</span>
      </h2>
      <div className="my-16 grid gap-5 lg:grid-cols-3">
        {steps.map((step, index) => (
          <article
            key={step.title}
            className="rounded-3xl border border-white/10 bg-[#080b25] p-8"
          >
            <p className="text-sm font-semibold text-purple">
              Step {index + 1}
            </p>
            <h3 className="mt-4 text-2xl font-bold text-white">
              {step.title}
            </h3>
            <p className="mt-4 leading-7 text-white-100">
              {step.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Approach;
