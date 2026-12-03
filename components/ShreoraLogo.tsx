import React from 'react';
import { cn } from '@/lib/utils';

export type ShreoraLogoVariant = 'light' | 'dark' | 'mono';
export type ShreoraLogoSize = 'sm' | 'md' | 'lg';

interface ShreoraIconProps {
  variant?: ShreoraLogoVariant;
  size?: number;
  className?: string;
  decorative?: boolean;
  label?: string;
}

/**
 * Standalone SHREORA brand mark.
 * Combines a cut emerald gemstone silhouette, a negative-space "S",
 * and a 4-point discovery sparkle without gradients or unnecessary clutter.
 */
export function ShreoraIcon({
  variant = 'light',
  size = 32,
  className,
  decorative = false,
  label = 'SHREORA',
}: ShreoraIconProps) {
  const upperColor =
    variant === 'mono'
      ? 'currentColor'
      : variant === 'dark'
        ? '#F8F8F5'
        : '#171A19';

  const lowerColor =
    variant === 'mono'
      ? 'currentColor'
      : variant === 'dark'
        ? '#DDE9E1'
        : '#167A56';

  const sparkleColor =
    variant === 'mono' ? 'currentColor' : '#167A56';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('shrink-0 transition-transform duration-300', className)}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : label}
    >
      {/* Upper-Left Facet */}
      <path
        d="M9 2H20.5L18.2 5.8H12.2C8.0 5.8 6.4 8.3 6.4 11.4C6.4 14.5 8.8 16.5 13.7 17.5L16.7 18.1C18.7 18.5 19.8 19.5 19.8 20.6C19.8 21.8 18.5 22.6 16.2 22.6H4.2L2 20.4V9L9 2Z"
        fill={upperColor}
      />
      {/* Lower-Right Facet */}
      <path
        d="M23 30H11.5L13.8 26.2H19.8C24.0 26.2 25.6 23.7 25.6 20.6C25.6 17.5 23.2 15.5 18.3 14.5L15.3 13.9C13.3 13.5 12.2 12.5 12.2 11.4C12.2 10.2 13.5 9.4 15.8 9.4H24.6L30 14.4V23L23 30Z"
        fill={lowerColor}
      />
      {/* 4-Point Discovery Sparkle */}
      <path
        d="M25.8 1.4L27.0 4.5L30.1 5.7L27.0 6.9L25.8 10.0L24.6 6.9L21.5 5.7L24.6 4.5L25.8 1.4Z"
        fill={sparkleColor}
      />
    </svg>
  );
}

interface ShreoraLogoProps {
  variant?: ShreoraLogoVariant;
  size?: ShreoraLogoSize;
  showWordmark?: boolean;
  showTagline?: boolean;
  compactOnMobile?: boolean;
  className?: string;
}

const SIZE_MAP: Record<
  ShreoraLogoSize,
  { icon: number; text: string; tagline: string; gap: string }
> = {
  sm: {
    icon: 28,
    text: 'text-base tracking-[0.13em]',
    tagline: 'text-[9px]',
    gap: 'gap-2',
  },
  md: {
    icon: 34,
    text: 'text-lg sm:text-[19px] tracking-[0.14em]',
    tagline: 'text-[10px]',
    gap: 'gap-2.5',
  },
  lg: {
    icon: 42,
    text: 'text-2xl tracking-[0.15em]',
    tagline: 'text-[11px]',
    gap: 'gap-3',
  },
};

/**
 * Primary SHREORA lockup combining the geometric brand icon
 * with the custom-tracked Manrope SHREORA wordmark.
 */
export function ShreoraLogo({
  variant = 'light',
  size = 'md',
  showWordmark = true,
  showTagline = false,
  compactOnMobile = false,
  className,
}: ShreoraLogoProps) {
  const dims = SIZE_MAP[size];

  const wordmarkColor =
    variant === 'mono'
      ? 'text-current'
      : variant === 'dark'
        ? 'text-brand-offwhite'
        : 'text-brand-charcoal';

  const taglineColor =
    variant === 'mono'
      ? 'text-current opacity-65'
      : variant === 'dark'
        ? 'text-brand-sage/75'
        : 'text-brand-charcoal/55';

  return (
    <span
      className={cn('inline-flex items-center select-none', dims.gap, className)}
      aria-label="SHREORA"
    >
      <ShreoraIcon
        variant={variant}
        size={dims.icon}
        decorative
        className="group-hover:scale-[1.03]"
      />
      {showWordmark && (
        <span
          className={cn(
            'flex-col leading-none',
            compactOnMobile ? 'hidden sm:flex' : 'flex'
          )}
        >
          <span
            className={cn(
              'font-display font-extrabold uppercase leading-none',
              dims.text,
              wordmarkColor
            )}
          >
            SHREORA
          </span>
          {showTagline && (
            <span
              className={cn(
                'font-sans font-medium tracking-[0.04em] mt-1 leading-none',
                dims.tagline,
                taglineColor
              )}
            >
              Shop smarter, not harder
            </span>
          )}
        </span>
      )}
    </span>
  );
}
