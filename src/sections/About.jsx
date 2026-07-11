import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedHeaderSection from '../components/AnimatedHeaderSection';

gsap.registerPlugin(ScrollTrigger);

// ✅ Move outside — stable reference, never recreated
const aboutText = [
  {
    number: "01",
    title: "Quirky Creativity Without the Chaos",
    body: "We believe websites and brands should stand out, not blend in. At Oddly Made we infuse every project with playful, unexpected details that feel authentic to your story—without ever sacrificing clarity or function. The result? A digital presence that's memorable and oddly delightful.",
  },
  {
    number: "02",
    title: "Small Studio, Personal Attention",
    body: "As a one-person studio, you're never just another project on a big agency's list. You get direct, thoughtful collaboration from start to finish, quick responses, and decisions made with care. We treat your brand like it's our own—because to us, it kind of is.",
  },
  {
    number: "03",
    title: "Crafted for Humans, Built for Performance",
    body: "We design beautiful, intuitive experiences that people actually enjoy using, then develop them to be fast, accessible, and search-engine friendly. No bloated templates or unnecessary animations—just clean code, smart UX, and a touch of whimsy that makes your site feel alive.",
  },
  {
    number: "04",
    title: "Branding That Feels Uniquely You",
    body: "We don't believe in one-size-fits-all identities. Every logo, color palette, and typographic choice is crafted to capture your personality and values. The goal is a brand that looks and feels oddly perfect for you and only you.",
  },
];

// ✅ Move outside — pure function, no need to recreate every render
const splitIntoWords = (text) =>
  text.split(' ').map((word, i) => (
    <span key={i} className='inline-block overflow-hidden'>
      <span className='word-span inline-block'>{word}&nbsp;</span>
    </span>
  ));

const About = () => {
  const imgRef = useRef(null);
  const sectionRef = useRef(null);
  const numberRefs = useRef([]);
  const titleRefs = useRef([]);
  const bodyRefs = useRef([]);
  const dividerRefs = useRef([]);

  const text = `A Big Creativity Nestled in Quiet Corners Patiently Turning the Strangest, 
  Most Unexpected Ideas Into One-of-a-Kind Handcrafted 
  Pieces Brimming With Personality`;

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── IMAGE SHADER / REVEAL ──────────────────────────────────────
      gsap.fromTo(imgRef.current,
        { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.1, filter: 'brightness(0)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          filter: 'brightness(1)',
          duration: 5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imgRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
            scrub: 1,
          },
        }
      );

      // ── PER-SECTION ANIMATIONS ─────────────────────────────────────
      aboutText.forEach((_, i) => {
        const numEl   = numberRefs.current[i];
        const titleEl = titleRefs.current[i];
        const bodyEl  = bodyRefs.current[i];
        const divEl   = dividerRefs.current[i];

        // Number — slot-machine roll from below
        gsap.fromTo(numEl,
          { y: 80, opacity: 0, rotationX: -90 },
          {
            y: 0,
            opacity: 1,
            rotationX: 0,
            duration: 0.9,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: numEl,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Title — words slide up one by one
        const titleWords = titleEl.querySelectorAll('.word-span');
        gsap.fromTo(titleWords,
          { y: '110%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            stagger: 0.04,
            scrollTrigger: {
              trigger: titleEl,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Body — words fade up in a wave
        const bodyWords = bodyEl.querySelectorAll('.word-span');
        gsap.fromTo(bodyWords,
          { y: '100%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
            stagger: 0.018,
            scrollTrigger: {
              trigger: bodyEl,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Divider — wipe in from left
        gsap.fromTo(divEl,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.8,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: divEl,
              start: 'top 92%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []); // ✅ empty deps is now safe since aboutText is outside

  return (
    <section
      id='about'
      ref={sectionRef}
      className='min-h-screen bg-black'
    >
      <AnimatedHeaderSection
        subTitile={"Branding That Feels Uniquely YOU"}
        title={"About"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />

      <div className='min-w-screen bg-white h-[0.1rem]' />

      <div className='flex flex-col items-center justify-between gap-16 px-10 p-15 font-light tracking-wide lg:flex-row text-white/60 shadow-2xl'>

        {/* ── IMAGE ── */}
        <div className='overflow-hidden rounded-sm shrink'>
          <img
            ref={imgRef}
            src='images/coffee.jpg'
            alt='coffee'
            className='w-full px-10'
            style={{ willChange: 'transform, filter, clip-path' }}
          />
        </div>

        {/* ── SECTIONS ── */}
        <div className='flex flex-col gap-12 max-w-3xl'>
          {aboutText.map(({ number, title, body }, i) => (
            <div key={number} className='flex gap-7'>

              {/* Number */}
              <span
                ref={el => numberRefs.current[i] = el}
                className='text-7xl font-bold text-white/30 leading-none select-none'
                style={{ perspective: '400px', display: 'inline-block' }}
              >
                {number}
              </span>

              <div className='flex flex-col gap-2'>

                {/* Title */}
                <h3
                  ref={el => titleRefs.current[i] = el}
                  className='text-white text-3xl font-normal tracking-wide leading-snug'
                >
                  {splitIntoWords(title)}
                </h3>

                {/* Body */}
                <p
                  ref={el => bodyRefs.current[i] = el}
                  className='text-xl leading-relaxed lg:text-2xl text-white/60 text-pretty'
                >
                  {splitIntoWords(body)}
                </p>

                {/* Divider */}
                <div
                  ref={el => dividerRefs.current[i] = el}
                  className='w-full bg-white/60 h-[0.03rem] mt-2'
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;