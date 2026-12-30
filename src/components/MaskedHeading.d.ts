import type { CSSProperties, ReactElement } from 'react'

export interface MaskedHeadingProps {
  text: string
  tag?: 'h1' | 'h2' | 'h3' | 'div' | 'span'
  mediaType?: 'image' | 'video'
  src?: string
  poster?: string
  fillScale?: number
  parallax?: number
  drift?: number
  hoverZoom?: number
  brightness?: number
  saturation?: number
  grayscale?: boolean
  tint?: string
  spotlight?: boolean
  spotlightRadius?: number
  outline?: boolean
  outlineColor?: string
  outlineWidth?: number
  reveal?: 'rise' | 'scale' | 'blur' | 'wipe' | 'fade' | 'none'
  duration?: number
  stagger?: number
  trigger?: 'view' | 'mount' | 'hover'
  align?: 'left' | 'center' | 'right'
  weight?: number
  tracking?: number
  lineHeight?: number
  textScale?: number
  className?: string
  style?: CSSProperties
}

export default function MaskedHeading(props: MaskedHeadingProps): ReactElement
