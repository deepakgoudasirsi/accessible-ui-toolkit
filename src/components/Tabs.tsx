import React, { useId, useState } from 'react'

export interface Tab {
  id: string
  label: string
  content: React.ReactNode
}

export interface TabsProps {
  tabs: Tab[]
  defaultTabId?: string
}

// Accessible tabs using the WAI-ARIA tablist pattern:
// - role="tablist", role="tab", role="tabpanel"
// - arrow key navigation between tabs
// - Home/End to jump to first/last
export const Tabs: React.FC<TabsProps> = ({ tabs, defaultTabId }) => {
  const [activeId, setActiveId] = useState(defaultTabId ?? tabs[0]?.id)
  const baseId = useId()

  const activeIndex = tabs.findIndex((t) => t.id === activeId)

  const focusTabByIndex = (index: number) => {
    const clamped = (index + tabs.length) % tabs.length
    const tab = tabs[clamped]
    if (!tab) return
    setActiveId(tab.id)
    const btn = document.getElementById(`${baseId}-tab-${tab.id}`)
    btn?.focus()
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (tabs.length === 0) return
    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault()
        focusTabByIndex(activeIndex + 1)
        break
      case 'ArrowLeft':
        event.preventDefault()
        focusTabByIndex(activeIndex - 1)
        break
      case 'Home':
        event.preventDefault()
        focusTabByIndex(0)
        break
      case 'End':
        event.preventDefault()
        focusTabByIndex(tabs.length - 1)
        break
    }
  }

  return (
    <div className="ac-tabs">
      <div
        className="ac-tabs__list"
        role="tablist"
        aria-label="Sample content tabs"
        onKeyDown={onKeyDown}
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeId
          return (
            <button
              key={tab.id}
              id={`${baseId}-tab-${tab.id}`}
              role="tab"
              type="button"
              className={`ac-tabs__tab ${isActive ? 'ac-tabs__tab--active' : ''}`}
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      {tabs.map((tab) => {
        const isActive = tab.id === activeId
        return (
          <div
            key={tab.id}
            id={`${baseId}-panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${tab.id}`}
            hidden={!isActive}
            className="ac-tabs__panel"
          >
            {isActive ? tab.content : null}
          </div>
        )
      })}
    </div>
  )
}

