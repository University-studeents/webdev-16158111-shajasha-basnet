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