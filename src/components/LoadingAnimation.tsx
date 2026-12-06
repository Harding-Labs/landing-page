"use client";

import { useEffect, useRef } from "react";
import HardingMark from "@/components/HardingMark";
import {
  INTRO_DOCKING_CLASS,
  INTRO_DONE_CLASS,
  INTRO_HOLD_CLASS,
  INTRO_STORAGE_KEY,
} from "@/lib/intro";

// The splash itself is server-rendered and driven by CSS (splash.css), so it
// plays from first paint. This component only measures where the lockup has
// to land and hands the page over once it has.

const HERO_RELEASE_MS = 200;

function animationsFinished(el: Element, skip?: Animation) {
  return Promise.allSettled(
    el
      .getAnimations({ subtree: true })
      .filter((animation) => animation !== skip)
      .map((animation) => animation.finished),
  );
}

function hasStarted(animation: Animation): boolean {
  return animation.effect?.getComputedTiming().progress != null;
}

// Each flyer carries one piece of the lockup onto its twin in the header.
function aimFlyers(splash: HTMLElement) {
  for (const flyer of splash.querySelectorAll<HTMLElement>("[data-splash-fly]")) {
    const source = flyer.querySelector("[data-splash-source]");
    const target = document.querySelector(
      `[data-splash-target="${flyer.dataset.splashFly}"]`,
    );
    const scaled = flyer.querySelector(".splash__fly-inner");
    if (!source || !target || !scaled) continue;
    const from = source.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const box = scaled.getBoundingClientRect();
    if (from.width === 0 || to.width === 0) continue;
    const scale = to.width / from.width;
    // The scale pivots on the centre of the scaled box, which is not always
    // the centre of the piece inside it, so solve for the shift that puts
    // the piece's centre on the target's after scaling.
    const shift = (start: number, end: number, pivot: number) =>
      end - (pivot + scale * (start - pivot));
    const dx = shift(
      from.left + from.width / 2,
      to.left + to.width / 2,
      box.left + box.width / 2,
    );
    const dy = shift(
      from.top + from.height / 2,
      to.top + to.height / 2,
      box.top + box.height / 2,
    );
    flyer.style.setProperty("--dock-x", `${dx}px`);
    flyer.style.setProperty("--dock-y", `${dy}px`);
    flyer.style.setProperty("--dock-scale", String(scale));
  }
}

async function dockOntoHeader(splash: HTMLElement) {
  const root = document.documentElement;
  aimFlyers(splash);

  // The real header lockup stays hidden until the flying one covers it.
  root.classList.add(INTRO_DOCKING_CLASS);
  splash.classList.add("splash--docking");
  // Let the lockup clear the middle of the page before the hero rises there.
  window.setTimeout(
    () => root.classList.remove(INTRO_HOLD_CLASS),
    HERO_RELEASE_MS,
  );
  await animationsFinished(splash);

  root.classList.remove(INTRO_DOCKING_CLASS);
  splash.classList.add("splash--landed");
  await animationsFinished(splash);
}

export default function LoadingAnimation() {
  const splashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const splash = splashRef.current;
    // No failsafe animation means CSS is hiding the splash (repeat visit in
    // this session, or reduced motion), so there is nothing to hand over.
    const [failsafe] = splash?.getAnimations() ?? [];
    if (!splash || !failsafe) return;

    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {}
    let active = true;

    const finishIntro = async () => {
      await animationsFinished(splash, failsafe);
      if (!active) return;
      // If hydration was slow enough that the CSS failsafe is already
      // revealing the page, let it finish rather than restarting with a dock.
      if (hasStarted(failsafe)) await failsafe.finished;
      else await dockOntoHeader(splash);
      if (!active) return;
      const root = document.documentElement;
      root.classList.remove(INTRO_HOLD_CLASS, INTRO_DOCKING_CLASS);
      root.classList.add(INTRO_DONE_CLASS);
    };
    void finishIntro();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div ref={splashRef} className="splash" aria-hidden="true">
      <div className="splash__backdrop" />
      <div className="splash__stage">
        <div className="splash__glow" />
        <div className="splash__ring" />
        <div className="splash__fly" data-splash-fly="mark">
          <div className="splash__fly-inner splash__emblem">
            <HardingMark className="splash__halo" />
            <HardingMark sparks className="splash__mark" data-splash-source />
          </div>
        </div>
        <div className="splash__fly splash__fly--trailing" data-splash-fly="name">
          <div className="splash__fly-inner">
            <p className="splash__name" data-splash-source>
              Harding Labs
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
