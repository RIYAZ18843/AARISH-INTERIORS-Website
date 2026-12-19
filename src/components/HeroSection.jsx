'use client';

import React, { useEffect, useRef } from 'react';

const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
const IMG_AR = 2688 / 1520;
const T_END = 10;

const STILLS = [
  'hf_20261213_152412_901ef06a-c597-4535-8085-8ac8a08beb68.png',
  'hf_20261213_152503_26bcfbd7-42a8-4f87-86dd-382db13582c7.png',
  'hf_20261213_152602_97a67783-cae7-4c36-b3ae-458e4c6949a0.png',
  'hf_20261213_152505_d2b56638-548d-4a55-8c4b-aac2d9bdf57e.png',
  'hf_20261213_155001_c4056915-14ea-4636-9e7e-05c4fbf296a9.png',
  'hf_20261213_152652_cbe78d90-364b-4c1e-869a-817819435823.png',
  'hf_20261213_152510_24a549a4-c8ef-4000-88b8-059e24f5d0ed.png',
];

const CLIPS = [
  'hf_20261213_161927_b2a810dd-1463-4edd-bed7-b5499cc5327b.mp4',
  'hf_20261213_161930_d5746f74-e791-4735-910d-44fa2992512e.mp4',
  'hf_20261213_161933_f4aacb64-d042-490f-bf60-94f1864eed2a.mp4',
  'hf_20261213_161937_40a0f2b6-9401-430f-86c1-5dffd58d9c66.mp4',
  'hf_20261213_161940_0dd76633-2a94-49d9-abfc-fe0b5823d9f6.mp4',
];

const STILL_KEYS = [
  [[0, 1, 1, 0, 0], [1.2, 1, 1.0, 0, 0], [1.8, 1, 1.38, 0, -0.19], [2.05, 0, 1.5, 0, -0.25]],
  [[1.7, 0, 1.22, 0, 0.1], [2.05, 1, 1.1, 0, -0.02], [2.6, 1, 1.3, 0, -0.066], [3.2, 1, 1.8, 0, -0.4], [3.45, 0, 2.1, 0, -0.46]],
  [[3.15, 0, 1.0, 0, 0], [3.45, 1, 1.03, 0, 0], [4.3, 1, 1.12, 0, 0], [4.68, 0, 1.45, 0, 0.22]],
  [[4.45, 0, 1.4, 0, -0.2], [4.78, 1, 1.3, 0, -0.15], [5.9, 1, 1.04, 0, 0], [6.6, 1, 1.08, 0, 0], [7.0, 0, 1.12, 0, 0]],
  [[6.45, 0, 1.06, 0, 0], [7.0, 1, 1.08, 0, 0], [8.0, 1, 1.14, 0, 0], [8.5, 0, 1.45, 0, 0.22]],
  [[8.2, 0, 1.45, 0, -0.22], [8.55, 1, 1.25, 0, -0.12], [9.0, 1, 1.05, 0, 0], [9.3, 0, 1.06, 0, 0]],
  [[9.0, 0, 1.1, 0, 0], [9.3, 1, 1.05, 0, 0], [10, 1, 1.0, 0, 0]],
];

const CLIP_SPANS = [
  [1.2, 2.3],
  [2.45, 3.7],
  [4.3, 5.75],
  [6.45, 7.5],
  [8.0, 8.7],
];

const TAGS = [
  { text: 'PRIVATE ARRIVAL', k: 1, u: 0.305, v: 0.7, in: 2.15, out: 2.62 },
  { text: '24/7 SKI VALET', k: 1, u: 0.74, v: 0.66, in: 2.25, out: 2.62 },
  { text: 'FIRESIDE BAR', k: 2, u: 0.14, v: 0.62, in: 3.72, out: 4.32 },
  { text: 'CONCIERGE', k: 2, u: 0.5, v: 0.62, in: 3.86, out: 4.32 },
  { text: "RESIDENTS' LOUNGE", k: 2, u: 0.85, v: 0.7, in: 4.0, out: 4.32 },
  { text: '32 · RESIDENCE', k: 3, u: 0.55, v: 0.42, in: 5.8, out: 6.45 },
  { text: 'PANORAMIC RESIDENCE', k: 4, u: 0.55, v: 0.4, in: 7.52, out: 8.0 },
  { text: 'INFINITY POOL', k: 5, u: 0.38, v: 0.8, in: 8.72, out: 9.02 },
  { text: 'PRIVATE DINING', k: 5, u: 0.84, v: 0.62, in: 8.8, out: 9.02 },
];

const LEVEL_STEPS = [
  [4.35, '01'],
  [4.6, '02'],
  [4.85, '03'],
  [5.0, '08'],
  [5.12, '14'],
  [5.24, '21'],
  [5.36, '27'],
  [5.46, '33'],
  [5.56, '34'],
  [5.66, '36'],
  [5.76, '32'],
];

const stillUrl = (file) =>
  `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(CDN + file)}&w=2400&q=85`;

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

const ALPINE_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&family=Playfair+Display:wght@400..900&display=swap');

#alpine-hero {
  --navy: #294477;
  --peri: #475787;
  --lav: #b9acd8;
  --snow: #e8e7ee;
  --ink: #1f2f5c;
  --serif: "Playfair Display", Georgia, serif;
  --sans: "Montserrat", system-ui, sans-serif;
  --u: min(calc(100vw / 1440), calc(100vh / 900));
  position: relative;
  height: 1040vh;
  width: 100%;
  background: #1d2f57;
  color: #fff;
  font-family: var(--sans);
  -webkit-font-smoothing: antialiased;
  z-index: 10;
}

#alpine-hero *, #alpine-hero *::before, #alpine-hero *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

#alpine-hero a { color: inherit; text-decoration: none; }
#alpine-hero button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; }

#alpine-hero .alpine-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  width: 100%;
  overflow: hidden;
}

#alpine-hero #stage {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: #24396b;
}

#alpine-hero .layer {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  will-change: transform, opacity;
  transform-origin: 50% 50%;
}

#alpine-hero .layer img {
  position: absolute;
  left: 50%;
  top: 50%;
  width: var(--iw, 100vw);
  height: var(--ih, 100vh);
  transform: translate(-50%, -50%);
  display: block;
  max-width: none;
}

#alpine-hero #flight {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  pointer-events: none;
}

#alpine-hero #shade {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(180deg, rgba(20, 32, 66, .38) 0%, rgba(20, 32, 66, 0) 28%, rgba(20, 32, 66, 0) 74%, rgba(20, 32, 66, .5) 100%);
}

#alpine-hero #trace {
  position: absolute;
  width: calc(3 * var(--u));
  margin-left: calc(-1.5 * var(--u));
  border-radius: 9px;
  transform-origin: 50% 100%;
  opacity: 0;
  pointer-events: none;
  background: linear-gradient(0deg, rgba(255, 226, 180, .25), #fff6e6 70%, #fff);
  box-shadow: 0 0 calc(10 * var(--u)) rgba(255, 214, 150, .9), 0 0 calc(26 * var(--u)) rgba(255, 196, 120, .55);
}

