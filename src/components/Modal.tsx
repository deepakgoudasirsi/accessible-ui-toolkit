import React, { useEffect, useRef } from 'react'

export interface ModalProps {
  isOpen: boolean
  title: string
  children: React.ReactNode
  onClose: () => void
  closeLabel?: string
}

// Simple accessible modal:
// - Uses aria-modal, role="dialog"
// - Traps focus while open
// - Closes on Escape and overlay click
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  title,
  children,
  onClose,
  closeLabel = 'Close dialog',
}) => {
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const previouslyFocusedElement = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (isOpen) {
      previouslyFocusedElement.current = document.activeElement as HTMLElement
      const focusable = getFocusableElements(dialogRef.current)
      focusable[0]?.focus()

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.stopPropagation()
          onClose()
        }
        if (event.key === 'Tab') {
          trapFocus(event, dialogRef.current)
        }
      }

      document.addEventListener('keydown', handleKeyDown)
      return () => {
        document.removeEventListener('keydown', handleKeyDown)
        previouslyFocusedElement.current?.focus()
      }
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="ac-modal__backdrop" role="presentation" onMouseDown={onClose}>
      <div
        className="ac-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ac-modal-title"
        aria-describedby="ac-modal-body"
        ref={dialogRef}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="ac-modal__header">
          <h2 id="ac-modal-title" className="ac-modal__title">
            {title}
          </h2>
          <button
            type="button"
            className="ac-modal__close"
            onClick={onClose}
            aria-label={closeLabel}
          >
            ×
          </button>
        </div>
        <div id="ac-modal-body" className="ac-modal__body">
          {children}
        </div>
      </div>
    </div>
  )
}

function getFocusableElements(container: HTMLElement | null): HTMLElement[] {
  if (!container) return []
  const selector =
    'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])'
  return Array.from(container.querySelectorAll<HTMLElement>(selector))
}

function trapFocus(e: KeyboardEvent, container: HTMLElement | null) {
  if (!container) return
  const focusable = getFocusableElements(container)
  if (focusable.length === 0) return

  const first = focusable[0]
  const last = focusable[focusable.length - 1]

  if (e.shiftKey) {
    if (document.activeElement === first) {
      e.preventDefault()
      last.focus()
    }
  } else {
    if (document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
}

