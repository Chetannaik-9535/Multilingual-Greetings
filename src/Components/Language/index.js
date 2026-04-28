import './index.css'

const Language = props => {
  const {itemsDetails} = props
  const {imageUrl, imageAltText} = itemsDetails

  return (
    <li className="image">
      <img src={imageUrl} alt={`${imageAltText}`} className="greeting-image" />
    </li>
  )
}

export default Language
