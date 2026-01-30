import React, { useEffect, useRef, useState } from 'react'

export interface DropdownOption {
  value: string
  label: string
}

export interface DropdownProps {
  label: string
  options: DropdownOption[]
  value: string | null
  onChange: (value: string) => void
  placeholder?: string
}

// Accessible custom select (listbox) with keyboard navigation
export const Dropdown: React.FC<DropdownProps> = ({
  label,
  options,
  value,
  onChange,
  placeholder = 'Select an option',
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number>(-1)
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const listRef = useRef<HTMLUListElement | null>(null)

  const selectedOption = options.find((opt) => opt.value === value) ?? null

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setIsOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const toggleOpen = () => setIsOpen((prev) => !prev)

  const handleButtonKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === ' ') {
      event.preventDefault()
      setIsOpen(true)
      if (event.key === 'ArrowDown') {
        setActiveIndex(0)
      } else if (event.key === 'ArrowUp') {
        setActiveIndex(options.length - 1)
      }
    }
  }

  const handleOptionKeyDown = (event: React.KeyboardEvent<HTMLLIElement>, index: number) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((prev) => Math.min(options.length - 1, prev + 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((prev) => Math.max(0, prev - 1))
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      const opt = options[index]
      if (opt) {
        onChange(opt.value)
        setIsOpen(false)
        buttonRef.current?.focus()
      }
    } else if (event.key === 'Escape') {
      event.preventDefault()
      setIsOpen(false)
      buttonRef.current?.focus()
    }
  }

  const listboxId = 'ac-dropdown-listbox'
  const labelId = 'ac-dropdown-label'

  return (
    <div className="ac-dropdown">
      <label id={labelId} className="ac-dropdown__label">
        {label}
      </label>
      <button
        type="button"
        ref={buttonRef}
        className="ac-dropdown__button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-labelledby={`${labelId} ${listboxId}`}
        onClick={toggleOpen}
        onKeyDown={handleButtonKeyDown}
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        <span aria-hidden="true" className="ac-dropdown__chevron">
          ▾
        </span>
      </button>
      {isOpen && (
        <ul
          id={listboxId}
          className="ac-dropdown__list"
          role="listbox"
          aria-labelledby={labelId}
          ref={listRef}
        >
          {options.map((opt, index) => (
            <li
              key={opt.value}
              role="option"
              aria-selected={value === opt.value}
              className={[
                'ac-dropdown__option',
                value === opt.value ? 'ac-dropdown__option--selected' : '',
                index === activeIndex ? 'ac-dropdown__option--active' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              tabIndex={index === activeIndex ? 0 : -1}
              onClick={() => {
                onChange(opt.value)
                setIsOpen(false)
                buttonRef.current?.focus()
              }}
              onKeyDown={(e) => handleOptionKeyDown(e, index)}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

