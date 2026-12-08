export default function Popup({ onClose, title, children, contentModifier }) {
  const contentClassName = title
    ? ['popup__content', contentModifier].filter(Boolean).join(' ')
    : 'popup__content popup__content_content_image'

  return (
    <div className="popup popup_is-opened">
      <div
        className={contentClassName}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'popup-title' : 'popup-image-caption'}
      >
        <button
          aria-label="Cerrar ventana emergente"
          className="popup__close"
          type="button"
          onClick={onClose}
        />
        {title && <h3 className="popup__title" id="popup-title">{title}</h3>}
        {children}
      </div>
    </div>
  )
}