#alpine-hero #ui {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 5;
}

#alpine-hero #ui a, #alpine-hero #ui button {
  pointer-events: auto;
}

#alpine-hero .ld { opacity: 0; }
#alpine-hero.ready .ld { opacity: 1; }

#alpine-hero .hero {
  position: absolute;
  left: calc(62 * var(--u));
  top: calc(138 * var(--u));
}

#alpine-hero .eyebrow {
  font-family: var(--serif);
  font-weight: 400;
  font-size: calc(28 * var(--u));
  line-height: 1.1;
}

#alpine-hero .h1 {
  font-family: var(--serif);
  font-weight: 400;
  font-size: calc(95 * var(--u));
  line-height: .98;
  letter-spacing: .005em;
  margin-top: calc(4 * var(--u));
  white-space: nowrap;
}

#alpine-hero .dots {
  position: absolute;
  left: calc(22 * var(--u));
  top: calc(312 * var(--u));
  display: flex;
  flex-direction: column;
  gap: calc(19 * var(--u));
}

#alpine-hero .dots i {
  display: block;
  width: calc(10 * var(--u));
  height: calc(10 * var(--u));
  border-radius: 50%;
  background: rgba(232, 231, 238, .55);
}

#alpine-hero .dots i.on {
  background: #fff;
}

#alpine-hero a.explore {
  position: absolute;
  right: calc(124 * var(--u));
  bottom: calc(22 * var(--u));
  width: calc(232 * var(--u));
  height: calc(48 * var(--u));
  display: flex;
  align-items: center;
  justify-content: center;
  padding-left: .24em;
  border: 1.5px solid rgba(255, 255, 255, .85);
  font-size: calc(13 * var(--u));
  letter-spacing: .2em;
  font-weight: 500;
  white-space: nowrap;
}

#alpine-hero a.round {
  position: absolute;
  right: calc(55 * var(--u));
  bottom: calc(18 * var(--u));
  width: calc(54 * var(--u));
  height: calc(54 * var(--u));
  border-radius: 50%;
  background: var(--lav);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: calc(5 * var(--u));
  box-shadow: 0 0 calc(18 * var(--u)) rgba(185, 172, 216, .45);
}

#alpine-hero a.round i {
  display: block;
  width: calc(18 * var(--u));
  height: calc(2 * var(--u));
  background: var(--ink);
  border-radius: 2px;
}

#alpine-hero .rail {
  position: absolute;
  right: calc(72 * var(--u));
  top: calc(168 * var(--u));
  height: calc(520 * var(--u));
  width: 0;
}

#alpine-hero .rail .top {
  position: absolute;
  left: 50%;
  top: 0;
  transform: translateX(-50%);
  font-size: calc(17 * var(--u));
  font-weight: 600;
  letter-spacing: .04em;
}

#alpine-hero .rail .line {
  position: absolute;
  left: 50%;
  top: calc(30 * var(--u));
  bottom: 0;
  width: 1.5px;
  transform: translateX(-50%);
  background: rgba(255, 255, 255, .8);
}

#alpine-hero .rail .word {
  position: absolute;
  left: 50%;
  top: calc(178 * var(--u));
  transform: translate(-50%, -50%) rotate(-90deg);
  font-size: calc(14 * var(--u));
  font-weight: 600;
  letter-spacing: .2em;
  padding: 0 calc(8 * var(--u));
  white-space: nowrap;
}

#alpine-hero .rail .dot {
  position: absolute;
  left: 50%;
  top: calc(267 * var(--u));
  width: calc(16 * var(--u));
  height: calc(16 * var(--u));
  border-radius: 50%;
  transform: translate(-50%, -50%);
  background: #fff;
  box-shadow: 0 0 0 calc(4 * var(--u)) rgba(185, 172, 216, .55), 0 0 calc(16 * var(--u)) rgba(255, 255, 255, .8);
}

#alpine-hero .rail .lab {
  position: absolute;
  right: calc(26 * var(--u));
  top: calc(267 * var(--u));
  transform: translateY(-50%);
  height: calc(24 * var(--u));
  width: calc(140 * var(--u));
  overflow: hidden;
  text-align: right;
}

#alpine-hero .rail .lab span {
  position: absolute;
  right: 0;
  top: 0;
  font-size: calc(19 * var(--u));
  font-weight: 600;
  line-height: calc(24 * var(--u));
  white-space: nowrap;
  transition: transform .45s cubic-bezier(.2, .8, .2, 1), opacity .45s;
}

#alpine-hero .rail .lab span.small {
  font-size: calc(12 * var(--u));
  letter-spacing: .2em;
}

#alpine-hero .rail .stat {
  position: absolute;
  right: calc(24 * var(--u));
  top: calc(330 * var(--u));
  text-align: right;
  font-family: var(--serif);
  font-size: calc(22 * var(--u));
  line-height: 1.1;
  white-space: nowrap;
  opacity: 0;
  transform: translateX(calc(10 * var(--u)));
  transition: opacity .5s, transform .5s;
}

#alpine-hero .rail .stat.show {
  opacity: 1;
  transform: none;
}

#alpine-hero .rail .stat small {
  display: block;
  font-family: var(--sans);
  font-size: calc(10 * var(--u));
  letter-spacing: .24em;
  margin-top: calc(3 * var(--u));
  opacity: .85;
}

#alpine-hero .counter {
  position: absolute;
  left: calc(64 * var(--u));
  bottom: calc(16 * var(--u));
  line-height: 1;
}

#alpine-hero .counter .sm {
  position: relative;
  font-size: calc(14 * var(--u));
  letter-spacing: .2em;
  font-weight: 500;
  height: calc(17 * var(--u));
  width: calc(180 * var(--u));
  overflow: hidden;
}

#alpine-hero .counter .sm span {
  position: absolute;
  left: 0;
  top: 0;
  white-space: nowrap;
  transition: transform .28s cubic-bezier(.2, .8, .2, 1), opacity .28s;
}

#alpine-hero .counter .big {
  display: flex;
  align-items: flex-end;
  gap: calc(12 * var(--u));
  height: 0;
  overflow: hidden;
  opacity: 0;
  transition: height .55s cubic-bezier(.2, .8, .2, 1), opacity .45s, margin .55s;
}

#alpine-hero .counter.big-on .big {
  height: calc(42 * var(--u));
  opacity: 1;
  margin-top: calc(8 * var(--u));
}

#alpine-hero .counter .bigword {
  position: relative;
  font-size: calc(34 * var(--u));
  font-weight: 300;
  letter-spacing: .06em;
  height: calc(38 * var(--u));
  min-width: calc(250 * var(--u));
  overflow: hidden;
}

#alpine-hero .counter .bigword span {
  position: absolute;
  left: 0;
  bottom: 0;
  white-space: nowrap;
  transition: transform .28s cubic-bezier(.2, .8, .2, 1), opacity .28s;
}

#alpine-hero .counter .num {
  position: relative;
  font-size: calc(40 * var(--u));
  font-weight: 400;
  width: calc(62 * var(--u));
  height: calc(42 * var(--u));
  overflow: hidden;
}

