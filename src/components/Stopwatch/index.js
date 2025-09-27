import './index.css'
import {Component} from 'react'

class Stopwatch extends Component {
  state = {initialTime: 0}

  timerId = null

  onClickStart = () => {
    if (this.timerId) return // prevent multiple intervals
    this.timerId = setInterval(() => {
      this.setState(prevState => ({initialTime: prevState.initialTime + 1}))
    }, 1000)
  }

  onClickStop = () => {
    clearInterval(this.timerId)
    this.timerId = null
  }

  onClickReset = () => {
    clearInterval(this.timerId)
    this.timerId = null
    this.setState({initialTime: 0})
  }

  format = seconds => {
    const minutes = Math.floor(seconds / 60)
    const sec = seconds % 60
    const formatedMinutes = String(minutes).padStart(2, '0')
    const formatedSeconds = String(sec).padStart(2, '0')
    return `${formatedMinutes}:${formatedSeconds}` // no extra spaces
  }

  render() {
    const {initialTime} = this.state
    return (
      <div className="bg-container">
        <h1 className="title">Stopwatch</h1>
        <div className="card-container">
          <div className="img-heading-container">
            <img
              alt="stopwatch"
              className="logo-image"
              src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
            />
            <h1 className="timer-heading">{this.format(initialTime)}</h1>{' '}
            {/* Timer value as heading */}
          </div>
          <div className="buttons-container">
            <button className="button start" onClick={this.onClickStart}>
              Start
            </button>
            <button className="button stop" onClick={this.onClickStop}>
              Stop
            </button>
            <button className="button reset" onClick={this.onClickReset}>
              Reset
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default Stopwatch
