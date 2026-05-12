
import React from 'react';

export class Counter extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      counter: 0,
      myStyle: " inc"
    }
    this.inc = this.increment.bind(this)
    this.dec = this.decrement.bind(this)

  }
  increment() {
    this.setState({ counter: this.state.counter + 1, myStyle: "inc" })
  }
  decrement() {
    if (this.state.counter == 0) {
      this.setState({ counter: 0 })
    }
    else {
      this.setState({ counter: this.state.counter - 1, myStyle: "dec" })
    }
  }
  render() {
    return (
      <div>
        <button onClick={this.inc}> + </button>
        <span className={this.state.myStyle}>{this.state.counter}</span>
        <button onClick={this.dec}> - </button>
      </div>
    )
  }
}
