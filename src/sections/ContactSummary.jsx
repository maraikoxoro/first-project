"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Marquee from "../components/Marquee";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ContactSummary = () => {
  const containerRef = useRef(null);

  const items = ["Innovation", "Precision", "Trust", "Collaboration", "Excellence"];

  const items2 = [
    "contact us",
    "Let's Talk",
    "contact us",
    "Let's Talk",
    "contact us",
    "Let's Talk",
  ];

  useGSAP(
    () => {
      const trigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: "center center",
        end: "+=800",
        pin: true,
        pinSpacing: true,
        scrub: 0.5,
        markers: false,
      });

      return () => trigger.kill();
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="flex flex-col items-center justify-between min-h-screen gap-12 mt-16"
    >
      <Marquee items={items} />

      <div className="overflow-hidden font-light text-center contact-text-responsive">
        <p>
          “ Let’s build a <br />
          <span className="font-normal">memorable</span> &{" "}
          <span className="italic">inspiring</span> <br />
          web application <span className="text-gold">together</span> “
        </p>
      </div>

      <Marquee
        items={items2}
        reverse
        className="text-black bg-transparent border-y-2"
        iconClassName="stroke-gold stroke-2 text-primary"
        icon="material-symbols-light:square"
      />
    </section>
  );
};

export default ContactSummary;