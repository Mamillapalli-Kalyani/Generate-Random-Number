// Write your code here
import {Component} from 'react'

import './index.css'

class RandomNumberGenerator extends Component {
  state = {number: 0}

  onGenerate = () => {
    this.setState(prevState => {
      let randomNum = Math.random() * 100
      return {
        number: Math.ceil(randomNum),
      }
    })
  }

  render() {
    const {number} = this.state
    return (
      <div className="container">
        <div className="card-container">
          <h1 className="title">Random Number</h1>
          <p className="desc">
            Generate a random Number in the range of 0 to 100
          </p>
          <button className="button" type="button" onClick={this.onGenerate}>
            Generate
          </button>
          <h1 className="number">{number}</h1>
        </div>
      </div>
    )
  }
}

export default RandomNumberGenerator
