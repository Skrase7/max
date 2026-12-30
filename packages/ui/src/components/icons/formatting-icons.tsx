import { svgProps } from "./svg-props"

export const BoldIcon = () => (
  <svg {...svgProps} strokeWidth={3}>
    <path d="M6 4h6a4 4 0 0 1 0 8H6z M6 12h7a4 4 0 0 1 0 8H6z" />
  </svg>
)

export const BulletListIcon = () => (
  <svg {...svgProps} strokeWidth={1.8}>
    <path d="M3 6h1 M3 12h1 M3 18h1" />
    <path d="M9 6h12 M9 12h12 M9 18h12" />
  </svg>
)

export const OrderedListIcon = () => (
  <svg {...svgProps} strokeWidth={1.8}>
    <path d="M3 5l2-1v6 M3 15a2 2 0 1 1 3 2l-3 3h4" />
    <path d="M10 7h11 M10 17h11" />
  </svg>
)

export const InlineCodeIcon = () => (
  <svg {...svgProps} strokeWidth={1.8}>
    <path d="M7 8l-4 4 4 4 M17 8l4 4-4 4 M14 5l-4 14" />
  </svg>
)

export const CodeBlockIcon = () => (
  <svg {...svgProps} strokeWidth={1.8}>
    <rect x="2" y="4" width="20" height="16" />
    <path d="M10 9l-3 3 3 3 M14 9l3 3-3 3" />
  </svg>
)
