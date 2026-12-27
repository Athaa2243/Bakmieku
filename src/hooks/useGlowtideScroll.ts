import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let sharedLenis: Lenis | null = null;

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function scrollPageToTop(immediate = true): void {
  if (sharedLenis) {
    sharedLenis.scrollTo(0, { immediate });
  } else {
    window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
  }
}

export function useLenisScroll(): RefObject<Lenis | null> {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      lerp: 0.095,
      smoothWheel: true,
    });

    sharedLenis = lenis;
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      sharedLenis = null;
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}

/**
 * Registers Glowtide-style GSAP & ScrollTrigger animations scoped to a view element.
 */
export function useGlowtideAnimations(
  scopeRef: RefObject<HTMLElement | null>,
  deps: unknown[] = []
): void {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || prefersReducedMotion()) return;

    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      // 1. Hero ambient floating orbs + scroll parting dispersion ([data-glow-hero])
      gsap.utils.toArray<HTMLElement>('[data-glow-hero]', scope).forEach((hero) => {
        const orbs = Array.from(hero.querySelectorAll<HTMLElement>('.glow-orb'));
        const loops = gsap.timeline({ paused: true });

        orbs.forEach((orb, i) => {
          loops.to(
            orb,
            {
              y: i % 2 === 0 ? -18 : 16,
              rotation: i % 2 === 0 ? 10 : -8,
              duration: 3.4 + i * 0.55,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
            },
            0
          );
          loops.to(
            orb,
            {
              opacity: 0.52,
              duration: 2.4 + i * 0.35,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
            },
            i * 0.5
          );
        });

        ScrollTrigger.create({
          trigger: hero,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (s) => (s.isActive ? loops.play() : loops.pause()),
        });
        loops.play();

        const plate = hero.querySelector<HTMLElement>('[data-glow-plate]');
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        orbs.forEach((orb, i) => {
          const dirX = i % 2 === 0 ? -1 : 1;
          const dirY = i < 2 ? -1 : 1;
          tl.to(
            orb,
            {
              x: dirX * (70 + i * 24),
              y: dirY * (40 + i * 16),
              scale: 1.25,
              ease: 'power1.in',
            },
            0
          );
        });

        if (plate) {
          tl.to(plate, { y: 42, scale: 1.03, ease: 'power1.in' }, 0);
        }
      });

      // 2. Gentle reveal ([data-reveal])
      const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]', scope);
      if (reveals.length) {
        gsap.set(reveals, { opacity: 0, y: 28 });
        ScrollTrigger.batch(reveals, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: 'expo.out',
              stagger: 0.08,
              clearProps: 'transform,opacity',
            }),
        });
      }

      // 3. Converging cards + brief luminous flare pulse ([data-converge])
      gsap.utils.toArray<HTMLElement>('[data-converge]', scope).forEach((grid) => {
        const cards = Array.from(grid.children) as HTMLElement[];
        if (!cards.length) return;
        const getOff = (c: HTMLElement, axis: 'x' | 'y') =>
          axis === 'x'
            ? (c.offsetLeft + c.offsetWidth / 2 - grid.offsetWidth / 2) * 0.28
            : (c.offsetTop + c.offsetHeight / 2 - grid.offsetHeight / 2) * 0.16 + 38;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: grid,
            start: 'top 94%',
            end: 'top 40%',
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          cards,
          {
            x: (_i, c: HTMLElement) => getOff(c, 'x'),
            y: (_i, c: HTMLElement) => getOff(c, 'y'),
            rotation: (_i, c: HTMLElement) => getOff(c, 'x') / 38,
          },
          { x: 0, y: 0, rotation: 0, ease: 'power2.out', duration: 1 },
          0
        )
          .fromTo(grid, { '--flare': 0 }, { '--flare': 1, ease: 'power2.in', duration: 0.25 }, 0.72)
          .to(grid, { '--flare': 0.28, ease: 'none', duration: 0.3 }, 0.97);
      });

      // 4. Elastic bubble pop-in ([data-elastic])
      gsap.utils.toArray<HTMLElement>('[data-elastic]', scope).forEach((list) => {
        const items = Array.from(list.children) as HTMLElement[];
        if (!items.length) return;
        gsap.set(items, { scale: 0.62, y: 54, autoAlpha: 0 });
        ScrollTrigger.create({
          trigger: list,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            gsap.to(items, {
              scale: 1,
              y: 0,
              autoAlpha: 1,
              duration: 1.25,
              ease: 'elastic.out(1, 0.7)',
              stagger: 0.1,
              clearProps: 'transform,opacity',
            });
          },
        });
      });

      // 5. Concentric SVG Ripple Rings + Top-Right Circular Iris Wipe ([data-ripple-slab])
      gsap.utils.toArray<HTMLElement>('[data-ripple-slab]', scope).forEach((slab) => {
        const svg = slab.querySelector<SVGSVGElement>('[data-ripple-svg]');
        const media = slab.querySelector<HTMLElement>('[data-ripple-media]');
        const rings: SVGGElement[] = [];

        if (svg) {
          svg.innerHTML = '';
          const NS = 'http://www.w3.org/2000/svg';
          for (let i = 0; i < 6; i++) {
            const g = document.createElementNS(NS, 'g');
            [
              [18, 0.16],
              [2, 0.8],
            ].forEach(([w, o]) => {
              const c = document.createElementNS(NS, 'circle');
              c.setAttribute('cx', '100%');
              c.setAttribute('cy', '0');
              c.setAttribute('r', '0');
              c.setAttribute('fill', 'none');
              c.setAttribute('stroke', 'currentColor');
              c.setAttribute('stroke-width', String(w));
              c.setAttribute('stroke-opacity', String(o));
              g.appendChild(c);
            });
            svg.appendChild(g);
            rings.push(g);
          }
        }

        const reach = () => Math.hypot(slab.clientWidth, slab.clientHeight) + 60;
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: slab,
            start: 'top 90%',
            end: 'center 42%',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        rings.forEach((g, i) => {
          tl.fromTo(
            g.children,
            { attr: { r: 0 } },
            { attr: { r: reach }, duration: 1 },
            i * 0.14
          ).fromTo(g, { opacity: 1 }, { opacity: 0, duration: 0.45, ease: 'power1.in' }, i * 0.14 + 0.5);
        });

        if (media) {
          tl.fromTo(
            media,
            { clipPath: 'circle(0px at 100% 0%)' },
            { clipPath: () => `circle(${reach()}px at 100% 0%)`, duration: 1, ease: 'power1.in' },
            0.12
          );
          const img = media.querySelector('img');
          if (img) {
            tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.2 }, 0);
          }
        }
      });

      // 6. Rounded-blob morph portrait reveal ([data-blob-reveal])
      const blobs = gsap.utils.toArray<HTMLElement>('[data-blob-reveal]', scope);
      if (blobs.length) {
        gsap.set(blobs, { clipPath: 'inset(28% 28% 28% 28% round 50%)' });
        ScrollTrigger.batch(blobs, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              clipPath: 'inset(0% 0% 0% 0% round 16px)',
              duration: 1.35,
              ease: 'expo.out',
              stagger: 0.1,
              clearProps: 'clipPath',
            }),
        });
      }

      // 7. Ambient infinite marquee loop with pause on hover ([data-glow-marquee])
      gsap.utils.toArray<HTMLElement>('[data-glow-marquee]', scope).forEach((wrap) => {
        const track = wrap.querySelector<HTMLElement>('.glow-marquee-track');
        if (!track) return;
        const tw = gsap.to(track, {
          xPercent: -50,
          ease: 'none',
          repeat: -1,
          duration: 28,
        });
        let held = false;
        let seen = true;
        const sync = () => (seen && !held ? tw.play() : tw.pause());

        const onEnter = () => {
          held = true;
          sync();
        };
        const onLeave = () => {
          held = false;
          sync();
        };
        wrap.addEventListener('mouseenter', onEnter);
        wrap.addEventListener('mouseleave', onLeave);
        wrap.addEventListener('focusin', onEnter);
        wrap.addEventListener('focusout', onLeave);
        cleanups.push(() => {
          wrap.removeEventListener('mouseenter', onEnter);
          wrap.removeEventListener('mouseleave', onLeave);
          wrap.removeEventListener('focusin', onEnter);
          wrap.removeEventListener('focusout', onLeave);
        });

        ScrollTrigger.create({
          trigger: wrap,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (s) => {
            seen = s.isActive;
            sync();
          },
        });
      });

      // 8. Scroll-lit vertical progress line ([data-glow-steps])
      gsap.utils.toArray<HTMLElement>('[data-glow-steps]', scope).forEach((line) => {
        const fill = line.querySelector<HTMLElement>('[data-glow-steps-fill]');
        const items = Array.from(line.querySelectorAll<HTMLElement>('.glow-step'));
        if (!fill || !items.length) return;
        gsap.set(fill, { scaleY: 0, transformOrigin: '50% 0%' });
        let marks: number[] = [];
        const measure = () => {
          const h = line.offsetHeight || 1;
          marks = items.map((li) => (li.offsetTop + 22) / h);
        };
        measure();
        ScrollTrigger.create({
          trigger: line,
          start: 'top 66%',
          end: 'bottom 66%',
          scrub: true,
          onRefresh: measure,
          onUpdate: (s) => {
            gsap.set(fill, { scaleY: s.progress });
            items.forEach((li, i) => li.classList.toggle('is-lit', s.progress >= (marks[i] ?? 0)));
          },
        });
      });

      // 9. Horizontal slab slide-in ([data-slab-in])
      gsap.utils.toArray<HTMLElement>('[data-slab-in]', scope).forEach((grid) => {
        const slabs = Array.from(grid.children) as HTMLElement[];
        if (!slabs.length) return;
        gsap.set(slabs, { x: 80, y: 24, rotation: 2.2, autoAlpha: 0 });
        ScrollTrigger.create({
          trigger: grid,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            gsap.to(slabs, {
              x: 0,
              y: 0,
              rotation: 0,
              autoAlpha: 1,
              duration: 1.2,
              ease: 'expo.out',
              stagger: 0.12,
              clearProps: 'transform,opacity',
            });
          },
        });
      });

      // 10. Footer rising brand wordmark ([data-ft-mark])
      gsap.utils.toArray<HTMLElement>('[data-ft-mark]', scope).forEach((mark) => {
        gsap.fromTo(
          mark,
          { yPercent: 52 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: mark.closest('footer') || mark,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: true,
            },
          }
        );
      });
    }, scope);

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.clearTimeout(refreshId);
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
