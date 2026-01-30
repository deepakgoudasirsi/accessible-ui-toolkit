import './App.css'
import { Button } from './components/Button'
import { Checkbox } from './components/Checkbox'
import { Dropdown } from './components/Dropdown'
import { Modal } from './components/Modal'
import { Tabs } from './components/Tabs'
import { Toast } from './components/Toast'
import { Tooltip } from './components/Tooltip'
import { TextField } from './components/TextField'
import { useState } from 'react'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [dropdownValue, setDropdownValue] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [subscribe, setSubscribe] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  return (
    <main className="ac-app">
      <header className="ac-app__header">
        <h1>Accessible React UI Component Library &amp; Toolkit</h1>
        <p>
          Reusable, WCAG 2.1–compliant UI components with semantic HTML, ARIA, and full keyboard
          support.
        </p>
      </header>

      <section aria-labelledby="buttons-section" className="ac-section">
        <h2 id="buttons-section">Buttons</h2>
        <div className="ac-row">
          <Button variant="primary">Primary button</Button>
          <Button variant="secondary">Secondary button</Button>
          <Button variant="ghost">Ghost button</Button>
          <Button variant="primary" isLoading>
            Loading state
          </Button>
        </div>
      </section>

      <section aria-labelledby="forms-section" className="ac-section">
        <h2 id="forms-section">Form controls</h2>
        <form
          className="ac-form"
          onSubmit={(e) => {
            e.preventDefault()
            setIsModalOpen(true)
          }}
        >
          <TextField
            label="Name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            helperText="Enter your full name."
            error={!name ? 'Name is required.' : undefined}
          />

          <Dropdown
            label="Favorite color"
            value={dropdownValue}
            onChange={setDropdownValue}
            options={[
              { value: 'red', label: 'Red' },
              { value: 'green', label: 'Green' },
              { value: 'blue', label: 'Blue' },
            ]}
          />

          <Checkbox
            label="Subscribe to newsletter"
            checked={subscribe}
            onChange={(e) => setSubscribe(e.target.checked)}
          />

          <Button variant="primary" type="submit">
            Submit
          </Button>
        </form>
      </section>

      <section aria-labelledby="modal-section" className="ac-section">
        <h2 id="modal-section">Modal dialog</h2>
        <p>
          This modal demonstrates focus trapping, Escape key support, and correct <code>role</code>{' '}
          and <code>aria-*</code> attributes.
        </p>
        <Button onClick={() => setIsModalOpen(true)}>Open modal</Button>
      </section>

      <section aria-labelledby="tabs-section" className="ac-section">
        <h2 id="tabs-section">Tabs</h2>
        <Tabs
          tabs={[
            {
              id: 'overview',
              label: 'Overview',
              content: <p>This tab uses the WAI-ARIA tablist pattern with arrow key navigation.</p>,
            },
            {
              id: 'details',
              label: 'Details',
              content: <p>Use Left/Right arrows to move between tabs, Home/End to jump.</p>,
            },
            {
              id: 'accessibility',
              label: 'Accessibility',
              content: <p>Each tab is a button with role="tab" and an associated tabpanel.</p>,
            },
          ]}
        />
      </section>

      <section aria-labelledby="feedback-section" className="ac-section">
        <h2 id="feedback-section">Tooltip &amp; toast</h2>
        <div className="ac-row">
          <Tooltip label="This button will trigger a toast notification.">
            <Button
              variant="secondary"
              type="button"
              onClick={() => setToastMessage('Saved changes successfully.')}
            >
              Show toast
            </Button>
          </Tooltip>
        </div>
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Submission summary"
      >
        <p>
          <strong>Name:</strong> {name || '—'}
        </p>
        <p>
          <strong>Favorite color:</strong> {dropdownValue || '—'}
        </p>
        <p>
          <strong>Subscribed:</strong> {subscribe ? 'Yes' : 'No'}
        </p>
        <Button variant="primary" onClick={() => setIsModalOpen(false)}>
          Close
        </Button>
      </Modal>

      {toastMessage ? (
        <div className="ac-toast-region" aria-live="polite">
          <Toast message={toastMessage} type="success" onClose={() => setToastMessage(null)} />
        </div>
      ) : null}
    </main>
  )
}

export default App
