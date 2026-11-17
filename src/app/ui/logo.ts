import { Component, input } from '@angular/core';

/** The app's mark: a question in curly braces, "a question about code". Same drawing as favicon.svg. */
@Component({
  selector: 'app-logo',
  template: `<svg viewBox="0 0 64 64" aria-hidden="true">
    <rect width="64" height="64" rx="14" class="tile" />
    <g class="lines">
      <path
        class="brace left"
        d="M21 13c-5 0-7 2.5-7 7v5c0 3.5-2 6-5 7 3 1 5 3.5 5 7v5c0 4.5 2 7 7 7"
      />
      <path
        class="brace right"
        d="M43 13c5 0 7 2.5 7 7v5c0 3.5 2 6 5 7-3 1-5 3.5-5 7v5c0 4.5-2 7-7 7"
      />
      <g class="mark">
        <path d="M26 25.5c0-4 2.8-6.5 6.3-6.5 3.6 0 6.2 2.4 6.2 5.8 0 4.7-6.5 5.4-6.5 10.2v1" />
        <circle cx="32" cy="44.5" r="3.2" />
      </g>
    </g>
  </svg>`,
  styles: `
    :host {
      display: inline-block;
      width: 32px;
      height: 32px;
      flex: none;
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    .tile {
      fill: var(--brand);
    }
    .lines {
      fill: none;
      stroke: #fff;
      stroke-width: 5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    circle {
      fill: #fff;
      stroke: none;
    }
    .brace,
    .mark {
      transform-box: fill-box;
      transform-origin: center;
    }
    :host(.animated) .left {
      animation: open-left 1.6s ease-in-out infinite;
    }
    :host(.animated) .right {
      animation: open-right 1.6s ease-in-out infinite;
    }
    :host(.animated) .mark {
      animation: think 1.6s ease-in-out infinite;
    }
    @keyframes open-left {
      50% {
        transform: translateX(-3px);
      }
    }
    @keyframes open-right {
      50% {
        transform: translateX(3px);
      }
    }
    @keyframes think {
      50% {
        transform: translateY(-3px) rotate(-8deg);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      :host(.animated) * {
        animation: none !important;
      }
    }
  `,
  host: { '[class.animated]': 'animated()' },
})
export class Logo {
  /** Moves gently while something is loading. */
  readonly animated = input(false);
}
