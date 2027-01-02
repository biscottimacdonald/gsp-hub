"use client";

import Image from "next/image";
import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { interpolate } from "@/lib/i18n/messages";
import { HERO_SLIDES } from "@/lib/heroSlides";

const AUTO_ADVANCE_MS = 6000;

function subscribeReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return true;
}

function subscribeSlidesReady() {
  return () => {};
}

function getSlidesReadySnapshot() {
  return true;
}

function getSlidesReadyServerSnapshot() {
  return false;
}

type HeroCarouselProps = {
  children: React.ReactNode;
};

export function HeroCarousel({ children }: HeroCarouselProps) {
  const { messages } = useLocale();
  const labelId = useId();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const slidesReady = useSyncExternalStore(
    subscribeSlidesReady,
    getSlidesReadySnapshot,
    getSlidesReadyServerSnapshot,
  );

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[index] ?? HERO_SLIDES[0];

  useEffect(() => {
    if (reducedMotion || paused || slideCount < 2) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slideCount);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [index, paused, reducedMotion, slideCount]);

  function goTo(nextIndex: number) {
    setIndex((nextIndex + slideCount) % slideCount);
  }

  function pause() {
    setPaused(true);
  }

  function resume(event: React.FocusEvent<HTMLElement> | React.MouseEvent<HTMLElement>) {
    const nextTarget = "relatedTarget" in event ? event.relatedTarget : null;
    if (nextTarget instanceof Node && event.currentTarget.contains(nextTarget)) {
      return;
    }
    setPaused(false);
  }

  return (
    <section
      className="relative isolate overflow-hidden border-b border-stone-border bg-forest text-parchment"
      aria-labelledby={labelId}
      aria-roledescription="carousel"
      onMouseEnter={pause}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={pause}
      onBlurCapture={resume}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          goTo(index - 1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          goTo(index + 1);
        }
      }}
    >
      <p id={labelId} className="sr-only">
        {messages.hero.carousel}
      </p>

      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, slideIndex) => {
          if (slideIndex > 0 && !slidesReady) {
            return null;
          }

          const active = slideIndex === index;

          return (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
                active ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden={!active}
            >
              <Image
                src={slide.src}
                alt={active ? slide.alt : ""}
                fill
                sizes="100vw"
                className="object-cover object-center"
                preload={slideIndex === 0}
                fetchPriority={slideIndex === 0 ? "high" : "low"}
                loading={slideIndex === 0 ? undefined : "lazy"}
              />
            </div>
          );
        })}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1F3A2E]/48 via-[#1F3A2E]/66 to-[#1F3A2E]/86"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1F3A2E]/72 via-transparent to-[#1F3A2E]/22 lg:hidden"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10">{children}</div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 pb-4 sm:px-6 sm:pb-5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-parchment/40 bg-[#1F3A2E]/45 text-sm text-parchment hover:bg-[#1F3A2E]/70"
            aria-label={messages.hero.previous}
            onClick={() => goTo(index - 1)}
          >
            ‹
          </button>
          <div className="flex items-center gap-1.5" aria-label={messages.hero.photos}>
            {HERO_SLIDES.map((slide, slideIndex) => {
              const selected = slideIndex === index;
              return (
                <button
                  key={slide.src}
                  type="button"
                  aria-current={selected ? "true" : undefined}
                  aria-label={interpolate(messages.hero.showPhoto, {
                    index: slideIndex + 1,
                    count: slideCount,
                  })}
                  className={`h-2.5 rounded-full transition-[width,background-color] duration-300 ${
                    selected
                      ? "w-6 bg-parchment"
                      : "w-2.5 bg-parchment/45 hover:bg-parchment/75"
                  }`}
                  onClick={() => goTo(slideIndex)}
                />
              );
            })}
          </div>
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-parchment/40 bg-[#1F3A2E]/45 text-sm text-parchment hover:bg-[#1F3A2E]/70"
            aria-label={messages.hero.next}
            onClick={() => goTo(index + 1)}
          >
            ›
          </button>
        </div>

        {activeSlide ? (
          <p className="max-w-[11rem] text-right text-[11px] leading-4 text-parchment drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)] sm:max-w-none">
            <a
              href={activeSlide.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-parchment/50 underline-offset-2 hover:text-white"
            >
              {interpolate(messages.hero.photoBy, {
                photographer: activeSlide.photographer,
                source: activeSlide.source,
              })}
            </a>
          </p>
        ) : null}
      </div>
    </section>
  );
}
