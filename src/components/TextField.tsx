import type { InputHTMLAttributes, ReactNode } from 'react'
import React from 'react'

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode
  helperText?: ReactNode
  error?: ReactNode
  required?: boolean
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  ({ id, label, helperText, error, required, 'aria-describedby': ariaDescribedBy, ...rest }, ref) => {
    const fieldId = id ?? rest.name ?? `text-field-${Math.random().toString(36).slice(2)}`
    const helperId = helperText ? `${fieldId}-helper` : undefined
    const errorId = error ? `${fieldId}-error` : undefined

    const describedBy = [ariaDescribedBy, helperId, errorId].filter(Boolean).join(' ') || undefined

    return (
      <div className="ac-field">
        <label className="ac-field__label" htmlFor={fieldId}>
          {label}
          {required ? <span aria-hidden="true" className="ac-field__required">*</span> : null}
        </label>
        <input
          ref={ref}
          id={fieldId}
          aria-required={required || undefined}
          aria-invalid={!!error || undefined}
          aria-describedby={describedBy}
          className="ac-field__input"
          {...rest}
        />
        {helperText ? (
          <p id={helperId} className="ac-field__helper">
            {helperText}
          </p>
        ) : null}
        {error ? (
          <p id={errorId} className="ac-field__error" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    )
  },
)

TextField.displayName = 'TextField'

