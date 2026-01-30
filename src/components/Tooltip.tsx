import React, { useId, useState } from 'react'

export interface TooltipProps {
  label: string
  children: React.ReactElement
}

// Accessible tooltip:
// - Trigger remains a normal focusable element
// - Tooltip content announced via aria-describedby
// - Visible on focus and hover
export const Tooltip: React.FC<TooltipProps> = ({ label, children }) => {
  const [open, setOpen] = useState(false)
  const tooltipId = useId()

  const child = React.Children.only(children)

  return (
    <span
      className="ac-tooltip__wrapper"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {React.cloneElement(child, {
        'aria-describedby': tooltipId,
      })}
      <span
        id={tooltipId}
        role="tooltip"
        className={`ac-tooltip ${open ? 'ac-tooltip--visible' : ''}`}
      >
        {label}
      </span>
    </span>
  )
}