#alpine-hero .counter .num span {
  position: absolute;
  left: 0;
  bottom: 0;
  white-space: nowrap;
  transition: transform .28s cubic-bezier(.2, .8, .2, 1), opacity .28s;
}

#alpine-hero .info {
  position: absolute;
  right: calc(130 * var(--u));
  bottom: calc(36 * var(--u));
  font-size: calc(12 * var(--u));
  letter-spacing: .22em;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: calc(10 * var(--u));
  opacity: 0;
  transition: opacity .5s;
}

#alpine-hero .info.show { opacity: 1; }

#alpine-hero .info svg {
  width: calc(10 * var(--u));
  height: calc(14 * var(--u));
  display: block;
}

#alpine-hero .dashes {
  position: absolute;
  left: 50%;
  bottom: calc(40 * var(--u));
  transform: translateX(-50%);
  display: flex;
  gap: calc(8 * var(--u));
  opacity: 0;
  transition: opacity .5s;
}

#alpine-hero .dashes.show { opacity: 1; }

#alpine-hero .dashes i {
  display: block;
  width: calc(26 * var(--u));
  height: 2px;
  background: rgba(255, 255, 255, .35);
  transition: background .4s, width .4s;
}

#alpine-hero .dashes i.on {
  background: #fff;
  width: calc(40 * var(--u));
}

#alpine-hero .resi {
  position: absolute;
  left: 50%;
  bottom: calc(66 * var(--u));
  transform: translateX(-50%);
  font-size: calc(12 * var(--u));
  letter-spacing: .24em;
  font-weight: 600;
  white-space: nowrap;
  opacity: 0;
  transition: opacity .5s;
}

#alpine-hero .resi.show { opacity: 1; }

#alpine-hero .tl {
  position: absolute;
  left: calc(330 * var(--u));
  right: calc(400 * var(--u));
  bottom: calc(30 * var(--u));
  height: calc(30 * var(--u));
  opacity: 0;
  transition: opacity .5s;
}

#alpine-hero .tl.show { opacity: 1; }

#alpine-hero .tl .ln {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(9 * var(--u));
  height: 1px;
  background: rgba(255, 255, 255, .55);
}

#alpine-hero .tl .tk {
  position: absolute;
  top: calc(5 * var(--u));
  width: 1px;
  height: calc(9 * var(--u));
  background: rgba(255, 255, 255, .7);
}

#alpine-hero .tl .tt {
  position: absolute;
  top: calc(17 * var(--u));
  transform: translateX(-50%);
  font-size: calc(10 * var(--u));
  letter-spacing: .1em;
  opacity: .8;
  white-space: nowrap;
}

#alpine-hero #scrub {
  position: absolute;
  top: calc(9 * var(--u));
  width: calc(10 * var(--u));
  height: calc(10 * var(--u));
  border-radius: 50%;
  transform: translate(-50%, -50%);
  background: var(--lav);
  box-shadow: 0 0 calc(10 * var(--u)) rgba(185, 172, 216, .9);
}

#alpine-hero #now {
  position: absolute;
  bottom: calc(22 * var(--u));
  transform: translateX(-50%);
  font-size: calc(11 * var(--u));
  letter-spacing: .14em;
  font-weight: 600;
  white-space: nowrap;
}

#alpine-hero .tag {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform: translate(-50%, -100%);
  opacity: 0;
  transition: opacity .45s;
}

#alpine-hero .tag.show { opacity: 1; }

#alpine-hero .tag span {
  background: rgba(22, 32, 66, .55);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  border: 1px solid rgba(255, 255, 255, .35);
  padding: calc(6 * var(--u)) calc(11 * var(--u));
  font-size: calc(11 * var(--u));
  letter-spacing: .2em;
  font-weight: 600;
  white-space: nowrap;
  transform: translateY(calc(8 * var(--u))) scale(.92);
  transition: transform .5s cubic-bezier(.2, .9, .25, 1.25);
}

#alpine-hero .tag.show span {
  transform: none;
}

#alpine-hero .tag i {
  display: block;
  width: 1px;
  height: 0;
  background: rgba(255, 255, 255, .8);
  transition: height .45s .1s cubic-bezier(.2, .8, .2, 1);
}

#alpine-hero .tag.show i {
  height: calc(44 * var(--u));
}

#alpine-hero .tag b {
  display: block;
  width: calc(7 * var(--u));
  height: calc(7 * var(--u));
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 calc(8 * var(--u)) rgba(255, 255, 255, .9);
  transform: scale(0);
  transition: transform .35s .3s;
}

#alpine-hero .tag.show b {
  transform: scale(1);
}

#alpine-hero .fin {
  position: absolute;
  left: calc(62 * var(--u));
  top: calc(138 * var(--u));
  pointer-events: none;
}

#alpine-hero #finale.fin-on .fin,
#alpine-hero #finale.fin-on .fcta {
  pointer-events: auto;
}

#alpine-hero .fin .h1 {
  white-space: normal;
  line-height: 1;
}

#alpine-hero .fin p {
  font-size: calc(15 * var(--u));
  margin-top: calc(16 * var(--u));
  color: rgba(255, 255, 255, .9);
  max-width: calc(460 * var(--u));
  line-height: 1.55;
}

#alpine-hero .fin a.pv {
  display: inline-block;
  margin-top: calc(14 * var(--u));
  font-size: calc(12 * var(--u));
  letter-spacing: .24em;
  font-weight: 600;
  border-bottom: 1px solid rgba(255, 255, 255, .6);
  padding-bottom: calc(5 * var(--u));
}

#alpine-hero .fcta {
  position: absolute;
  right: calc(124 * var(--u));
  bottom: calc(22 * var(--u));
  display: flex;
  gap: calc(12 * var(--u));
  pointer-events: none;
}

#alpine-hero .fcta a {
  height: calc(48 * var(--u));
  padding: 0 calc(26 * var(--u));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: calc(13 * var(--u));
  letter-spacing: .22em;
  font-weight: 600;
  white-space: nowrap;
}

#alpine-hero .fcta a.solid {
  background: var(--lav);
  color: var(--ink);
}

#alpine-hero .fcta a.ghost {
  border: 1.5px solid rgba(255, 255, 255, .85);
}

#alpine-hero .fx {
  opacity: 0;
  filter: blur(10px);
  transform: translateY(calc(26 * var(--u)));
  transition: opacity .7s cubic-bezier(.2, .8, .2, 1), filter .7s cubic-bezier(.2, .8, .2, 1), transform .7s cubic-bezier(.2, .8, .2, 1);
}

#alpine-hero #finale.fin-on .fx {
  opacity: 1;
  filter: blur(0);
  transform: none;
}

#alpine-hero #finale.fin-on .fin > :nth-child(2) { transition-delay: .08s; }
#alpine-hero #finale.fin-on .fin > :nth-child(3) { transition-delay: .16s; }
#alpine-hero #finale.fin-on .fin > :nth-child(4) { transition-delay: .24s; }
#alpine-hero #finale.fin-on .fcta { transition-delay: .32s; }

