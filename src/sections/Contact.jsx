import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { socials } from "../constants/index.js";
import Marquee from "../components/Marquee";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const text = `Choose your First Step.
AVERAGE isn't your thing. Your Idea, We Make it Happen.
You don't have to be written again.`;

  const items = [
    "Challenge Everything",
    "Beyond Aesthetics",
    "Performance Mindset",
    "Never Satisfied",
    "Always Possible",
  ];

  useGSAP(() => {
    gsap.from(".social-link", {
      y: 100,
      opacity: 0,
      delay: 0.2,
      duration: 1,
      stagger: 0.3,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: ".social-link",
        start: "top 80%",
      },
    });
  }, []);

  return (
    <section id="contact" className="flex flex-col justify-between min-h-screen bg-black overflow-hidden">
      <div>
        <AnimatedHeaderSection
          subTitile={"It's Not a Finish Line"}
          title={"Contact"}
          text={text}
          textColor={"text-white"}
          withScrollTrigger={true}
        />

        <div className="flex px-10 font-light text-white uppercase lg:text-[32px] text-[26px] leading-none mb-10">
          <div className="flex flex-col w-full gap-10">
            <div className="social-link">
              <h2>E-mail</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <p className="lowercase text-xl tracking-wider md:text-2xl lg:text-3xl">
                raibijay1176@gmail.com
              </p>
            </div>

            <div className="social-link">
              <h2>Phone</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <p className="lowercase text-xl tracking-wider md:text-2xl lg:text-3xl">
                0422441176
              </p>
            </div>

            <div className="social-link">
              <h2>Social Media</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <div className="flex flex-col gap-2">
                {socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm leading-loose tracking-wide uppercase md:text-sm hover:text-white/70 transition-colors duration-200"
                  >
                    {"{"}
                    {social.name}
                    {"}"}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Marquee
        items={items}
        className="text-white bg-transparent"
      />
    </section>
  );
};

export default Contact;