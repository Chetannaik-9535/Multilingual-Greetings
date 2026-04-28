import './App.css'
import {Component} from 'react'

const languageGreetingsList = [
  {
    id: 'bfdf40eb-eec9-4a66-a493-752fe689f0d0',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/multilingual_greeting/english-greetings-img.png',
    buttonText: 'English',
    imageAltText: 'english',
  },
  {
    id: '0ceda891-2a0c-49e2-8c62-68e78180bac6',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/multilingual_greeting/tamil-greetings-img.png',
    buttonText: 'Tamil',
    imageAltText: 'tamil',
  },
  {
    id: '89537778-7a46-4c58-988c-0adc931d087c',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/multilingual_greeting/telugu-greetings-img.png',
    buttonText: 'Telugu',
    imageAltText: 'telugu',
  },
]

import ButtonText from './Components/ButtonText'
import Language from './Components/Language'

// Replace your code here
class App extends Component {
  state = {
    activeId: languageGreetingsList[0].id,
  }

  clickTabItem = tabValue => {
    this.setState({activeId: tabValue})
  }

  getFilterLanguage = () => {
    const {activeId} = this.state

    const filterLanguage = languageGreetingsList.filter(
      eachLanguage => eachLanguage.id === activeId,
    )

    return filterLanguage
  }

  render() {
    const {activeId} = this.state
    const filterLanguage = this.getFilterLanguage()

    return (
      <div className="App-Container">
        <h1 className="heading">Multilingual Greetings</h1>
        <ul className="buttons-list">
          {languageGreetingsList.map(eachButtonText => (
            <ButtonText
              key={eachButtonText.id}
              buttonTextDetails={eachButtonText}
              clickTabItem={this.clickTabItem}
              isActive={eachButtonText.id === activeId}
            />
          ))}
        </ul>

        {languageGreetingsList.map(eachImage => (
          <Language key={eachImage.id} itemsDetails={eachImage} />
        ))}
      </div>
    )
  }
}

export default App
