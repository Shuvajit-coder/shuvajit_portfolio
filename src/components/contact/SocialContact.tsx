"use client"
// import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
// import { Mail, ArrowUpRight } from "lucide-react";
// import ResponsiveSocial from "./ResponsiveSocial";

// const socials = [
//   {
//     title: "GitHub",
//     value: "@yourusername",
//     link: "https://github.com/yourusername",
//     icon: FaGithub,
//   },
//   {
//     title: "LinkedIn",
//     value: "/in/yourprofile",
//     link: "https://linkedin.com/in/yourprofile",
//     icon: FaLinkedin,
//   },
//   {
//     title: "Twitter",
//     value: "@yourhandle",
//     link: "https://twitter.com/yourhandle",
//     icon: FaTwitter,
//   },
//   {
//     title: "Email",
//     value: "hello@yourmail.com",
//     link: "mailto:hello@yourmail.com",
//     icon: Mail,
//   },
// ];

// export default function SocialContact() {
//   return (
//     <>
//         <section className="hidden md:block relative  overflow-hidden">
//       {/* Background Glow */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_60%)]" />

//       <div className="hidden md:block max-w-7xl mx-auto px-6 relative z-10">
//         {/* Heading */}

//         <div className="text-center max-w-4xl mx-auto">
//           <span className="text-xs tracking-[0.4em] uppercase text-white/70">
//             Get In Touch
//           </span>

//           <h2 className="mt-6 text-5xl md:text-7xl font-bold text-white leading-tight">
//             Let's build something
//             <br />
//             meaningful.
//           </h2>

//           <p className="mt-8 text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
//             Currently exploring full-time software engineering
//             opportunities. Let's talk about how I can contribute
//             to your team.
//           </p>
//         </div>

//         {/* Social Cards */}

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
//           {socials.map((item) => {
//             const Icon = item.icon;

//             return (
//               <a
//                 key={item.title}
//                 href={item.link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="
//                   group
//                   relative
//                   overflow-hidden
//                   rounded-3xl
//                   border border-white/10
//                   bg-white/[0.03]
//                   backdrop-blur-xl
//                   p-8
//                   transition-all
//                   duration-500
//                   hover:border-cyan-400/30
//                   hover:-translate-y-2
//                 "
//               >
//                 <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-cyan-500/10 to-transparent" />

//                 <div className="relative z-10 flex flex-col items-center text-center">
//                   <div
//                     className="
//                       h-16 w-16
//                       rounded-2xl
//                       bg-white/5
//                       flex items-center justify-center
//                       mb-6
//                     "
//                   >
//                     <Icon size={28} className="text-white" />
//                   </div>

//                   <h3 className="text-xl font-semibold text-white">
//                     {item.title}
//                   </h3>

//                   <p className="mt-2 text-zinc-400">
//                     {item.value}
//                   </p>

//                   <ArrowUpRight
//                     size={18}
//                     className="
//                       mt-4
//                       text-white/70
//                       group-hover:translate-x-1
//                       group-hover:-translate-y-1
//                       transition
//                     "
//                   />
//                 </div>
//               </a>
//             );
//           })}
//         </div>

//         {/* Divider */}

//         <div className="flex flex-col items-center mt-24">
//           <span className="text-white/60 tracking-[0.5em] text-sm">
//             OR
//           </span>

//           <span className="mt-3 text-white tracking-[0.35em] uppercase text-sm">
//             Send A Message Directly
//           </span>
//         </div>
//       </div>

      
//     </section>   

//     <ResponsiveSocial/> 
//     </>
   
//   );
// }
 
       


import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";
import {
  Mail,
  ArrowUpRight,
} from "lucide-react";

const socials = [
  {
    title: "GitHub",
    value: "Shuvajit-coder",
    href: "https://github.com/Shuvajit-coder",
    icon: FaGithub,
  },
  {
    title: "LinkedIn",
    value: "Shuvajit Bera",
    href: "https://www.linkedin.com/in/shuvajit-bera-14751a303/",
    icon: FaLinkedin,
  },
  
  {
    title: "Email",
    value: "shuva7086@gmail.com",
    href: "mailto:shuva7086@gmail.com",
    icon: Mail,
  },
  {
    title: "Twitter",
    value: "shuvajit_bera",
    href: "",
    icon: FaTwitter,
  },


];

export default function SocialContact() {
  return (
    <section className="relative overflow-hidden py-8 md:py-20" id="contact">
      {/* Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.08),transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-6">
        {/* ================= DESKTOP ================= */}

        <div className="hidden md:block">
          <div className="text-center max-w-4xl mx-auto">
            <span className="text-xs tracking-[0.4em] uppercase text-cyan-400">
              Get In Touch
            </span>

            <h2 className="mt-6 text-5xl lg:text-7xl font-bold text-white leading-tight">
              Let's build something
              <br />
              meaningful.
            </h2>

            <p className="mt-8 text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Currently exploring full-time software engineering
              opportunities. Let's talk about how I can contribute
              to your team.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
            {socials.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group
                    relative
                    overflow-hidden
                    rounded-3xl
                    border border-white/10
                    bg-white/[0.03]
                    backdrop-blur-xl
                    p-8
                    transition-all
                    duration-500
                    hover:-translate-y-2
                    hover:border-cyan-400/30
                  "
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-cyan-500/10 to-transparent" />

                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="h-16 w-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                      <Icon
                        size={28}
                        className="text-white"
                      />
                    </div>

                    <h3 className="text-xl font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-zinc-400">
                      {item.value}
                    </p>

                    <ArrowUpRight
                      size={18}
                      className="
                        mt-4
                        text-white/70
                        transition
                        group-hover:translate-x-1
                        group-hover:-translate-y-1
                      "
                    />
                  </div>
                </a>
              );
            })}
          </div>

          <div className="flex flex-col items-center mt-24">
            <span className="text-white/60 tracking-[0.5em] text-sm">
              OR
            </span>

            <span className="mt-3 text-white tracking-[0.35em] uppercase text-sm">
              Send A Message Directly
            </span>
          </div>
        </div>

        {/* ================= MOBILE ================= */}

        <div className="md:hidden">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.4em] text-cyan-400 mb-4">
              Get In Touch
            </p>

            <h2 className="text-4xl font-bold text-white leading-tight">
              Let's Build
              <br />
              Something Great
            </h2>

            <p className="text-zinc-400 mt-5 text-sm leading-relaxed">
              Looking for a developer for your next project?
              Let's connect and discuss your ideas.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-10">
            {socials.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    bg-white/[0.04]
                    backdrop-blur-xl
                    border border-white/10
                    rounded-2xl
                    p-4
                    flex flex-col
                    items-center
                    justify-center
                    text-center
                    active:scale-95
                    transition-all
                  "
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  <h3 className="text-white font-semibold text-sm">
                    {item.title}
                  </h3>

                  <p className="text-[10px] text-zinc-400 mt-1 truncate w-full">
                    {item.value}
                  </p>
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-3 my-10">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs tracking-[0.3em] text-zinc-500">
              OR
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({
                  behavior: "smooth",
                })
            }
            className="
              w-full
              py-4
              rounded-2xl
              bg-white
              text-black
              font-semibold
              text-sm
              active:scale-95
              transition-all
            "
          >
            Send A Message
          </button>
        </div>
      </div>
    </section>
  );
}