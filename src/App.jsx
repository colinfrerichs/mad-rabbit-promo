import { useEffect, useRef } from "react";
import Section from "./components/Section";
import ContactForm from "./components/ContactForm";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import logoDark from "./assets/icon-blk.svg";
import logoLight from "./assets/icon-wht.svg";
import iconDark from "./assets/emblem-blk.svg";

import "./App.css";
import "./index.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function App() {
  const main = useRef(null);
  const darkLogoRef = useRef(null);
  const whiteLogoRef = useRef(null);

  useEffect(() => {
    const img = new Image();
    img.src = logoLight;
  }, []);

  useGSAP(
    () => {
      const scroller = main.current;
      const panels = gsap.utils.toArray(".section");
      const darkLogo = darkLogoRef.current;
      const whiteLogo = whiteLogoRef.current;
      const splash = document.getElementById("splash");
      const splashLogo = document.getElementById("splash-logo");

      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      tl.to(splashLogo, {
        autoAlpha: 1,
        scale: 1,
        duration: 0.8,
      })
        .to(splashLogo, {
          autoAlpha: 0,
          duration: 0.6,
          delay: 0.4,
        })
        .to(splash, {
          autoAlpha: 0,
          duration: 0.8,
          onComplete: () => splash.remove(),
        });

      // 1) Pin each panel (keep your existing behavior)
      panels.forEach((panel) => {
        ScrollTrigger.create({
          trigger: panel,
          scroller,
          start: "top top",
          pinSpacing: true,
          scrub: true,
          anticipatePin: 1,
        });
      });

      gsap.set(darkLogo, { autoAlpha: 1 });
      gsap.set(whiteLogo, { autoAlpha: 0 });

      const darkPanel = panels[1];
      const lightPanel = panels[2];

      if (darkPanel) {
        ScrollTrigger.create({
          trigger: darkPanel,
          scroller,
          start: "top top",
          end: "bottom top",
          onEnter: () => {
            gsap.to(darkLogo, { autoAlpha: 0, duration: 0.25 });
            gsap.to(whiteLogo, { autoAlpha: 1, duration: 0.25 });
          },
          onEnterBack: () => {
            gsap.to(darkLogo, { autoAlpha: 0, duration: 0.25 });
            gsap.to(whiteLogo, { autoAlpha: 1, duration: 0.25 });
          },
          onLeave: () => {
            gsap.to(darkLogo, { autoAlpha: 1, duration: 0.25 });
            gsap.to(whiteLogo, { autoAlpha: 0, duration: 0.25 });
          },
          onLeaveBack: () => {
            gsap.to(darkLogo, { autoAlpha: 1, duration: 0.25 });
            gsap.to(whiteLogo, { autoAlpha: 0, duration: 0.25 });
          },
        });
      }

      if (lightPanel) {
        ScrollTrigger.create({
          trigger: lightPanel,
          scroller,
          start: "top top",
          end: "bottom top",
          onEnter: () => {
            gsap.set(darkLogo, { autoAlpha: 1 });
            gsap.set(whiteLogo, { autoAlpha: 0 });
          },
          onEnterBack: () => {
            gsap.set(darkLogo, { autoAlpha: 1 });
            gsap.set(whiteLogo, { autoAlpha: 0 });
          },
        });
      }
    },
    { scope: main }
  );

  const sections = [
    { header: "Dropping Down the Rabbit Hole...", renderArrow: true },
    {
      header: "New Website Launching Soon.",
      content: "Currently Accepting New Projects.",
    },
    {
      header: "About Us",
      content: `The Mad Rabbit team is driven by a shared love of innovative fabrication & imaginative design. With a dose of madness, we blend custom builds with bold design to create stand-out pieces that are both iconic and provocative. \nFrom brand marketed pop ups to limited-run builds to film set style props and scenic, every piece is built by hand with quality materials and a sharp eye for detail — no gimmicks, just solid work. We pride ourselves on our craft: staying curious, clever, and just a little unhinged.`,
    },
  ];

  return (
    <>
      <div
        id="splash"
        className="fixed inset-0 bg-white flex items-center justify-center z-10000"
      >
        <img
          src={iconDark}
          alt="Mad Rabbit Splash Logo"
          className="h-48 w-auto opacity-0"
          id="splash-logo"
        />
      </div>
      <div className="fixed top-0 left-0 w-full z-9999 flex items-center justify-center p-4 pointer-events-none">
        <div className="relative h-10 w-56">
          <img
            id="logo-dark"
            ref={darkLogoRef}
            src={logoDark}
            className="absolute inset-0 h-30 w-auto mx-auto opacity-100"
            alt="Mad Cat Logo"
          />
          <img
            id="logo-white"
            ref={whiteLogoRef}
            src={logoLight}
            className="absolute inset-0 h-30 w-auto mx-auto opacity-0"
            alt=""
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="h-screen overflow-y-auto" ref={main}>
        {sections.map((section, idx) => (
          <Section
            key={idx}
            className={
              idx % 2
                ? "section bg-zinc-900 text-white"
                : "section bg-white text-zinc-900"
            }
            sectionHeader={section.header}
            sectionContent={section.content}
            renderArrow={section.renderArrow}
          />
        ))}
        <ContactForm />
      </div>
    </>
  );
}

export default App;
