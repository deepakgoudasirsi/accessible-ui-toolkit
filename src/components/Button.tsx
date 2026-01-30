import type { ButtonHTMLAttributes, ReactNode } from 'react'
import React from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  fullWidth?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled,
      fullWidth = false,
      className,
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled || isLoading

    return (
      <button
        ref={ref}
        type={rest.type ?? 'button'}
        className={[
          'ac-button',
          `ac-button--${variant}`,
          `ac-button--${size}`,
          fullWidth ? 'ac-button--full-width' : '',
          isLoading ? 'ac-button--loading' : '',
          className ?? '',
        ]
          .filter(Boolean)
          .join(' ')}
        disabled={isDisabled}
        aria-disabled={isDisabled || undefined}
        aria-busy={isLoading || undefined}
        {...rest}
      >
        {isLoading ? <span className="ac-button__spinner" aria-hidden="true" /> : null}
        <span className="ac-button__label">{children}</span>
      </button>
    )
  },
)

Button.displayName = 'Button'

