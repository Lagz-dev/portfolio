import React from "react";

export default function HeroScene() {
  return (
    <div className="hero-scene" aria-hidden="true">
      <div className="hero-scene__halo hero-scene__halo--copper" />
      <div className="hero-scene__halo hero-scene__halo--ivory" />
      <svg className="hero-scene__graphic" viewBox="0 0 720 720" fill="none">
        <defs>
          <radialGradient id="hero-core-light">
            <stop offset="0" stopColor="#e2af88" stopOpacity="0.5" />
            <stop offset="0.48" stopColor="#b96743" stopOpacity="0.12" />
            <stop offset="1" stopColor="#b96743" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="hero-scene__orbit hero-scene__orbit--slow">
          <circle cx="360" cy="360" r="248" />
          <ellipse cx="360" cy="360" rx="309" ry="137" transform="rotate(-32 360 360)" />
          <ellipse cx="360" cy="360" rx="287" ry="188" transform="rotate(42 360 360)" />
          <path d="M126 247c52-88 151-146 263-146" />
        </g>
        <g className="hero-scene__orbit hero-scene__orbit--counter">
          <circle cx="360" cy="360" r="188" />
          <path d="M527 273c14 27 21 56 21 87M172 407c0 20 4 39 11 57" />
        </g>
        <circle className="hero-scene__core" cx="360" cy="360" r="145" fill="url(#hero-core-light)" />
        <circle className="hero-scene__point hero-scene__point--one" cx="160" cy="239" r="4" />
        <circle className="hero-scene__point hero-scene__point--two" cx="552" cy="456" r="3" />
        <path className="hero-scene__axis" d="M360 52v76m0 464v76M52 360h76m464 0h76" />
        <path className="hero-scene__crosshair" d="M352 360h16m-8-8v16" />
      </svg>
      <span className="hero-scene__coordinate hero-scene__coordinate--top">35° 11' 08.4&quot; S</span>
      <span className="hero-scene__coordinate hero-scene__coordinate--bottom">LG / CAMPO DE IDEIAS — 01</span>
    </div>
  );
}
