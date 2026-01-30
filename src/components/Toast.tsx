import React, { useEffect } from 'react'

export interface ToastProps {
  message: string
  type?: 'info' | 'success' | 'error'
  onClose?: () => void
  duration?: number
}

// Simple toast using an aria-live region so announcements are read by screen readers.
export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'info',
  onClose,
  duration = 4000,
}) => {
  useEffect(() => {
    if (!onClose) return
    const id = window.setTimeout(onClose, duration)
    return () => window.clearTimeout(id)
  }, [onClose, duration])

  return (
    <div
      className={`ac-toast ac-toast--${type}`}
      role={type === 'error' ? 'alert' : 'status'}
      aria-live={type === 'error' ? 'assertive' : 'polite'}
    >
      <span>{message}</span>
    </div>
  )
}

