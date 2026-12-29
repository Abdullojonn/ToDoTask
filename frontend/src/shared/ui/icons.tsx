import type { SVGProps } from 'react'

export type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function Icon({ children, size = 16, ...rest }: IconProps) {
  return <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...rest}
  >{children}</svg>
}

export const IconInbox = (p: IconProps) => <Icon {...p}>
  <path d="M2 9.5h3l1 2h4l1-2h3" />
  <path d="M3.4 3h9.2l1.4 6.5v2.3a1.2 1.2 0 0 1-1.2 1.2H2.2A1.2 1.2 0 0 1 1 11.8V9.5L3.4 3Z" />
</Icon>

export const IconGrid = (p: IconProps) => <Icon {...p}>
  <rect x="2" y="2" width="5" height="5" rx="1.2" />
  <rect x="9" y="2" width="5" height="5" rx="1.2" />
  <rect x="2" y="9" width="5" height="5" rx="1.2" />
  <rect x="9" y="9" width="5" height="5" rx="1.2" />
</Icon>

export const IconUsers = (p: IconProps) => <Icon {...p}>
  <circle cx="6" cy="5.2" r="2.4" />
  <path d="M1.8 13.4c0-2.2 1.9-3.6 4.2-3.6s4.2 1.4 4.2 3.6" />
  <path d="M10.6 3.2a2.4 2.4 0 0 1 0 4.5M11.6 10.2c1.6.3 2.8 1.4 2.8 3.2" />
</Icon>

export const IconPlus = (p: IconProps) => <Icon {...p}>
  <path d="M8 3.2v9.6M3.2 8h9.6" />
</Icon>

export const IconSearch = (p: IconProps) => <Icon {...p}>
  <circle cx="7.2" cy="7.2" r="4.4" />
  <path d="m10.5 10.5 3 3" />
</Icon>

export const IconEdit = (p: IconProps) => <Icon {...p}>
  <path d="M8.6 3.4H3.6A1.6 1.6 0 0 0 2 5v7.4A1.6 1.6 0 0 0 3.6 14H11a1.6 1.6 0 0 0 1.6-1.6V7.4" />
  <path d="M11.4 2.3a1.5 1.5 0 0 1 2.1 2.1L8.4 9.6l-2.6.6.6-2.6 5-5.3Z" />
</Icon>

export const IconTrash = (p: IconProps) => <Icon {...p}>
  <path d="M2.6 4.2h10.8M6.4 4.2V2.9h3.2v1.3M5.2 4.2l.5 9h4.6l.5-9" />
</Icon>

export const IconClose = (p: IconProps) => <Icon {...p}>
  <path d="m4 4 8 8M12 4l-8 8" />
</Icon>

export const IconBack = (p: IconProps) => <Icon {...p}>
  <path d="M9.5 3.5 5 8l4.5 4.5" />
</Icon>

export const IconCheck = (p: IconProps) => <Icon {...p}>
  <path d="m3.4 8.4 3 3 6.2-6.8" />
</Icon>

export const IconClock = (p: IconProps) => <Icon {...p}>
  <circle cx="8" cy="8" r="6" />
  <path d="M8 4.6V8l2.3 1.6" />
</Icon>

export const IconAlert = (p: IconProps) => <Icon {...p}>
  <circle cx="8" cy="8" r="6" />
  <path d="M8 4.8v3.6M8 11h.01" />
</Icon>

export const IconLogout = (p: IconProps) => <Icon {...p}>
  <path d="M6 14H3.4A1.4 1.4 0 0 1 2 12.6V3.4A1.4 1.4 0 0 1 3.4 2H6" />
  <path d="M10.4 11 13.5 8l-3.1-3M13.5 8H6" />
</Icon>

export const IconMinus = (p: IconProps) => <Icon {...p}>
  <path d="M3.2 8h9.6" />
</Icon>

export const IconHome = (p: IconProps) => <Icon {...p}>
  <path d="M2.5 6.8 8 2.4l5.5 4.4v6a1.2 1.2 0 0 1-1.2 1.2H3.7a1.2 1.2 0 0 1-1.2-1.2v-6Z" />
  <path d="M6.3 14V9.2h3.4V14" />
</Icon>

export const IconCalendar = (p: IconProps) => <Icon {...p}>
  <rect x="2.2" y="3.4" width="11.6" height="10.4" rx="1.6" />
  <path d="M2.2 6.6h11.6M5.4 2.2v2.4M10.6 2.2v2.4" />
</Icon>

export const IconFolder = (p: IconProps) => <Icon {...p}>
  <path d="M2 4.4a1.2 1.2 0 0 1 1.2-1.2h2.6l1.4 1.8h5.6A1.2 1.2 0 0 1 14 6.2v5.6a1.2 1.2 0 0 1-1.2 1.2H3.2A1.2 1.2 0 0 1 2 11.8V4.4Z" />
</Icon>

export const IconCheckCircle = (p: IconProps) => <Icon {...p}>
  <circle cx="8" cy="8" r="6" />
  <path d="m5.4 8.2 1.9 1.9 3.5-3.9" />
</Icon>

export const IconClipboard = (p: IconProps) => <Icon {...p}>
  <path d="M6 3.2H4.4a1.2 1.2 0 0 0-1.2 1.2v8.2a1.2 1.2 0 0 0 1.2 1.2h7.2a1.2 1.2 0 0 0 1.2-1.2V4.4a1.2 1.2 0 0 0-1.2-1.2H10" />
  <rect x="6" y="1.9" width="4" height="2.6" rx=".8" />
  <path d="m5.6 9 1.2 1.2 2.4-2.6" />
</Icon>

export const IconProgress = (p: IconProps) => <Icon {...p}>
  <path d="M8 2.2a5.8 5.8 0 1 1-4.3 1.9" />
  <path d="M8 4.8V8l2.1 1.4" />
</Icon>

export const IconSun = (p: IconProps) => <Icon {...p}>
  <circle cx="8" cy="8" r="2.9" />
  <path d="M8 1.6v1.5M8 12.9v1.5M3.5 3.5l1.1 1.1M11.4 11.4l1.1 1.1M1.6 8h1.5M12.9 8h1.5M3.5 12.5l1.1-1.1M11.4 4.6l1.1-1.1" />
</Icon>

export const IconChevron = (p: IconProps) => <Icon {...p}>
  <path d="m4.5 6.5 3.5 3.5 3.5-3.5" />
</Icon>

export const IconCheckCheck = (p: IconProps) => <Icon {...p} viewBox="0 0 24 24">
  <path d="M18 6 7 17l-5-5" />
  <path d="m22 10-7.5 7.5L13 16" />
</Icon>

export const IconUser = (p: IconProps) => <Icon {...p} viewBox="0 0 24 24">
  <circle cx="12" cy="8" r="4" />
  <path d="M4 21c0-3.8 3.6-6 8-6s8 2.2 8 6" />
</Icon>

export const IconLock = (p: IconProps) => <Icon {...p} viewBox="0 0 24 24">
  <rect x="4" y="10.5" width="16" height="10.5" rx="2.4" />
  <path d="M8 10.5V7.4a4 4 0 0 1 8 0v3.1" />
</Icon>
