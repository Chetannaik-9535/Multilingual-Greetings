import './index.css'

const ButtonText = props => {
  const {buttonTextDetails, clickTabItem, isActive} = props
  const {buttonText, id} = buttonTextDetails

  const onClickButton = () => {
    clickTabItem(id)
  }

  const activeButtoncolorCode = isActive ? 'active-tab-button' : ''

  return (
    <li className="buttons-list">
      <button
        type="button"
        onClick={onClickButton}
        className={`button ${activeButtoncolorCode}`}
      >
        {buttonText}
      </button>
    </li>
  )
}

export default ButtonText
