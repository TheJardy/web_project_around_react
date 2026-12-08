import { useState } from 'react'
import avatar from '../../images/avatar.jpg'
import RemoveCard from './components/Popup/form/RemoveCard/RemoveCard.jsx'
import Card from './components/Card/Card.jsx'
import Popup from './components/Popup/Popup.jsx'
import NewCard from './components/Popup/form/NewCard/NewCard.jsx'
import EditProfile from './components/Popup/form/EditProfile/EditProfile.jsx'
import EditAvatar from './components/Popup/form/Avatar/EditAvatar.jsx'

const cards = [
  {
    isLiked: false,
    _id: '5d1f0611d321eb4bdcd707dd',
    name: 'Yosemite Valley',
    link: 'https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg',
    owner: '5d1f0611d321eb4bdcd707dd',
    createdAt: '2019-07-05T08:10:57.741Z',
  },
  {
    isLiked: false,
    _id: '5d1f064ed321eb4bdcd707de',
    name: 'Lake Louise',
    link: 'https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg',
    owner: '5d1f0611d321eb4bdcd707dd',
    createdAt: '2019-07-05T08:11:58.324Z',
  },
]

console.log(cards)

function Main() {
  const [popup, setPopup] = useState(null)
  const [visibleCards, setVisibleCards] = useState(cards)

  const newCardPopup = { title: 'Nuevo lugar', children: <NewCard /> }
  const editProfilePopup = { title: 'Editar perfil', children: <EditProfile /> }
  const editAvatarPopup = { title: 'Cambiar foto de perfil', children: <EditAvatar /> }

  function handleOpenPopup(popup) {
    setPopup(popup)
  }

  function handleClosePopup() {
    setPopup(null)
  }

  function handleRemoveCard(cardId) {
    setVisibleCards((currentCards) =>
      currentCards.filter((card) => card._id !== cardId),
    )
    handleClosePopup()
  }

  function handleOpenRemoveCard(card) {
    handleOpenPopup({
      title: '¿Estás seguro/a?',
      children: <RemoveCard onConfirm={() => handleRemoveCard(card._id)} />,
      contentClassName: 'popup__content_type_confirmation',
    })
  }

  return (
    <main className="content">
      <section className="profile page__section">
        <button
          className="profile__avatar-button"
          type="button"
          aria-label="Cambiar foto de perfil"
          onClick={() => handleOpenPopup(editAvatarPopup)}
        >
          <img
            className="profile__image"
            src={avatar}
            alt="Foto de perfil"
          />
        </button>
        <div className="profile__info">
          <h1 className="profile__title">Jacques Cousteau</h1>
          <button
            aria-label="Editar perfil"
            className="profile__edit-button"
            type="button"
            onClick={() => handleOpenPopup(editProfilePopup)}
          />
          <p className="profile__description">Explorador</p>
        </div>
        <button
          aria-label="Agregar tarjeta"
          className="profile__add-button"
          type="button"
          onClick={() => handleOpenPopup(newCardPopup)}
        />
      </section>

      <section className="cards page__section">
        <ul className="cards__list">
          {visibleCards.map((card) => (
            <Card
              key={card._id}
              card={card}
              handleOpenPopup={handleOpenPopup}
              onRemoveCard={handleOpenRemoveCard}
            />
          ))}
        </ul>
      </section>

      {popup && (
        <Popup
          onClose={handleClosePopup}
          title={popup.title}
          contentModifier={popup.contentClassName}
        >
          {popup.children}
        </Popup>
      )}
    </main>
  )
}

export default Main
