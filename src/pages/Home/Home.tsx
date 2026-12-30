import React, { useEffect, useRef, useState } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const GITHUB = "https://github.com/deyvidwms";
import { content, detectLang, saveLang, type Lang } from "./content";

const LINKEDIN = "https://www.linkedin.com/in/deyvidwms/";

type Card = "avatar" | "photo";

const container = "mx-auto w-full max-w-[1220px] px-[21px] md:px-[34px]";
const textLink =
  "font-semibold underline decoration-accent decoration-[3px] underline-offset-[5px] hover:decoration-primary";

const Home: React.FC = () => {
  const [lang, setLang] = useState<Lang>(detectLang);
  const t = content[lang];
  const [front, setFront] = useState<Card>("avatar");
  // Bumped each time the avatar returns to the front: a new URL restarts the SVG's wave.
  const [waveRun, setWaveRun] = useState(0);
  const cards = useRef<Record<Card, HTMLImageElement | null>>({
    avatar: null,
    photo: null,
  });
  const shuffling = useRef(false);

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.pageTitle;
  }, [t]);

  const { contextSafe } = useGSAP(() => {
    // The one orchestrated moment: the hero settles in on load.
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("#portrait", { opacity: 0, y: 34, duration: 0.89 })
        .from(
          "#intro > *",
          { opacity: 0, y: 21, duration: 0.55, stagger: 0.13 },
          "-=0.55",
        );
    });
  });

  // Shuffle: the cards slide apart until they no longer overlap, swap order, then stack again.
  const swapCards = () => {
    if (shuffling.current) return;
    const next: Card = front === "avatar" ? "photo" : "avatar";
    const bringForward = () => {
      setFront(next);
      if (next === "avatar") setWaveRun((n) => n + 1);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      bringForward();
      return;
    }
    shuffling.current = true;
    contextSafe(() =>
      gsap
        .timeline({
          defaults: { duration: 0.34 },
          onComplete: () => {
            shuffling.current = false;
          },
        })
        .to(cards.current[next], {
          xPercent: 55,
          rotate: 7,
          ease: "power2.out",
        })
        .to(
          cards.current[front],
          { xPercent: -55, rotate: -7, ease: "power2.out" },
          "<",
        )
        .call(bringForward)
        .to(cards.current[next], {
          xPercent: 0,
          rotate: 0,
          ease: "power2.inOut",
        })
        .to(
          cards.current[front],
          { xPercent: 0, rotate: 0, ease: "power2.inOut" },
          "<",
        ),
    )();
  };

  return (
    <div id="top" className="overflow-x-clip">
      <header
        className={`${container} flex items-center justify-end gap-[13px] py-[21px] sm:justify-between`}
      >
        <a
          href="#top"
          className="hidden font-display text-[21px] font-bold sm:block"
        >
          deyvid.dev.br
        </a>
        <nav
          aria-label={t.nav.main}
          className="flex flex-wrap items-center justify-end gap-x-[13px] gap-y-[8px] text-[16px] sm:gap-x-[34px] sm:text-[21px]"
        >
          <a href="#experience" className="hover:text-primary">
            {t.nav.experience}
          </a>
          <a href="#about" className="hover:text-primary">
            {t.nav.about}
          </a>
          <a href="#contact" className="hover:text-primary">
            {t.nav.contact}
          </a>
          <div
            role="group"
            aria-label={t.languageLabel}
            className="flex overflow-hidden rounded-full border-2 border-ink text-[16px] font-semibold"
          >
            {(["en", "pt"] as const).map((code) => (
              <button
                key={code}
                type="button"
                lang={content[code].htmlLang}
                aria-pressed={lang === code}
                onClick={() => {
                  setLang(code);
                  saveLang(code);
                }}
                className={`cursor-pointer px-[13px] uppercase ${lang === code ? "bg-ink text-paper" : "hover:bg-accent"}`}
              >
                {code}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main>
        <section
          className={`${container} grid items-center gap-[55px] py-[55px] md:grid-cols-[1.618fr_1fr] md:py-[89px]`}
        >
          <div id="intro" className="flex flex-col items-start gap-[21px]">
            <h1 className="font-display text-[55px] leading-none font-bold tracking-tight lg:text-[72px] xl:text-[89px]">
              Deyvid William
            </h1>
            <p className="font-display text-[21px] leading-[1.3] sm:text-[34px]">
              {t.hero.lead}
            </p>
            <p className="max-w-[34em]">{t.hero.body}</p>
            <div className="mt-[13px] flex flex-wrap gap-[13px]">
              <a
                href="#experience"
                className="rounded-full bg-ink px-[34px] py-[13px] font-semibold text-paper hover:bg-primary hover:text-ink"
              >
                {t.hero.seeExperience}
              </a>
              <a
                href={LINKEDIN}
                className="rounded-full border-2 border-ink px-[34px] py-[11px] font-semibold hover:bg-accent"
              >
                {t.hero.linkedin}
              </a>
            </div>
          </div>

          <div
            id="portrait"
            className="relative mx-auto w-[61.8%] max-w-[377px] md:mr-0 md:w-full"
          >
            <div
              aria-hidden
              className="absolute inset-0 -translate-x-[13px] translate-y-[13px] rounded-[21px] bg-accent"
            />
            {/* Two stacked cards: hover fans them apart, click brings the other to the front. */}
            <button
              type="button"
              onClick={swapCards}
              aria-label={`${t.hero.portraitAlt}. ${front === "avatar" ? t.hero.showPhoto : t.hero.showAvatar}`}
              className="group relative block aspect-3/4 w-full cursor-pointer rounded-[21px]"
            >
              {(["avatar", "photo"] as const).map((card) => (
                <img
                  key={card}
                  ref={(el) => {
                    cards.current[card] = el;
                  }}
                  src={
                    card === "photo"
                      ? "/images/portrait.jpg"
                      : `/images/avatar.svg${waveRun ? `?wave=${waveRun}` : ""}`
                  }
                  alt=""
                  className={`absolute inset-0 h-full w-full rounded-[21px] object-cover shadow-[0_8px_21px_rgb(70_15_140/0.25)] transition-[translate,rotate] duration-300 ease-out motion-reduce:transition-none ${
                    front === card
                      ? "z-10 group-hover:-translate-x-[13px] group-hover:-rotate-3 group-focus-visible:-translate-x-[13px] group-focus-visible:-rotate-3"
                      : "group-hover:translate-x-[21px] group-hover:rotate-4 group-focus-visible:translate-x-[21px] group-focus-visible:rotate-4"
                  }`}
                />
              ))}
            </button>
          </div>
        </section>

        <section
          id="experience"
          className={`${container} py-[55px] md:py-[89px]`}
        >
          <h2 className="font-display text-[34px] leading-tight font-bold sm:text-[55px]">
            {t.experienceTitle}
          </h2>
          <ol className="mt-[34px]">
            {t.experience.map((role) => (
              <li
                key={role.period}
                className="grid gap-x-[34px] gap-y-[8px] border-t border-primary/40 py-[34px] lg:grid-cols-[1fr_1.618fr_2.618fr] lg:items-baseline"
              >
                <p className="text-[16px] font-semibold text-ink/75 lg:text-[21px]">
                  {role.period}
                </p>
                <div>
                  <h3 className="font-display text-[34px] leading-[1.15] font-semibold">
                    {role.title}
                  </h3>
                  <p>{role.company}</p>
                </div>
                <div className="flex flex-col gap-[13px]">
                  {role.summary.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {role.stack && (
                    <p className="text-[16px] text-ink/75">
                      {role.stack.join(", ")}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <p className="border-t border-primary/40 pt-[34px]">
            {t.sideProjects[0]}
            <a href={`${GITHUB}?tab=repositories`} className={textLink}>
              GitHub
            </a>
            {t.sideProjects[1]}
          </p>
        </section>

        <section id="about" className={`${container} py-[55px] md:py-[89px]`}>
          <div className="grid gap-[55px] lg:grid-cols-[1fr_1.618fr]">
            <div>
              <h2 className="font-display text-[34px] leading-tight font-bold sm:text-[55px]">
                {t.about.title}
              </h2>
              <p className="mt-[21px]">{t.about.bio}</p>
              <p className="mt-[21px]">{t.about.education}</p>
            </div>
            <dl className="grid content-start gap-[34px] sm:grid-cols-3">
              {t.stack.map((group) => (
                <div
                  key={group.area}
                  className="border-t-[3px] border-primary pt-[13px]"
                >
                  <dt className="font-display font-semibold">{group.area}</dt>
                  {group.tools.map((tool) => (
                    <dd key={tool}>{tool}</dd>
                  ))}
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-ink text-paper">
        <div className={`${container} py-[89px]`}>
          <h2 className="max-w-[13em] font-display text-[34px] leading-[1.1] font-bold sm:text-[55px]">
            {t.contact.title}
          </h2>
          <div className="mt-[34px] flex flex-wrap gap-[13px]">
            <a
              href={LINKEDIN}
              className="rounded-full bg-accent px-[34px] py-[13px] font-semibold text-ink hover:bg-paper"
            >
              {t.contact.linkedin}
            </a>
            <a
              href={GITHUB}
              className="rounded-full border-2 border-paper px-[34px] py-[11px] font-semibold hover:bg-paper hover:text-ink"
            >
              {t.contact.github}
            </a>
          </div>
          <p className="mt-[89px] text-[16px] text-paper/75">
            © {new Date().getFullYear()} Deyvid William
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
