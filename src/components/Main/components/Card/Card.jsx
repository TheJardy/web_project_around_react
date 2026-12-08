import ImagePopup from '../Popup/ImagePopup/ImagePopup.jsx'

export default function Card({ card, handleOpenPopup, onRemoveCard }) {
  const { name, link, isLiked } = card
  const imageComponent = { children: <ImagePopup card={card} /> }
  const likeButtonClassName = isLiked
    ? 'card__like-button card__like-button_is-active'
    : 'card__like-button'

  return (
    <li className="card">
      <img
        className="card__image"
        src={link}
        alt={name}
        role="button"
        tabIndex={0}
        aria-label={`Abrir imagen de ${name}`}
        onClick={() => handleOpenPopup(imageComponent)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            handleOpenPopup(imageComponent)
          }
        }}
      />
      <button
        aria-label="Eliminar tarjeta"
        className="card__delete-button"
        onClick={() => onRemoveCard(card)}
        type="button"
      />
      <div className="card__description">
        <h2 className="card__title">{name}</h2>
        <button
          aria-label="Me gusta"
          aria-pressed={isLiked}
          className={likeButtonClassName}
          type="button"
        />
      </div>
    </li>
  )
}
