'use client'

import { useEffect, useRef, useState } from 'react'

export function NoticeDialog({
  storageKey = 'ourmoe-notice-dialog',
  title,
  content,
  confirmText = 'OK'
}) {
  const dialogRef = useRef(null)
  const [shouldShow, setShouldShow] = useState(false)

  useEffect(() => {
    try {
      if (!localStorage.getItem(storageKey)) {
        setShouldShow(true)
      }
    } catch {
      setShouldShow(true)
    }
  }, [storageKey])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (shouldShow && !dialog.open) {
      dialog.showModal()
    }
  }, [shouldShow])

  const handleClose = () => {
    const dialog = dialogRef.current
    if (dialog?.open) {
      dialog.close()
    }
    setShouldShow(false)
    try {
      localStorage.setItem(storageKey, '1')
    } catch {
      // ignore storage errors
    }
  }

  const handleBackdropClick = e => {
    if (e.target === dialogRef.current) {
      handleClose()
    }
  }

  if (!shouldShow) return null

  return (
    <dialog
      ref={dialogRef}
      className="notice-dialog"
      onClick={handleBackdropClick}
      onCancel={e => {
        e.preventDefault()
        handleClose()
      }}
      aria-labelledby="notice-dialog-title"
    >
      <div className="notice-dialog-card">
        <div className="notice-dialog-header">
          <h2 id="notice-dialog-title" className="notice-dialog-title">
            {title}
          </h2>
          <button
            type="button"
            className="notice-dialog-close"
            aria-label="Close"
            onClick={handleClose}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <p className="notice-dialog-content">{content}</p>
        <div className="notice-dialog-actions">
          <button
            type="button"
            className="notice-dialog-btn"
            autoFocus
            onClick={handleClose}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </dialog>
  )
}
