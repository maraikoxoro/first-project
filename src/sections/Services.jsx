import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const containerRef = useRef(null);
  const text = `Our Services includes`

  const servicesData = [
    {
      title: "Logo Design",
      image: "../images/Logo design.jpg",
      items: [
        "Concept Development",
        "Sketches & Symbol Exploration",
        "Color Palette Creation",
        "Logo Finalization",
        "Brand Mark Guidelines",
      ],
    },
    {
      title: "Branding",
      image: "../images/Branding.jpg",
      items: [
        "Brand Strategy",
        "Insights",
        "Logo & Mark Creation",
        "Typograhy & Colors",
        "Responsiveness to all Devices",
      ],
    },
    {
      title: "Web Development",
      image: "../images/Web development.jpg",
      items: [
        "UX research & Wireframing",
        "User Journey Mapping",
        "UI Design & Prototyping",
        "Layouts & Visuals",
        "Responsiveness",
      ],
    },
  ];

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const panels = gsap.utils.toArray(".service-panel");
      
      panels.forEach((panel, i) => {
  const isLast = i === panels.length - 1;

  ScrollTrigger.create({
    trigger: panel,
    start: "top top",
    pin: true,
    pinSpacing: isLast, // false for stacking panels, true (normal spacer) for the last one
    scrub: true,
  });

  if (!isLast) {
    gsap.to(panel, {
      opacity: 1, // was `opacity: 100` — invalid, should be 0–1
      scrollTrigger: {
        trigger: panels[i + 1],
        start: "top bottom",
        end: "top top",
        scrub: true,
      },
    });
  }
});
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-[#e5e5e0] z-200" id="services">
      <AnimatedHeaderSection
        subTitle={"Work with us"}
        title={"Services"}
        text={text}
        textColor={"text-black"}
        withScrollTrigger={true}
      />
      <div className="w-full h-[0.05rem] bg-black"></div>
      {servicesData.map((service, sIndex) => (
        <section
          key={sIndex}
          className="service-panel min-h-screen w-full flex flex-col justify-center px-10 bg-[#e5e5e0] border-b border-black/10"
        >
          <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-start gap-20 ">
            {/* Image Column */}
            <div className="w-full md:w-1/3 overflow-hidden rounded-xl shadow-2xl">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>
            

            {/* Title Column */}
            <div className="w-full md:w-1/3 text-center md:text-left place-items-center py-50">
              <h2 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter text-black leading-none item">
                {service.title.split(' ').map((word, i) => (
                  <span key={i} className="block">{word}</span>
                ))}
              </h2>
            </div>

            {/* List Column */}
            <div className="w-full md:w-1/3">
              <ul className="space-y-6">
                {service.items.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-5 border-b border-black/10 pb-4 group cursor-default"
                  >
                    <span className="text-black/30 text-2xl font-mono pt-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-xl lg:text-2xl font-medium text-black group-hover:translate-x-2 transition-transform duration-300">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default Services;
