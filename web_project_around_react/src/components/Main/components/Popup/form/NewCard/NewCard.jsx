export default function NewCard() {
  return (
    <form className="popup__form" id="new-card-form" noValidate onSubmit={(event) => event.preventDefault()}>
      <input
        id="place-name"
        className="popup__input popup__input_type_card-name"
        name="place-name"
        placeholder="Título"
        type="text"
        required
        minLength="2"
        maxLength="30"
      />
      <span className="popup__error" id="place-name-error"></span>
      <input
        id="place-link"
        className="popup__input popup__input_type_url"
        name="link"
        placeholder="Enlace a la imagen"
        type="url"
        required
      />
      <span className="popup__error" id="place-link-error"></span>
      <button className="button popup__button" type="submit">Crear</button>
    </form>
  )
}