@media (max-width: 820px), (orientation: portrait) and (max-width: 1024px) {
  #alpine-hero {
    --m: min(calc(100vw / 390), calc(100vh / 760));
  }
  #alpine-hero .dots { display: none; }
  #alpine-hero .hero, #alpine-hero .fin {
    left: calc(20 * var(--m));
    right: calc(20 * var(--m));
    top: calc(112 * var(--m));
  }
  #alpine-hero .eyebrow { font-size: calc(19 * var(--m)); }
  #alpine-hero .h1 {
    font-size: calc(46 * var(--m));
    white-space: normal;
    line-height: 1.02;
  }
  #alpine-hero .fin p {
    font-size: calc(13 * var(--m));
    max-width: none;
    margin-top: calc(10 * var(--m));
  }
  #alpine-hero .fin a.pv { font-size: calc(11 * var(--m)); }
  #alpine-hero a.explore {
    left: calc(20 * var(--m));
    right: auto;
    top: calc(252 * var(--m));
    bottom: auto;
    width: calc(214 * var(--m));
    height: calc(42 * var(--m));
    font-size: calc(11 * var(--m));
  }
  #alpine-hero a.round {
    right: calc(20 * var(--m));
    bottom: calc(20 * var(--m));
    width: calc(46 * var(--m));
    height: calc(46 * var(--m));
    gap: calc(4 * var(--m));
  }
  #alpine-hero a.round i { width: calc(16 * var(--m)); }
  #alpine-hero .rail {
    right: calc(24 * var(--m));
    top: auto;
    bottom: calc(150 * var(--m));
    height: calc(300 * var(--m));
  }
  #alpine-hero .rail .top { font-size: calc(13 * var(--m)); }
  #alpine-hero .rail .line { top: calc(22 * var(--m)); }
  #alpine-hero .rail .word { top: calc(100 * var(--m)); font-size: calc(11 * var(--m)); }
  #alpine-hero .rail .dot { top: calc(180 * var(--m)); width: calc(12 * var(--m)); height: calc(12 * var(--m)); }
  #alpine-hero .rail .lab {
    top: calc(180 * var(--m));
    right: calc(18 * var(--m));
    height: calc(20 * var(--m));
  }
  #alpine-hero .rail .lab span { font-size: calc(14 * var(--m)); line-height: calc(20 * var(--m)); }
  #alpine-hero .rail .lab span.small { font-size: calc(10 * var(--m)); }
  #alpine-hero .rail .stat { top: calc(220 * var(--m)); font-size: calc(17 * var(--m)); }
  #alpine-hero .rail .stat small { font-size: calc(9 * var(--m)); }
  #alpine-hero .counter { left: calc(20 * var(--m)); bottom: calc(20 * var(--m)); }
  #alpine-hero .counter .sm { font-size: calc(11 * var(--m)); height: calc(14 * var(--m)); }
  #alpine-hero .counter.big-on .big { height: calc(32 * var(--m)); margin-top: calc(6 * var(--m)); }
  #alpine-hero .counter .bigword { font-size: calc(24 * var(--m)); height: calc(28 * var(--m)); min-width: calc(170 * var(--m)); }
  #alpine-hero .counter .num { width: calc(46 * var(--m)); height: calc(32 * var(--m)); font-size: calc(30 * var(--m)); }
  #alpine-hero .info { right: calc(20 * var(--m)); bottom: calc(80 * var(--m)); font-size: calc(10 * var(--m)); gap: calc(6 * var(--m)); }
  #alpine-hero .info svg { width: calc(8 * var(--m)); height: calc(11 * var(--m)); }
  #alpine-hero .dashes { bottom: calc(132 * var(--m)); }
  #alpine-hero .dashes i { width: calc(18 * var(--m)); }
  #alpine-hero .dashes i.on { width: calc(28 * var(--m)); }
  #alpine-hero .tag span { font-size: calc(9 * var(--m)); padding: calc(5 * var(--m)) calc(8 * var(--m)); }
  #alpine-hero .tag.show i { height: calc(30 * var(--m)); }
  #alpine-hero .tag b { width: calc(6 * var(--m)); height: calc(6 * var(--m)); }
  #alpine-hero .resi { bottom: calc(188 * var(--m)); font-size: calc(10 * var(--m)); }
  #alpine-hero .tl { left: calc(20 * var(--m)); right: calc(20 * var(--m)); bottom: calc(116 * var(--m)); }
  #alpine-hero .tl .tt { font-size: calc(9 * var(--m)); }
  #alpine-hero #now { font-size: calc(10 * var(--m)); }
  #alpine-hero .fcta {
    left: calc(20 * var(--m));
    right: auto;
    top: calc(330 * var(--m));
    bottom: auto;
    flex-wrap: wrap;
  }
  #alpine-hero .fcta a {
    height: calc(40 * var(--m));
    padding: 0 calc(14 * var(--m));
    font-size: calc(10 * var(--m));
  }
  #alpine-hero #trace {
    width: calc(3 * var(--m));
    margin-left: calc(-1.5 * var(--m));
  }
}

