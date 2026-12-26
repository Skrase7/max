import type { SVGProps } from "react"

const svgProps = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  width: "1em",
  height: "1em",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} satisfies SVGProps<SVGSVGElement>

// Workspace

export const SettingsIcon = (
  <svg {...svgProps} viewBox="0 0 16 16" strokeWidth="1.25">
    <g transform="translate(0 0.9)">
      <path d="M6.9 2.15h2.2l.35 1.4c.32.13.62.3.9.52l1.39-.42 1.1 1.9-1.04 1c.03.17.05.35.05.53s-.02.36-.05.53l1.04 1-1.1 1.9-1.39-.42c-.28.22-.58.4-.9.52l-.35 1.4H6.9l-.35-1.4a4.2 4.2 0 0 1-.9-.52l-1.39.42-1.1-1.9 1.04-1a3 3 0 0 1 0-1.06l-1.04-1 1.1-1.9 1.39.42c.28-.22.58-.4.9-.52l.35-1.4Z" />
      <circle cx="8" cy="7.08" r="1.65" />
    </g>
  </svg>
)

export const ChannelIcon = (
  <svg {...svgProps}>
    <path d="M10 3 7 21 M17 3l-3 18 M4 9h17 M3 15h17" />
  </svg>
)

export const PrivateChannelIcon = (
  <svg {...svgProps}>
    <rect x="5" y="10" width="14" height="11" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </svg>
)

export const DirectMessageIcon = (
  <svg {...svgProps}>
    <path d="M20 14a3 3 0 0 1-3 3H9l-6 4V6a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3Z" />
  </svg>
)

export const MembersIcon = (
  <svg {...svgProps}>
    <circle cx="9" cy="8" r="3" />
    <path d="M2 20v-1a7 7 0 0 1 14 0v1 M16 5a3 3 0 0 1 0 6 M18 14a6 6 0 0 1 4 6" />
  </svg>
)

export const SearchIcon = (
  <svg {...svgProps}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m16 16 5 5" />
  </svg>
)

export const NotificationsIcon = (
  <svg {...svgProps}>
    <path d="M4 17h16l-2-4V9a6 6 0 0 0-12 0v4Z M10 20a2.5 2.5 0 0 0 4 0" />
  </svg>
)

// Messages

export const SendIcon = (
  <svg {...svgProps}>
    <path d="m3 4 18 8-18 8 3-8Zm3 8h15" />
  </svg>
)

export const ThreadIcon = (
  <svg {...svgProps}>
    <path d="M16 11a2 2 0 0 1-2 2H8l-5 3V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2Z M8 17h7l5 4V10a2 2 0 0 0-2-2" />
  </svg>
)

export const MentionIcon = (
  <svg {...svgProps}>
    <circle cx="11" cy="12" r="3.5" />
    <path d="M14.5 8.5v5a2.5 2.5 0 0 0 5 0V12a8 8 0 1 0-4 7" />
  </svg>
)

export const AttachmentIcon = (
  <svg {...svgProps}>
    <path d="m8 13 7-7a2.5 2.5 0 0 1 3.5 3.5l-9 9a4 4 0 0 1-5.7-5.7l9-9a5.5 5.5 0 0 1 7.8 7.8L12 20" />
  </svg>
)

export const EmojiIcon = (
  <svg {...svgProps}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 9.5h.02 M15.5 9.5h.02 M8 14a4.5 4.5 0 0 0 8 0" />
  </svg>
)

export const PinIcon = (
  <svg {...svgProps}>
    <path d="m14 3 7 7-3 1-4 5-2-2-2-2-2-2 5-4Z M11 13l-7 7" />
  </svg>
)

export const LinkIcon = (
  <svg {...svgProps}>
    <path d="m10 14 4-4 M8 15l-1 1a3 3 0 0 1-4-4l4-4a4 4 0 0 1 6 0 M16 9l1-1a3 3 0 0 1 4 4l-4 4a4 4 0 0 1-6 0" />
  </svg>
)

// Board and tasks

export const BoardIcon = (
  <svg {...svgProps}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M9 4v16 M15 4v16" />
  </svg>
)

export const TaskIcon = (
  <svg {...svgProps}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
    <path d="m7.5 12 3 3 6-6" />
  </svg>
)

export const AssigneeIcon = (
  <svg {...svgProps}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21v-1a8 8 0 0 1 16 0v1" />
  </svg>
)

export const CalendarIcon = (
  <svg {...svgProps}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M7 3v4 M17 3v4 M3 10h18" />
  </svg>
)

export const LabelIcon = (
  <svg {...svgProps}>
    <path d="M3 4h8l10 10-7 7L3 10Z" />
    <circle cx="7.5" cy="7.5" r=".8" />
  </svg>
)

export const FilterIcon = (
  <svg {...svgProps}>
    <path d="M3 6h18 M6 12h12 M9 18h6" />
  </svg>
)

export const DragHandleIcon = (
  <svg {...svgProps}>
    <circle cx="9" cy="6" r="1.25" fill="currentColor" stroke="none" />
    <circle cx="15" cy="6" r="1.25" fill="currentColor" stroke="none" />
    <circle cx="9" cy="12" r="1.25" fill="currentColor" stroke="none" />
    <circle cx="15" cy="12" r="1.25" fill="currentColor" stroke="none" />
    <circle cx="9" cy="18" r="1.25" fill="currentColor" stroke="none" />
    <circle cx="15" cy="18" r="1.25" fill="currentColor" stroke="none" />
  </svg>
)

// Shared actions

export const AddIcon = (
  <svg {...svgProps}>
    <path d="M12 5v14 M5 12h14" />
  </svg>
)

export const EditIcon = (
  <svg {...svgProps}>
    <path d="m4 16 12-12a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L8 20l-5 1Z M14 6l4 4" />
  </svg>
)

export const DeleteIcon = (
  <svg {...svgProps}>
    <path d="M3.5 7h17 M9 7V4h6v3 M6 7l1 13h10l1-13 M10 10.5v6 M14 10.5v6" />
  </svg>
)

export const MoreIcon = (
  <svg {...svgProps}>
    <circle cx="5" cy="12" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="19" cy="12" r="1.5" fill="currentColor" stroke="none" />
  </svg>
)

export const CloseIcon = (
  <svg {...svgProps}>
    <path d="m6 6 12 12 M18 6 6 18" />
  </svg>
)

export const CheckIcon = (
  <svg {...svgProps}>
    <path d="m4 12 5 5L20 6" />
  </svg>
)

export const ChevronDownIcon = (
  <svg {...svgProps}>
    <path d="m6 9 6 6 6-6" />
  </svg>
)

export const ChevronRightIcon = (
  <svg {...svgProps}>
    <path d="m9 6 6 6-6 6" />
  </svg>
)

export const StarIcon = (
  <svg {...svgProps}>
    <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z" />
  </svg>
)

export const EyeIcon = (
  <svg {...svgProps}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

export const EyeOffIcon = (
  <svg {...svgProps}>
    <path d="M10.6 5.1A9.7 9.7 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.2 M6.6 6.6A16.7 16.7 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6 M9.9 9.9a3 3 0 0 0 4.2 4.2 M3 3l18 18" />
  </svg>
)
