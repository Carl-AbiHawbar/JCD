"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { heroInterval } from "@/lib/content";
import styles from "./Hero.module.css";

type Slide = {
  /** Shown under the video while it loads, and in its place when motion is reduced. */
  image: string;
  imageAlt: string;
  /** When set the slide is this video, which carries its own copy. */
  video?: string;
  /** A cut of the same artwork shaped for the narrow hero, if there is one. */
  videoNarrow?: string;
  imageNarrow?: string;
  heading?: string;
  subheading?: string;
  /** The first is the primary button; any others sit beside it, outlined. */
  ctas?: readonly { label: string; href: string }[];
  /** How long this slide is held; the shared interval when unset. */
  holdMs?: number;
};

export default function Hero({
  slides: heroSlides,
  carouselLabel,
  slideLabel,
}: {
  slides: readonly Slide[];
  carouselLabel: string;
  /** Prefixed to the slide number; a function prop cannot cross this boundary. */
  slideLabel: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | null>(null);

  // Autoplaying footage is the thing a visitor who asks for less motion is
  // asking to be spared, so those slides fall back to their still.
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // The hero is a different shape below this width, and the artwork has a cut
  // to match; it is the same breakpoint the stylesheet switches height at.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 860px)");
    const sync = () => setNarrow(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const go = useCallback((next: number) => {
    setIndex(((next % heroSlides.length) + heroSlides.length) % heroSlides.length);
  }, []);

  // Auto-advance, unless the visitor is interacting or prefers reduced motion.
  useEffect(() => {
    if (paused || heroSlides.length < 2 || reduceMotion) return;

    timer.current = window.setTimeout(
      () => setIndex((i) => (i + 1) % heroSlides.length),
      heroSlides[index].holdMs ?? heroInterval,
    );
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [index, paused, reduceMotion]);

  // A video plays only while its own slide is up, and from the beginning each
  // time it comes round, so the animation is never joined halfway.
  const videos = useRef(new Map<number, HTMLVideoElement>());
  useEffect(() => {
    for (const [i, el] of videos.current) {
      if (i === index) {
        el.currentTime = 0;
        void el.play().catch(() => {
          /* a browser that refuses autoplay leaves the poster up */
        });
      } else {
        el.pause();
      }
    }
    // narrow is in here because swapping to the other cut replaces the
    // element, and the new one starts paused.
  }, [index, reduceMotion, narrow]);

  // Forward follows the reading direction: leftwards in Arabic, rightwards
  // in English.
  const isRtl = (el: Element) => getComputedStyle(el).direction === "rtl";

  function onKeyDown(event: React.KeyboardEvent) {
    const step = isRtl(event.currentTarget) ? 1 : -1;
    if (event.key === "ArrowLeft") go(index + step);
    if (event.key === "ArrowRight") go(index - step);
  }

  // A finger swipe across the hero turns the slide, as people on phones
  // expect. Only a clearly sideways movement counts, so scrolling the page
  // past the hero never turns it.
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  function onTouchStart(event: React.TouchEvent) {
    const t = event.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  }

  function onTouchEnd(event: React.TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || heroSlides.length < 2) return;
    const t = event.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    // Pulling the slide back towards the start of the line brings in the
    // next one, as in a book in that language.
    const forward = isRtl(event.currentTarget) ? dx > 0 : dx < 0;
    go(index + (forward ? 1 : -1));
  }

  const allArtwork = heroSlides.every((slide) => slide.video);

  return (
    <section
      className={[styles.hero, allArtwork ? styles.heroArtwork : ""].join(" ")}
      aria-roledescription="carousel"
      aria-label={carouselLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {heroSlides.map((slide, i) => {
        const isArtwork = Boolean(slide.video);
        const active = i === index;
        const video = (narrow && slide.videoNarrow) || slide.video;
        const still = (narrow && slide.imageNarrow) || slide.image;

        return (
          <div
            key={slide.image}
            className={[
              active ? styles.slideActive : styles.slide,
              isArtwork ? styles.artworkSlide : "",
            ].join(" ")}
            aria-hidden={!active}
            // Slides out of view must not be reachable by keyboard.
            inert={!active}
          >
            {video && !reduceMotion ? (
              <video
                className={styles.artwork}
                ref={(el) => {
                  if (el) videos.current.set(i, el);
                  else videos.current.delete(i);
                }}
                key={video}
                src={video}
                poster={still}
                aria-label={slide.imageAlt}
                muted
                loop
                playsInline
                preload={i === 0 ? "auto" : "metadata"}
              />
            ) : (
              <Image
                className={isArtwork ? styles.artwork : styles.photo}
                src={still}
                alt={slide.imageAlt}
                fill
                sizes="100vw"
                priority={i === 0}
              />
            )}

            {/* An artwork slide is pale and carries its own wording, so the
                scrim and the overlaid copy would only fight it. */}
            {!isArtwork && (
              <>
                {/* Slide one's photograph came out of the mockup with a scrim
                    baked in; the others are plain photographs. This darkens
                    every slide so the white headline stays legible whatever
                    image is dropped in. */}
                <div className={styles.scrim} />

                <div className={styles.content}>
                  <h1 className={styles.heading}>{slide.heading}</h1>
                  <p className={styles.subheading}>{slide.subheading}</p>
                  {slide.ctas && (
                    <div className={styles.ctas}>
                      {slide.ctas.map((cta, n) => (
                        <Link
                          key={cta.href}
                          className={n === 0 ? styles.cta : styles.ctaSecondary}
                          href={cta.href}
                        >
                          {cta.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        );
      })}

      {heroSlides.length > 1 && (
        <div
          className={[
            styles.dots,
            heroSlides[index].video ? styles.dotsOnLight : "",
          ].join(" ")}
          role="tablist"
          aria-label={carouselLabel}
        >
          {heroSlides.map((slide, i) => (
            <button
              key={slide.image}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`${slideLabel} ${i + 1}`}
              className={i === index ? styles.dotActive : styles.dot}
              onClick={() => go(i)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
