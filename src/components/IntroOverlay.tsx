import { useEffect, useRef, useState } from 'react';
// Same asset as the hero logo, so the handoff at the end is seamless
import logo from '../assets/architech_logo.webp';

// Hold times count from page load, not from when React starts: the pre-rendered overlay is on screen from the first paint
const MIN_HOLD_MS = 1400; // how long the big logo stays centred at minimum
const MAX_HOLD_MS = 3200; // never block the page longer than this
const SNAP_MS = 850;
const LOGO_SHOW_MS = 900; // a logo that loads after React starts gets this long on screen before it moves

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Resolves once the page has been open for the given time (performance.now() counts from navigation start). */
const sleepUntilPageAge = (ms: number) => sleep(Math.max(0, ms - performance.now()));

const waitForImage = (img: HTMLImageElement | null) =>
  new Promise<void>((resolve) => {
    if (!img || img.complete) return resolve();
    img.addEventListener('load', () => resolve(), { once: true });
    img.addEventListener('error', () => resolve(), { once: true });
  });

const shouldSkip = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  window.location.hash !== '' ||
  window.scrollY > 0;

const IntroOverlay = () => {
  // Starts visible on the server and in the browser alike, so the pre-rendered HTML opens on the intro
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (done) return;
    if (shouldSkip()) {
      setDone(true);
      return;
    }
    let cancelled = false;
    document.body.classList.add('intro-active');

    const run = async () => {
      const heroImage = document.querySelector<HTMLImageElement>('.hero-image');
      const heroLogo = document.querySelector<HTMLImageElement>('.hero-logo-overlay');

      // Hold the big logo until the hero is ready (or we've waited long enough)
      // A logo already loaded has been on screen while the script downloaded
      const isLogoAlreadyShown = logoRef.current?.complete ?? true;
      const waitForLogoSeen = isLogoAlreadyShown
        ? Promise.resolve()
        : waitForImage(logoRef.current).then(() => sleep(LOGO_SHOW_MS));
      await Promise.race([
        Promise.all([
          sleepUntilPageAge(MIN_HOLD_MS),
          waitForLogoSeen,
          waitForImage(heroImage),
          waitForImage(heroLogo),
        ]),
        sleepUntilPageAge(MAX_HOLD_MS),
      ]);
      if (cancelled) return;
      if (!logoRef.current || !overlayRef.current || !heroLogo) return finish();

      // Fly the centred logo onto the hero logo's exact position
      const from = logoRef.current.getBoundingClientRect();
      const to = heroLogo.getBoundingClientRect();
      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top + to.height / 2 - (from.top + from.height / 2);
      const scale = to.width / from.width;

      const snap = logoRef.current.animate(
        [
          { transform: 'translate(0, 0) scale(1)' },
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
        ],
        { duration: SNAP_MS, easing: 'cubic-bezier(0.7, 0, 0.2, 1)', fill: 'forwards' }
      );
      overlayRef.current.animate(
        [{ backgroundColor: 'rgba(10, 10, 12, 1)' }, { backgroundColor: 'rgba(10, 10, 12, 0)' }],
        { duration: SNAP_MS, delay: SNAP_MS * 0.35, easing: 'ease-out', fill: 'forwards' }
      );
      await snap.finished.catch(() => {});
      if (!cancelled) finish();
    };

    const finish = () => {
      document.body.classList.remove('intro-active');
      setDone(true);
    };

    run();
    return () => {
      cancelled = true;
      document.body.classList.remove('intro-active');
    };
  }, [done]);

  if (done) return null;

  return (
    <div ref={overlayRef} className="intro-overlay" aria-hidden="true">
      <img
        ref={logoRef}
        src={logo}
        alt=""
        className="intro-logo"
        fetchPriority="high"
      />
    </div>
  );
};

export default IntroOverlay;
