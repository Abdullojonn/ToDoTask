import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { IconClose } from './icons'
import './modal.css'

export function Modal({ title, subtitle, onClose, children }: {
  title: string
  subtitle?: string
  onClose: () => void
  children: ReactNode
}) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  // Рисуем прямо в <body>. Иначе любой родитель с transform, filter или
  // backdrop-filter становится точкой отсчёта для position: fixed,
  // и окно съезжает внутрь колонки вместо центра экрана.
  return createPortal(
    <div className="backdrop" onMouseDown={event => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-head">
          <div className="modal-title">
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button className="icon close" onClick={onClose} aria-label="Закрыть"><IconClose /></button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  )
}

export function Confirm({ title, text, action, busy, onConfirm, onClose }: {
  title: string
  text: string
  action: string
  busy?: boolean
  onConfirm: () => void
  onClose: () => void
}) {
  return <Modal title={title} onClose={onClose}>
    <p className="confirm-text">{text}</p>
    <div className="modal-actions">
      <button className="ghost" onClick={onClose} disabled={busy}>Отмена</button>
      <button className="danger solid" onClick={onConfirm} disabled={busy}>
        {busy ? 'Удаляем…' : action}
      </button>
    </div>
  </Modal>
}
