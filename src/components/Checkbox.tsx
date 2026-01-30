import type { InputHTMLAttributes, ReactNode } from 'react'
import React from 'react'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: ReactNode
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ id, label, ...rest }, ref) => {
    const checkboxId = id ?? rest.name ?? `checkbox-${Math.random().toString(36).slice(2)}`

    return (
      <div className="ac-checkbox">
        <input
          ref={ref}
          id={checkboxId}
          type="checkbox"
          className="ac-checkbox__input"
          {...rest}
        />
        <label className="ac-checkbox__label" htmlFor={checkboxId}>
          {label}
        </label>
      </div>
    )
  },
)

Checkbox.displayName = 'Checkbox'

