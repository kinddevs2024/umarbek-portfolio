import {useLayoutEffect, useRef} from 'react';
import {useLocation} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import gsap from 'gsap';

export default function usePageMotion() {
  const root = useRef(null);
  const {pathname} = useLocation();
  const {i18n} = useTranslation('global');
  const language = i18n.language;
  const previous = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    const nav = el.querySelector('nav');
    if (!nav) return;
    const measure = () => el.style.setProperty('--nav-height', nav.offsetHeight + 'px');
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const el = root.current;
    const first = !previous.current;
    const switching = !first && previous.current.language !== language;
    previous.current = {language};
    document.documentElement.lang = language;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const loading = document.querySelector('#id:not(.hidden)');
      const delay = loading ? 1.43 : 0;
      const timeline = gsap.timeline({delay});
      const groups = [
        ['nav, footer, .iso-pro', 0],
        ['[data-enter], [data-enter-list] > *', 0.04],
        ['[data-project] .align, [data-project] img, [data-project] .project-info > *', 0.09],
        ['[data-skill]', 0.14],
      ];
      const waiting = new Map();
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          waiting.get(entry.target)?.play();
          waiting.delete(entry.target);
        }
      }, {threshold:0, rootMargin:"12px"});

      for (const [selector, start] of groups) {
        if (!first && !switching && start === 0) continue;
        const nodes = Array.from(el.querySelectorAll(selector));
        const visible = [];
        for (const node of nodes) {
          const rect = node.getBoundingClientRect();
          if (!rect.width || !rect.height) continue;
          if (rect.top >= window.innerHeight || rect.bottom <= 0 || rect.left >= window.innerWidth || rect.right <= 0) {
            const tween = gsap.from(node, {
              scale:0.86, opacity:0, duration:0.48, ease:'power2.out',
              paused:true, immediateRender:true, clearProps:'transform,opacity',
            });
            waiting.set(node,tween);
            observer.observe(node);
          } else visible.push(node);
        }
        if (!visible.length) continue;
        const stagger = {amount:Math.min(0.22, (visible.length-1)*0.045)};
        if (switching) {
          timeline.to(visible, {scale:0.78, opacity:0, duration:0.16, ease:'power2.in'}, 0);
        }
        timeline.fromTo(visible,
          {scale:switching ? 0.78 : 0, opacity:0},
          {scale:1, opacity:1, duration:0.5, ease:'power2.out', stagger,
           immediateRender:!switching, clearProps:'transform,opacity'},
          start + (switching ? 0.16 : 0));
      }
      return () => observer.disconnect();
    });
    return () => media.revert();
  }, [pathname, language]);
  return root;
}
