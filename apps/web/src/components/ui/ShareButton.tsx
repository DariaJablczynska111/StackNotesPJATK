import { ChevronRight, Link, Mail, MessageCircle, QrCode, Users } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { useState } from 'react'

import './ShareButton.css'

export default function ShareButton() {
  const [open, setOpen] = useState(false)
  const [showQR, setShowQR] = useState(false)

  return (
    <div className='share-container'>
      <button
        type='button'
        className='share-button'
        onClick={() => setOpen(!open)}
        aria-label='Udostępnij notatkę'
        aria-expanded={open}
      >
        <svg
          aria-hidden='true'
          width='46'
          height='45'
          viewBox='0 0 46 45'
          fill='none'
          stroke='#7293B0'
          strokeWidth='2'
        >
          <circle cx='11' cy='22.5' r='6' />
          <circle cx='34' cy='9' r='6' />
          <circle cx='34' cy='36' r='6' />
          <path d='M16 19 L29 12 M16 26 L29 33' />
        </svg>
      </button>

      {open && (
        <div className='share-menu'>
          <div className='share-header'>
            <h2>Udostępnij notatkę</h2>

            <button type='button' onClick={() => setOpen(false)}>
              ×
            </button>
          </div>

          <p>Wybierz sposób udostępnienia notatki.</p>

          <button
            type='button'
            onClick={async () => {
              await navigator.clipboard.writeText(window.location.href)
              alert('Link został skopiowany!')
            }}
          >
            <Link size={26} color='#6D94C5' />
            <span>Kopiuj link</span>
            <ChevronRight size={24} color='#6D94C5' />
          </button>

          <button type='button'>
            <Users size={26} color='#6D94C5' />
            <span>Udostępnij innemu studentowi</span>
            <ChevronRight size={24} color='#6D94C5' />
          </button>

          <button
            type='button'
            onClick={() => {
              window.location.href = `mailto:?subject=Notatka ze StackNotesPJATK&body=${encodeURIComponent(window.location.href)}`
            }}
          >
            <Mail size={26} color='#6D94C5' />
            <span>Wyślij e-mailem</span>
            <ChevronRight size={24} color='#6D94C5' />
          </button>

          <button
            type='button'
            onClick={async () => {
              await navigator.clipboard.writeText(window.location.href)
              window.open('https://www.messenger.com/', '_blank')
            }}
          >
            <MessageCircle size={26} color='#6D94C5' />
            <span>Udostępnij przez Messenger</span>
            <ChevronRight size={24} color='#6D94C5' />
          </button>

          <button type='button' onClick={() => setShowQR(!showQR)}>
            <QrCode size={26} color='#6D94C5' />
            <span>Wygeneruj kod QR</span>
            <ChevronRight size={24} color='#6D94C5' />
          </button>

          {showQR && (
            <div className='share-qr'>
              <QRCodeSVG value={window.location.href} size={150} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
