"use client";

import { FaLocationArrow } from "react-icons/fa6";

import { projects } from "@/data";
import { PinContainer } from "./ui/Pin";

const RecentProjects = () => {
  return (
    <div className="py-20">
      <h1 className="heading">
        A small selection of{" "}
        <span className="text-purple">recent projects</span>
      </h1>
      <div className="flex flex-wrap items-center justify-center p-4 gap-16 mt-10">
        {projects.map((item) => (
          <div
            className="h-[34rem] flex items-center justify-center sm:w-96 w-[80vw]"
            key={item.id}
          >
            <PinContainer
              title="View repository"
              href={item.link}
            >
              <article className="flex h-[28rem] sm:w-96 w-[80vw] flex-col rounded-3xl bg-[#080b25] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-purple">
                  {item.scope}
                </p>
                <h2 className="mt-4 text-2xl font-bold text-white">
                  {item.title}
                </h2>
                <p className="mt-4 text-sm leading-6 text-white-100">
                  {item.des}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    Verified evidence
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white-100">
                    {item.evidence}
                  </p>
                </div>

                <div className="mt-auto flex items-center gap-5 pt-5 text-sm">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center text-purple hover:underline"
                  >
                    Repository
                    <FaLocationArrow className="ms-2" />
                  </a>
                  <a
                    href={item.reviewLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white-200 hover:text-white hover:underline"
                  >
                    Hardening review
                  </a>
                </div>
              </article>
            </PinContainer>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentProjects;