@media (prefers-reduced-motion: reduce) {
  #alpine-hero * {
    transition-duration: 0s !important;
    transition-delay: 0s !important;
  }
}
`;

export default function HeroSection() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const stage = root.querySelector('#stage');
    const layers = Array.from(root.querySelectorAll('.layer'));
    const canvas = root.querySelector('#flight');
    const ctx = canvas.getContext('2d');
    const trace = root.querySelector('#trace');

    const heroEl = root.querySelector('.hero');
    const heroIn = root.querySelector('#heroIn');
    const dotsEl = root.querySelector('.dots');
    const exploreEl = root.querySelector('.explore');
    const railEl = root.querySelector('#rail');
    const roundEl = root.querySelector('.round');

    const railLab = root.querySelector('#railLab');
    const statEl = root.querySelector('#stat');
    const counterEl = root.querySelector('#counter');
    const cSm = root.querySelector('#cSm');
    const cWord = root.querySelector('#cWord');
    const cNum = root.querySelector('#cNum');
    const infoEl = root.querySelector('#info');
    const infoT = root.querySelector('#infoT');
    const dashesEl = root.querySelector('#dashes');
    const dashBars = Array.from(dashesEl.querySelectorAll('i'));
    const resiEl = root.querySelector('#resi');
    const tlEl = root.querySelector('#tl');
    const scrubEl = root.querySelector('#scrub');
    const nowEl = root.querySelector('#now');
    const finaleEl = root.querySelector('#finale');
    const tagEls = Array.from(root.querySelectorAll('.tag'));

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmall = () =>
      window.matchMedia('(max-width: 820px), (orientation: portrait) and (max-width: 1024px)').matches;

    let W = window.innerWidth;
    let H = window.innerHeight;
    let iw = W;
    let ih = H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const updateCoverSize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (W / H > IMG_AR) {
        iw = Math.ceil(W);
        ih = Math.ceil(W / IMG_AR);
      } else {
        ih = Math.ceil(H);
        iw = Math.ceil(H * IMG_AR);
      }
      stage.style.setProperty('--iw', `${iw}px`);
      stage.style.setProperty('--ih', `${ih}px`);
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
      }
    };

    updateCoverSize();

    // Roller helper
    const roll = (slot, text, dir, extraClass = '') => {
      if (slot.dataset.val === text && slot.dataset.cls === extraClass) return;
      slot.dataset.val = text;
      slot.dataset.cls = extraClass;

      const prev = slot.querySelector('span:last-child');
      const next = document.createElement('span');
      if (extraClass) next.className = extraClass;
      next.textContent = text;

      if (reducedMotion) {
        slot.innerHTML = '';
        slot.appendChild(next);
        return;
      }

      const enterFrom = dir >= 0 ? '100%' : '-100%';
      const exitTo = dir >= 0 ? '-100%' : '100%';

      next.style.transform = `translateY(${enterFrom})`;
      next.style.opacity = '0';
      slot.appendChild(next);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          next.style.transform = 'none';
          next.style.opacity = '1';
          if (prev) {
            prev.style.transform = `translateY(${exitTo})`;
            prev.style.opacity = '0';
            setTimeout(() => {
              if (prev.parentNode === slot) prev.remove();
            }, 320);
          }
        });
      });
    };

    // Load entrance (once)
    let introPlayed = false;
    let introAt = performance.now();

    const triggerIntro = () => {
      if (introPlayed) return;
      introPlayed = true;
      introAt = performance.now();
      root.classList.add('ready');

      if (reducedMotion) return;

      const items = [
        [heroIn, 180, 28, true],
        [railEl, 350, 0, false],
        [counterEl, 550, 16, false],
        [roundEl, 600, 16, false],
      ];

      items.forEach(([el, delay, y, blur]) => {
        if (!el || !el.animate) return;
        const from = {
          opacity: 0,
          transform: y ? `translateY(${y}px)` : 'none',
          ...(blur ? { filter: 'blur(10px)' } : {}),
        };
        const to = {
          opacity: 1,
          transform: 'none',
          ...(blur ? { filter: 'blur(0px)' } : {}),
        };
        el.animate([from, to], {
          duration: 1000,
          delay,
          easing: 'cubic-bezier(.2,.8,.2,1)',
          fill: 'backwards',
        });
      });
    };

    const heroImg = layers[0]?.querySelector('img');
    const failsafe1 = setTimeout(triggerIntro, 2500);
    const failsafe2 = setTimeout(triggerIntro, 4000);
    if (heroImg) {
      if (heroImg.complete && heroImg.naturalWidth > 0) {
        triggerIntro();
      } else if (heroImg.decode) {
        heroImg.decode().then(triggerIntro).catch(() => {});
      } else {
        heroImg.addEventListener('load', triggerIntro, { once: true });
      }
    }

    // Flight clip workers & frame cache
    const maxCache = isSmall() ? 40 : 70;
    const clipState = CLIPS.map(() => ({ blobs: [], avail: 0, total: 106, done: false }));
    const bitmapCache = new Map();
    const inFlightBitmap = new Set();
    let lastDrawnBitmap = null;
    let lastDrawnKey = '';
    let lastCanvasW = 0;
    let lastCanvasH = 0;

    const evictCacheIfNeeded = () => {
      while (bitmapCache.size > maxCache) {
        const oldestKey = bitmapCache.keys().next().value;
        const bmp = bitmapCache.get(oldestKey);
        bitmapCache.delete(oldestKey);
        if (bmp && bmp.close) bmp.close();
      }
    };

    const touchBitmap = (key) => {
      const bmp = bitmapCache.get(key);
      if (!bmp) return null;
      bitmapCache.delete(key);
      bitmapCache.set(key, bmp);
      return bmp;
    };

    const requestBitmap = (c, f) => {
      const key = `${c}:${f}`;
      if (bitmapCache.has(key) || inFlightBitmap.has(key)) return;
      if (inFlightBitmap.size >= 6) return;
      const blob = clipState[c]?.blobs[f];
      if (!blob) return;

      inFlightBitmap.add(key);
      createImageBitmap(blob)
        .then((bmp) => {
          inFlightBitmap.delete(key);
          bitmapCache.set(key, bmp);
          evictCacheIfNeeded();
        })
        .catch(() => {
          inFlightBitmap.delete(key);
        });
    };

    const drawBitmap = (bmp, key) => {
      if (!bmp) return;
      if (key === lastDrawnKey && lastCanvasW === canvas.width && lastCanvasH === canvas.height) return;
      lastDrawnKey = key;
      lastDrawnBitmap = bmp;
      lastCanvasW = canvas.width;
      lastCanvasH = canvas.height;

      const cw = canvas.width;
      const ch = canvas.height;
      const s = Math.max(cw / bmp.width, ch / bmp.height);
      const dw = bmp.width * s;
      const dh = bmp.height * s;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(bmp, dx, dy, dw, dh);
    };

    let demuxWorker = null;
    const encWorkers = [];
    const workerUrls = [];

    if (typeof Worker !== 'undefined' && typeof VideoDecoder !== 'undefined' && typeof OffscreenCanvas !== 'undefined') {
      const shortSide = Math.min(window.innerWidth, window.innerHeight);
      const encW = shortSide < 820 ? 1280 : 1600;
      const encH = shortSide < 820 ? 720 : 900;

      const encCode = `
        const oc = new OffscreenCanvas(${encW}, ${encH});
        const octx = oc.getContext('2d');
        self.onmessage = async (e) => {
          const { c, f, bmp } = e.data;
          try {
            octx.drawImage(bmp, 0, 0, ${encW}, ${encH});
            bmp.close();
            const blob = await oc.convertToBlob({ type: 'image/jpeg', quality: 0.88 });
            self.postMessage({ c, f, blob });
          } catch (err) {
            try { bmp.close(); } catch (_) {}
            self.postMessage({ c, f, blob: null });
          }
        };
      `;
      const encUrl = URL.createObjectURL(new Blob([encCode], { type: 'application/javascript' }));
      workerUrls.push(encUrl);

      let pendingEnc = 0;
      const pendingFrames = [];

      for (let i = 0; i < 3; i++) {
        const w = new Worker(encUrl);
        w.onmessage = (e) => {
          pendingEnc = Math.max(0, pendingEnc - 1);
          const { c, f, blob } = e.data;
          if (blob) {
            clipState[c].blobs[f] = blob;
            while (clipState[c].avail < clipState[c].blobs.length && clipState[c].blobs[clipState[c].avail]) {
              clipState[c].avail++;
            }
          }
          pumpEncoders();
        };
        encWorkers.push(w);
      }

      let encRR = 0;
      const pumpEncoders = () => {
        while (pendingEnc < 16 && pendingFrames.length > 0) {
          const item = pendingFrames.shift();
          pendingEnc++;
          const w = encWorkers[encRR % encWorkers.length];
          encRR++;
          w.postMessage(item, [item.bmp]);
        }
        if (demuxWorker && pendingFrames.length < 8) {
          demuxWorker.postMessage({ type: 'resume' });
        }
      };

      const demuxCode = `
        importScripts('https://unpkg.com/mp4box@0.5.2/dist/mp4box.all.min.js');
        let paused = false;
        self.onmessage = async (e) => {
          if (e.data.type === 'resume') { paused = false; return; }
          if (e.data.type === 'load') {
            for (const item of e.data.batch) {
              await decodeClip(item.c, item.url);
            }
            self.postMessage({ type: 'batchDone', batchId: e.data.batchId });
          }
        };

        async function decodeClip(c, url) {
          try {
            const res = await fetch(url, { mode: 'cors' });
            const buf = await res.arrayBuffer();
            buf.fileStart = 0;

            await new Promise((resolve) => {
              const mp4 = MP4Box.createFile();
              let trackId = null;
              let frameIdx = 0;
              let expected = 0;
              let samplesDone = false;

              const decoder = new VideoDecoder({
                output: async (frame) => {
                  const idx = frameIdx++;
                  try {
                    const bmp = await createImageBitmap(frame);
                    self.postMessage({ type: 'frame', c, f: idx, bmp }, [bmp]);
                  } catch (_) {}
                  frame.close();
                  if (samplesDone && frameIdx >= expected) resolve();
                },
                error: () => resolve(),
              });

              mp4.onReady = (info) => {
                const track = info.videoTracks[0];
                if (!track) { resolve(); return; }
                trackId = track.id;
                expected = track.nb_samples;
                self.postMessage({ type: 'meta', c, total: expected });

                let description;
                try {
                  const trak = mp4.getTrackById(trackId);
                  const entry = trak.mdia.minf.stbl.stsd.entries[0];
                  const box = entry.avcC || entry.hvcC || entry.vpcC || entry.av1C;
                  if (box) {
                    const stream = new DataStream(undefined, 0, DataStream.BIG_ENDIAN);
                    box.write(stream);
                    description = new Uint8Array(stream.buffer, 8);
                  }
                } catch (_) {}

                decoder.configure({
                  codec: track.codec,
                  codedWidth: track.track_width,
                  codedHeight: track.track_height,
                  ...(description ? { description } : {}),
                });

                mp4.setExtractionOptions(trackId, null, { nbSamples: 100000 });
                mp4.start();
              };

              mp4.onSamples = async (_id, _user, samples) => {
                for (let i = 0; i < samples.length; i++) {
                  const s = samples[i];
                  while (decoder.decodeQueueSize >= 6 || paused) {
                    await new Promise((r) => setTimeout(r, 12));
                  }
                  decoder.decode(new EncodedVideoChunk({
                    type: s.is_sync ? 'key' : 'delta',
                    timestamp: (s.cts * 1e6) / s.timescale,
                    duration: (s.duration * 1e6) / s.timescale,
                    data: s.data,
                  }));
                }
                samplesDone = true;
                await decoder.flush().catch(() => {});
                resolve();
              };

              mp4.onError = () => resolve();
              mp4.appendBuffer(buf);
              mp4.flush();
            });
          } catch (_) {}
          self.postMessage({ type: 'clipDone', c });
        }
      `;

      const demuxUrl = URL.createObjectURL(new Blob([demuxCode], { type: 'application/javascript' }));
      workerUrls.push(demuxUrl);
      demuxWorker = new Worker(demuxUrl);

      const batches = [
        [
          { c: 0, url: CDN + CLIPS[0] },
          { c: 1, url: CDN + CLIPS[1] },
        ],
        [
          { c: 2, url: CDN + CLIPS[2] },
          { c: 3, url: CDN + CLIPS[3] },
        ],
        [{ c: 4, url: CDN + CLIPS[4] }],
      ];
      let batchIdx = 0;

      demuxWorker.onmessage = (e) => {
        const msg = e.data;
        if (msg.type === 'meta') {
          clipState[msg.c].total = msg.total;
        } else if (msg.type === 'frame') {
          pendingFrames.push({ c: msg.c, f: msg.f, bmp: msg.bmp });
          pumpEncoders();
        } else if (msg.type === 'clipDone') {
          clipState[msg.c].done = true;
        } else if (msg.type === 'batchDone') {
          batchIdx++;
          if (batchIdx < batches.length) {
            demuxWorker.postMessage({ type: 'load', batchId: batchIdx, batch: batches[batchIdx] });
          }
        }
      };

      demuxWorker.postMessage({ type: 'load', batchId: 0, batch: batches[0] });
    }

    const evalKeys = (keys, t) => {
      if (t <= keys[0][0]) {
        const k0 = keys[0];
        return [k0[0] === 0 ? k0[1] : 0, k0[2], k0[3], k0[4]];
      }
      const last = keys[keys.length - 1];
      if (t >= last[0]) {
        return [last[0] === T_END ? last[1] : 0, last[2], last[3], last[4]];
      }
      for (let i = 0; i < keys.length - 1; i++) {
        const a = keys[i];
        const b = keys[i + 1];
        if (t >= a[0] && t <= b[0]) {
          const u = ease((t - a[0]) / (b[0] - a[0]));
          return [
            a[1] + (b[1] - a[1]) * u,
            a[2] + (b[2] - a[2]) * u,
            a[3] + (b[3] - a[3]) * u,
            a[4] + (b[4] - a[4]) * u,
          ];
        }
      }
      return [0, 1, 0, 0];
    };

    const getScrollTarget = () => {
      const maxScroll = Math.max(1, root.offsetHeight - window.innerHeight);
      const scrolled = clamp(window.scrollY - root.offsetTop, 0, maxScroll);
      return clamp((scrolled / (maxScroll * 0.96)) * T_END, 0, T_END);
    };

    let cur = getScrollTarget();
    let target = cur;
    let prevCur = cur;
    let shownClip = -1;
    const layerState = STILL_KEYS.map(() => [0, 1, 0, 0]);

    const render = (t, now) => {
      const dir = t >= prevCur ? 1 : -1;
      prevCur = t;

      // 1. Stills
      for (let k = 0; k < layers.length; k++) {
        const [op, sc, rawPanX, rawPanY] = evalKeys(STILL_KEYS[k], t);
        let panX = rawPanX;
        let panY = rawPanY;

        if (k === 6 && (iw * sc) / W > 1.3) {
          const f = W / H < 0.6 ? 0.7 : 0.645;
          panX += ((0.5 - f) * iw * sc) / W;
        }

        const maxPanX = Math.max(0, (iw * sc - W) / 2 / W);
        const maxPanY = Math.max(0, (ih * sc - H) / 2 / H);
        panX = clamp(panX, -maxPanX, maxPanX);
        panY = clamp(panY, -maxPanY, maxPanY);

        layerState[k] = [op, sc, panX, panY];

        const el = layers[k];
        el.style.opacity = op.toFixed(4);
        el.style.visibility = op <= 0.001 ? 'hidden' : 'visible';
        el.style.transform = `translate(${(panX * W).toFixed(2)}px, ${(panY * H).toFixed(2)}px) scale(${sc.toFixed(4)})`;
      }

      // 2. Flight canvas
      let canvasOp = 0;
      let activeClip = -1;
      let activeFrame = 0;

      if (t >= 1.2 && t < 9.3) {
        canvasOp = t <= 9.0 ? 1 : clamp(1 - (t - 9.0) / 0.3, 0, 1);
        for (let c = 0; c < CLIP_SPANS.length; c++) {
          const [s, e] = CLIP_SPANS[c];
          const nextStart = c < CLIP_SPANS.length - 1 ? CLIP_SPANS[c + 1][0] : 9.3;
          if (t >= s && t < nextStart) {
            activeClip = c;
            const n = clipState[c].total || 106;
            const p = clamp((t - s) / (e - s), 0, 1);
            activeFrame = Math.round(p * (n - 1));
            break;
          }
        }
      }

      const flightOn = canvasOp === 1;
      let hasFrame = false;

      if (activeClip >= 0 && canvasOp > 0) {
        const st = clipState[activeClip];
        const targetP = clamp((target - CLIP_SPANS[activeClip][0]) / (CLIP_SPANS[activeClip][1] - CLIP_SPANS[activeClip][0]), 0, 1);
        const targetFrame = Math.round(targetP * ((st.total || 106) - 1));

        const lo = Math.max(0, Math.min(activeFrame, targetFrame));
        const hi = Math.min((st.total || 106) - 1, Math.max(activeFrame, targetFrame) + 12);
        for (let f = lo; f <= hi; f++) requestBitmap(activeClip, f);

        if (activeClip + 1 < CLIPS.length) {
          for (let f = 0; f < 8; f++) requestBitmap(activeClip + 1, f);
        }

        const exactKey = `${activeClip}:${activeFrame}`;
        let bmp = touchBitmap(exactKey);
        let drawKey = exactKey;

        if (!bmp) {
          for (let d = 1; d <= 5; d++) {
            const k1 = `${activeClip}:${activeFrame - d}`;
            const k2 = `${activeClip}:${activeFrame + d}`;
            if (bitmapCache.has(k1)) { bmp = touchBitmap(k1); drawKey = k1; break; }
            if (bitmapCache.has(k2)) { bmp = touchBitmap(k2); drawKey = k2; break; }
          }
        }

        if (bmp) {
          drawBitmap(bmp, drawKey);
          hasFrame = true;
          shownClip = activeClip;
        } else if (lastDrawnBitmap && shownClip === activeClip) {
          drawBitmap(lastDrawnBitmap, lastDrawnKey);
          hasFrame = true;
        }
      }

      canvas.style.opacity = hasFrame ? canvasOp.toFixed(4) : '0';

      // 3. Hero copy & entrance
      const hk = clamp((t - 1.2) / 0.45, 0, 1);
      heroEl.style.opacity = (1 - hk).toFixed(4);
      heroEl.style.filter = hk > 0 ? `blur(${(8 * hk).toFixed(2)}px)` : 'none';
      heroEl.style.transform = hk > 0 ? `translateY(${(-30 * hk).toFixed(2)}px)` : 'none';
      heroEl.style.pointerEvents = hk > 0.5 ? 'none' : 'auto';

      const ik = reducedMotion ? 1 : clamp((now - introAt - 450) / 900, 0, 1);
      const ie = 1 - Math.pow(1 - ik, 3);
      const dotOp = (1 - hk) * ie;
      const drift = (1 - ie) * 16;

      dotsEl.style.opacity = dotOp.toFixed(4);
      dotsEl.style.filter = hk > 0 ? `blur(${(8 * hk).toFixed(2)}px)` : 'none';
      dotsEl.style.transform = `translateY(${(drift - 30 * hk).toFixed(2)}px)`;

      exploreEl.style.opacity = dotOp.toFixed(4);
      exploreEl.style.filter = hk > 0 ? `blur(${(8 * hk).toFixed(2)}px)` : 'none';
      exploreEl.style.transform = `translateY(${(drift - 30 * hk).toFixed(2)}px)`;
      exploreEl.style.pointerEvents = hk > 0.5 ? 'none' : 'auto';

      // 4. Counter
      roll(cSm, t < 8.1 ? 'VALLEY LEVEL' : 'SUMMIT LEVEL', dir);
      counterEl.classList.toggle('big-on', t >= 1.7);

      if (t < 4.35) {
        roll(cWord, 'GROUND FLOOR', dir);
        cNum.style.opacity = '0';
        cNum.style.width = '0px';
      } else {
        roll(cWord, 'LEVEL', dir);
        cNum.style.opacity = '1';
        cNum.style.width = '';
        let lv = '01';
        if (t < 6.45) {
          for (let i = 0; i < LEVEL_STEPS.length; i++) {
            if (t >= LEVEL_STEPS[i][0]) lv = LEVEL_STEPS[i][1];
          }
        } else {
          const n = Math.min(48, 32 + Math.floor(((t - 6.45) / 1.05) * 16));
          lv = String(n).padStart(2, '0');
        }
        roll(cNum, lv, dir);
      }

      // 5. Info, dashes, rail, stat, resi
      infoEl.classList.toggle('show', t >= 1.7 && t < 9.25);
      infoT.textContent = t < 5.5 ? '24/7 SKI VALET' : '245 m² · 3 BEDROOMS';

      dashesEl.classList.toggle('show', t >= 1.7 && t < 5.55);
      const activeDash = t < 3.3 ? 0 : t < 4.35 ? 1 : t < 6.6 ? 2 : t < 8.1 ? 3 : 4;
      dashBars.forEach((b, idx) => b.classList.toggle('on', idx === activeDash));

      let rLab = '01';
      let rCls = '';
      if (t >= 1.7 && t < 9.25) {
        rCls = 'small';
        if (t < 3.4) rLab = 'ARRIVAL';
        else if (t < 4.35) rLab = 'LOUNGE';
        else if (t < 5.6) rLab = 'FACADE';
        else if (t < 6.9) rLab = 'RESIDENCE';
        else if (t < 8.3) rLab = 'PANORAMIC';
        else rLab = 'ROOFTOP';
      }
      roll(railLab, rLab, dir, rCls);

      statEl.classList.toggle('show', t >= 4.75 && t < 5.6);
      resiEl.classList.toggle('show', t >= 5.6 && t < 8.1);

      // 6. Timeline
      const tlShow = t >= 5.6 && t < 9.25;
      tlEl.classList.toggle('show', tlShow);
      if (tlShow) {
        const f = clamp((t - 5.6) / 3.65, 0, 1);
        const pct = `${(f * 100).toFixed(2)}%`;
        scrubEl.style.left = pct;
        nowEl.style.left = pct;
        const totalMins = 16 * 60 + Math.round(f * 270);
        const hh = String(Math.floor(totalMins / 60)).padStart(2, '0');
        const mm = String(totalMins % 60).padStart(2, '0');
        const phase = t < 7.0 ? 'GOLDEN HOUR' : t < 8.2 ? 'SUNSET' : 'DINING';
        nowEl.textContent = `${hh}:${mm} · ${phase}`;
      }

      // 7. Scene tags
      for (let i = 0; i < tagEls.length; i++) {
        const el = tagEls[i];
        const cfg = TAGS[i];
        const [, sc, panX, panY] = flightOn && cfg.k >= 1 && cfg.k <= 5
          ? [1, 1, 0, 0]
          : layerState[cfg.k];

        const x0 = (W - iw) / 2 + cfg.u * iw;
        const y0 = (H - ih) / 2 + cfg.v * ih;
        let x = W / 2 + (x0 - W / 2) * sc + panX * W;
        const y = H / 2 + (y0 - H / 2) * sc + panY * H;

        const tw = el.offsetWidth || 120;
        x = clamp(x, tw / 2 + 8, W - tw / 2 - 8);
        el.style.left = `${x.toFixed(1)}px`;
        el.style.top = `${y.toFixed(1)}px`;

        const layerOp = layerState[cfg.k][0];
        const inWin = t >= cfg.in && t <= cfg.out && (layerOp > 0.4 || (flightOn && hasFrame));
        el.classList.toggle('show', inWin);
      }

      // 8. Finale & light trace
      finaleEl.classList.toggle('fin-on', t >= 9.25);

      const [nOp, nSc, nPx, nPy] = layerState[6];
      if (nOp > 0.01) {
        const x0 = (W - iw) / 2 + 0.7715 * iw;
        const yTop0 = (H - ih) / 2 + 0.17 * ih;
        const yBot0 = (H - ih) / 2 + 0.875 * ih;
        const tx = W / 2 + (x0 - W / 2) * nSc + nPx * W;
        const tyTop = H / 2 + (yTop0 - H / 2) * nSc + nPy * H;
        const tyBot = H / 2 + (yBot0 - H / 2) * nSc + nPy * H;

        const tk = clamp((t - 9.5) / 0.5, 0, 1);
        trace.style.left = `${tx.toFixed(1)}px`;
        trace.style.top = `${tyTop.toFixed(1)}px`;
        trace.style.height = `${Math.max(0, tyBot - tyTop).toFixed(1)}px`;
        trace.style.transform = `scaleY(${ease(tk).toFixed(4)})`;
        trace.style.opacity = Math.min(1, 3 * tk).toFixed(4);
      } else {
        trace.style.opacity = '0';
      }
    };

    let rafId = 0;
    const tick = (now) => {
      target = getScrollTarget();
      if (reducedMotion || Math.abs(target - cur) < 0.0005) {
        cur = target;
      } else {
        cur += (target - cur) * 0.085;
      }
      render(cur, now);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener('resize', updateCoverSize);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(failsafe1);
      clearTimeout(failsafe2);
      window.removeEventListener('resize', updateCoverSize);
      if (demuxWorker) demuxWorker.terminate();
      encWorkers.forEach((w) => w.terminate());
      workerUrls.forEach((u) => URL.revokeObjectURL(u));
      bitmapCache.forEach((bmp) => bmp && bmp.close && bmp.close());
      bitmapCache.clear();
    };
  }, []);

  return (
    <section id="alpine-hero" ref={rootRef} aria-label="Hero Section">
      <style dangerouslySetInnerHTML={{ __html: ALPINE_CSS }} />

      <div className="alpine-sticky">
        {/* Stage */}
        <div id="stage">
          {STILLS.map((file, k) => (
            <div key={k} className="layer" data-k={k}>
              <img src={stillUrl(file)} alt="" loading="eager" decoding="async" />
            </div>
          ))}
          <canvas id="flight" />
          <div id="trace" />
          <div id="shade" />
        </div>

        {/* UI */}
        <div id="ui">
          {/* Hero Copy */}
          <div className="hero">
            <div id="heroIn" className="ld">
              <div className="eyebrow">Upper Valley</div>
              <h1 className="h1">LIVE ABOVE THE PINES.</h1>
            </div>
          </div>

          {/* Dots */}
          <div className="dots" aria-hidden="true">
            <i />
            <i className="on" />
            <i />
          </div>

          {/* Explore CTA */}
          <a href="/portfolio" className="explore">EXPLORE THE CHALETS</a>

          {/* Round Button */}
          <a href="/get-estimate" className="round ld" aria-label="Floor plans">
            <i />
            <i />
            <i />
          </a>

          {/* Altitude Rail */}
          <div id="rail" className="rail ld">
            <div className="top">02</div>
            <div className="line" />
            <div className="word">ALTITUDE</div>
            <div className="dot" />
            <div id="railLab" className="lab">
              <span>01</span>
            </div>
            <div id="stat" className="stat">
              245 m²
              <small>INTERIOR</small>
            </div>
          </div>

          {/* Floor Counter */}
          <div id="counter" className="counter ld">
            <div id="cSm" className="sm">
              <span>VALLEY LEVEL</span>
            </div>
            <div className="big">
              <div id="cWord" className="bigword">
                <span>GROUND FLOOR</span>
              </div>
              <div id="cNum" className="num">
                <span>01</span>
              </div>
            </div>
          </div>

          {/* Info Caption */}
          <div id="info" className="info">
            <svg viewBox="0 0 10 14" fill="none" stroke="#fff" strokeWidth="2">
              <path d="M8 1L2 7l6 6" />
            </svg>
            <span id="infoT">24/7 SKI VALET</span>
          </div>

          {/* Dashes */}
          <div id="dashes" className="dashes" aria-hidden="true">
            <i className="on" />
            <i />
            <i />
            <i />
            <i />
          </div>

          {/* Residence Caption */}
          <div id="resi" className="resi">THREE-BEDROOM RESIDENCE</div>

          {/* Golden-Hour Timeline */}
          <div id="tl" className="tl">
            <div className="ln" />
            <div className="tk" style={{ left: '0%' }} />
            <div className="tt" style={{ left: '0%' }}>16:00</div>
            <div className="tk" style={{ left: '33.3%' }} />
            <div className="tt" style={{ left: '33.3%' }}>17:30</div>
            <div className="tk" style={{ left: '66.7%' }} />
            <div className="tt" style={{ left: '66.7%' }}>19:00</div>
            <div className="tk" style={{ left: '100%' }} />
            <div className="tt" style={{ left: '100%' }}>20:30</div>
            <div id="scrub" />
            <div id="now">16:00 · GOLDEN HOUR</div>
          </div>

          {/* Scene Tags */}
          {TAGS.map((tag) => (
            <div key={tag.text} className="tag">
              <span>{tag.text}</span>
              <i />
              <b />
            </div>
          ))}

          {/* Finale */}
          <div id="finale">
            <div className="fin">
              <div className="eyebrow fx">Summit Level</div>
              <h2 className="h1 fx">
                WAKE ABOVE
                <br />
                THE CLOUDS.
              </h2>
              <p className="fx">Forty-eight floors of timber, glass and alpine light.</p>
              <a href="/contact" className="pv fx">BOOK A PRIVATE VIEWING</a>
            </div>
            <div className="fcta fx">
              <a href="/portfolio" className="solid">EXPLORE THE CHALETS</a>
              <a href="/get-estimate" className="ghost">VIRTUAL TOUR</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
