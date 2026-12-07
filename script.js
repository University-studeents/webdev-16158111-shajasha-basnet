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
    