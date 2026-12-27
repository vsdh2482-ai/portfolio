
import {
  ArrowRight,
  Download,
  Code2,
  BriefcaseBusiness,
  Laptop,
  Star,
  MonitorSmartphone,
} from "lucide-react";

import {
  FaReact,
  FaJs,
  FaFigma,
} from "react-icons/fa";

import { SiTailwindcss } from "react-icons/si";

import Profile from "../assets/profile.png";

const Hero = () => {

  const stats = [
    {
      icon: BriefcaseBusiness,
      number: "10+",
      label: "Years in Web",
    },
    {
      icon: Laptop,
      number: "4.5+",
      label: "Years Frontend",
    },
    {
      icon: Star,
      number: "5",
      label: "Featured Projects",
    },
    {
      icon: Code2,
      number: "Creative",
      label: "Developer",
    },
  ];

  const technologies = [
    {
      name: "React.js",
      icon: FaReact,
      color: "text-cyan-500",
      size: 28,
    },
    {
      name: "JavaScript",
      icon: FaJs,
      color: "text-yellow-500",
      size: 25,
    },
    {
      name: "Tailwind CSS",
      icon: SiTailwindcss,
      color: "text-cyan-500",
      size: 28,
    },
    {
      name: "Figma",
      icon: FaFigma,
      color: "text-pink-500",
      size: 25,
    },
    {
      name: "Responsive Design",
      icon: MonitorSmartphone,
      color: "text-blue-500",
      size: 26,
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden
      bg-white dark:bg-slate-950
      transition-colors duration-300"
    >

      {/* Background Effects */}
      <div
        className="pointer-events-none absolute
        -top-20 right-0
        w-64 h-64 sm:w-96 sm:h-96
        rounded-full bg-blue-500/10
        blur-[100px] sm:blur-[120px]"
      />

      <div
        className="pointer-events-none absolute
        bottom-10 -left-20
        w-64 h-64 sm:w-80 sm:h-80
        rounded-full bg-indigo-500/10
        blur-[90px]"
      />

      {/* Main Container */}
      <div
        className="relative w-340
        mx-auto px-4 sm:px-6 lg:px-8
        pt-24 sm:pt-28 lg:pt-32
        pb-12 sm:pb-16"
      >

        {/* Hero Grid */}
        <div
          className="grid grid-cols-1
          lg:grid-cols-2
          gap-12 lg:gap-10 xl:gap-16
          items-center"
        >

          {/* RIGHT PORTRAIT - First on Mobile */}
          <div
            className="order-1 lg:order-2
            flex justify-center lg:justify-end
            min-w-0"
          >

            <div
              className="relative w-full
              max-w-[420px]"
            >

              {/* Blue Glow */}
              <div
                className="absolute inset-10
                rounded-full bg-blue-500/60
                blur-[100px]"
              />

              {/* Profile Image */}
              <div
                className="relative w-full
                aspect-[4/5] overflow-hidden
                rounded-3xl lg:rounded-none"
              >
                <img
                  src={Profile}
                  alt="Vinod Kumar Vishwakarma"
                  className="w-full h-full
                  object-cover object-top"
                />
              </div>

              {/* Floating Card */}
              <div
                className="absolute
                -bottom-5 left-2 right-2
                sm:left-4 sm:right-auto
                flex items-center gap-3
                p-3 sm:p-4
                rounded-2xl
                bg-white dark:bg-slate-900
                border border-slate-200
                dark:border-slate-700
                shadow-xl"
              >

                <div
                  className="shrink-0 p-3
                  rounded-xl
                  bg-blue-100 dark:bg-blue-500/20
                  text-blue-600 dark:text-blue-400"
                >
                  <Code2 size={25} />
                </div>

                <div className="min-w-0">

                  <h4
                    className="font-bold
                    text-sm sm:text-base
                    text-slate-900 dark:text-white"
                  >
                    Creative Developer
                  </h4>

                  <p
                    className="text-xs sm:text-sm
                    text-slate-500 dark:text-slate-400"
                  >
                    Design + Development
                  </p>

                </div>

              </div>

            </div>

          </div>


          {/* LEFT CONTENT */}
          <div
            className="order-2 lg:order-1
            min-w-0"
          >

            {/* Greeting */}
            <div
              className="inline-flex items-center
              gap-2 px-4 py-2 mb-5 sm:mb-6
              rounded-full
              border border-blue-500/30
              bg-blue-500/10
              text-blue-600 dark:text-blue-400"
            >

              <span className="text-xl">👋</span>

              <span className="text-sm font-semibold">
                Hello, I'm
              </span>

            </div>


            {/* Name */}
            <h1
              className="text-4xl sm:text-5xl
              lg:text-5xl xl:text-6xl
              font-bold leading-tight
              tracking-tight
              text-slate-900 dark:text-white"
            >

              Vinod Kumar

              <span
                className="block text-transparent
                bg-clip-text
                bg-linear-to-r
                from-blue-500 to-cyan-400"
              >
                Vishwakarma
              </span>

            </h1>


            {/* Designation */}
            <h2
              className="mt-4 sm:mt-5
              text-lg sm:text-xl xl:text-2xl
              font-semibold leading-relaxed
              text-slate-700 dark:text-slate-200"
            >

              Frontend Developer

              <span className="text-blue-500"> & </span>

              <span
                className="text-blue-600
                dark:text-blue-400"
              >
                UI/UX Designer
              </span>

            </h2>


            {/* Tagline */}
            <h3
              className="mt-6 sm:mt-7
              pl-4 sm:pl-5
              border-l-[6px] border-blue-800
              text-xl sm:text-2xl
              font-semibold leading-snug
              text-slate-900 dark:text-white"
            >

              Building Digital Experiences

              <span
                className="block mt-1
                text-blue-600 dark:text-blue-400"
              >
                That Make an Impact.
              </span>

            </h3>


            {/* Description */}
            <p
              className="mt-5 max-w-xl
              text-sm sm:text-base lg:text-lg
              leading-relaxed
              text-slate-600 dark:text-slate-400"
            >
              9+ years in web design and digital
              experiences, including 4.5+ years
              focused on frontend development.
            </p>


            {/* CTA Buttons */}
            <div
              className="flex flex-col
              sm:flex-row flex-wrap
              gap-3 sm:gap-4 mt-7 sm:mt-8"
            >

              <a
                href="#projects"
                className="inline-flex justify-center
                items-center gap-2 sm:gap-3
                px-5 sm:px-6 py-3.5
                rounded-full
                bg-blue-600 hover:bg-blue-700
                text-white text-sm sm:text-base
                font-semibold
                shadow-lg shadow-blue-500/20
                hover:-translate-y-1
                transition-all duration-300"
              >

                <Code2 size={20} />

                View My Projects

                <ArrowRight size={19} />

              </a>


              <a
                href="/Vinod-Kumar-Resume.pdf"
                download
                className="inline-flex justify-center
                items-center gap-2 sm:gap-3
                px-5 sm:px-6 py-3.5
                rounded-full
                border border-slate-300
                dark:border-slate-700
                text-slate-800 dark:text-white
                text-sm sm:text-base
                font-semibold
                hover:border-blue-500
                hover:text-blue-600
                dark:hover:text-blue-400
                transition-all duration-300"
              >

                <Download size={20} />

                Download Resume

              </a>

            </div>


            {/* Technology Badges */}
            <div
              className="mt-8 sm:mt-9
              flex flex-wrap items-center
              gap-x-5 sm:gap-x-6
              gap-y-4"
            >

              {technologies.map((tech) => {

                const Icon = tech.icon;

                return (
                  <div
                    key={tech.name}
                    className="flex items-center gap-2"
                  >

                    <Icon
                      size={tech.size}
                      className={tech.color}
                    />

                    <span
                      className="text-xs sm:text-sm
                      font-medium whitespace-nowrap
                      text-slate-700 dark:text-slate-300"
                    >
                      {tech.name}
                    </span>

                  </div>
                );

              })}

            </div>

          </div>

        </div>


        {/* EXPERIENCE STATISTICS */}
        <div
          className="grid grid-cols-2
          lg:grid-cols-4
          gap-3 sm:gap-5
          mt-14 sm:mt-16 lg:mt-10"
        >

          {stats.map((stat) => {

            const Icon = stat.icon;

            return (

              <div
                key={stat.label}
                className="flex flex-col
                sm:flex-row items-center
                justify-center gap-2 sm:gap-4
                p-3 sm:p-5 lg:p-6
                rounded-2xl
                border border-slate-200
                dark:border-slate-800
                bg-slate-50 dark:bg-slate-900/70
                hover:border-blue-500/50
                hover:-translate-y-1
                transition-all duration-300"
              >

                <Icon
                  size={28}
                  className="shrink-0
                  text-blue-500 sm:w-9 sm:h-9"
                />

                <div className="text-center sm:text-left">

                  <h3
                    className="text-lg sm:text-xl
                    font-extrabold
                    text-slate-700 dark:text-slate-200"
                  >
                    {stat.number}
                  </h3>

                  <p
                    className="text-xs sm:text-sm
                    text-slate-600 dark:text-slate-400"
                  >
                    {stat.label}
                  </p>

                </div>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
};

export default Hero;
