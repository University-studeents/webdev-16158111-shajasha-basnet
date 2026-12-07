/* =========================================================
   Together We Care — script.js
   Nav · smooth scroll · reveal · login · EVENTS CALENDAR · BOOKING · news
   ========================================================= */
(() => {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const say = (el, msg, isError) => { if (!el) return; el.textContent = msg; el.classList.toggle('is-error', !!isError); };

  /* =======================================================
     EDIT ME: your events. Dates are YYYY-MM-DD, times 24h.
     cat is one of: 'youth' | 'seniors' | 'community'
     seats is the number of places available.
     ======================================================= */
  const EVENTS = [
     { id: 'e1',  title: 'After-School Reading Club',   date: '2026-12-10', start: '15:30', end: '17:00', place: 'Community Hall, Reading Room',   cat: 'youth',     seats: 16, desc: 'Reading together, with friendly mentors for every age.' },
    { id: 'e2',  title: 'Winter Warmth Drive',         date: '2026-12-12', start: '10:00', end: '13:00', place: 'Community Hall, Main Room',      cat: 'community', seats: 40, desc: 'Sort and pack warm clothes, blankets and care kits.' },
    { id: 'e3',  title: 'Tea & Memories Afternoon',    date: '2026-12-15', start: '14:00', end: '16:00', place: 'Garden Room',                    cat: 'seniors',   seats: 20, desc: 'Tea, cake and memory storytelling with our companions.' },
    { id: 'e4',  title: 'After-School Reading Club',   date: '2026-12-17', start: '15:30', end: '17:00', place: 'Community Hall, Reading Room',   cat: 'youth',     seats: 16, desc: 'Reading together, with friendly mentors for every age.' },
    { id: 'e5',  title: 'Carols for All Ages',         date: '2026-12-19', start: '16:00', end: '17:30', place: 'Community Hall, Main Room',      cat: 'community', seats: 60, desc: 'An afternoon of singing with neighbours, young and old.' },
    { id: 'e6',  title: 'Tea & Memories Afternoon',    date: '2026-12-22', start: '14:00', end: '16:00', place: 'Garden Room',                    cat: 'seniors',   seats: 20, desc: 'Tea, cake and memory storytelling with our companions.' },
    { id: 'e7',  title: 'After-School Reading Club',   date: '2027-01-07', start: '15:30', end: '17:00', place: 'Community Hall, Reading Room',   cat: 'youth',     seats: 16, desc: 'Reading together, with friendly mentors for every age.' },
    { id: 'e8',  title: 'Community Meal Drive',     date: '2027-01-09', start: '11:00', end: '14:00', place: 'Community Hall, Kitchen',        cat: 'community', seats: 30, desc: 'Help prepare and deliver meals to neighbours in need.' },
     { id: 'e9',  title: 'Tea & Memories Afternoon',    date: '2027-01-12', start: '14:00', end: '16:00', place: 'Garden Room',                    cat: 'seniors',   seats: 20, desc: 'Tea, cake and memory storytelling with our companions.' },
     { id: 'e10', title: 'Volunteer Welcome Evening',   date: '2027-01-21', start: '18:30', end: '20:00', place: 'Community Hall, Main Room',      cat: 'community', seats: 35, desc: 'New to volunteering? Meet the team and find your fit.' }
       ];
       const CATS = { youth: 'Youth', seniors: 'Seniors', community: 'Community' };

  /* ---------------------------------------------------------
     Nav
     --------------------------------------------------------- */
  const nav = $('.nav'), navLinks = $('#nav-links'), navToggle = $('#nav-toggle');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  function setNav(open) {
    navLinks.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  navToggle.addEventListener('click', () => setNav(!navLinks.classList.contains('is-open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && navLinks.classList.contains('is-open')) { setNav(false); navToggle.focus(); } });
  document.addEventListener('click', e => { if (navLinks.classList.contains('is-open') && !e.target.closest('.nav')) setNav(false); });
  window.matchMedia('(min-width: 1181px)').addEventListener('change', () => setNav(false));

  /* Smooth anchors (offset via scroll-margin-top) */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id === '#') { e.preventDefault(); return; }
    const target = $(id);
    if (!target) return;
    e.preventDefault();
    setNav(false);
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', id);
  });


  /* Gentle reveal */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
    $$('.cards, .em-list, .news__grid, .stories__grid').forEach(group => {
      $$('.reveal', group).forEach((el, i) => el.style.setProperty('--d', `${i * 0.1}s`));
    });
    revealEls.forEach(el => io.observe(el));
  } else revealEls.forEach(el => el.classList.add('is-in'));

  