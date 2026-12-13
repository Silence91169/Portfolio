import { FaLocationArrow } from "react-icons/fa6";

import { socialMedia } from "@/data";
import MagicButton from "./MagicButton";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="w-full pt-20 pb-10" id="contact">
      {/* background grid */}
      <div className="w-full absolute left-0 -bottom-72 min-h-96">
        <Image
          src="/footer-grid.svg"
          alt="grid"
          fill
          className="w-full h-full opacity-50 "
        />
      </div>

      <div className="flex flex-col items-center">
        <h1 className="heading lg:max-w-[45vw]">
          Let&apos;s build something <span className="text-purple">rigorous</span>
          and useful.
        </h1>
        <p className="text-white-200 md:mt-10 my-5 text-center">
          I&apos;m preparing for 2027 Quant, ML, and software engineering internships.
        </p>
          <a
            href="mailto:shitanshu.singh2024@nst.rishihood.edu.in"
            target="_blank"
            rel="noreferrer"
          >
          <MagicButton
            title="Let's get in touch"
            icon={<FaLocationArrow />}
            position="right"
          />
        </a>
      </div>
      <div className="flex mt-16 md:flex-row flex-col justify-between items-center">
        <div className="flex items-center md:gap-3 gap-6">
          {socialMedia.map((info) => (
            <a
              key={info.id}
              href={info.link}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-10 cursor-pointer flex justify-center items-center px-4 py-2
                 backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 
                 bg-black-200 rounded-lg border border-black-300 
                 transition-transform transform hover:scale-110 
                 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/30"
            >
              <span className="text-sm text-white-100">{info.name}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
