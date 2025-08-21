import React, { Component } from 'react';

interface IState {
  companyName: string;
}

export default class UpdateState extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      companyName: 'Rikkei Academy'
    };
  }

  handleChange = () => {
    this.setState(prevState => ({
      companyName: prevState.companyName === 'Rikkei Academy' ? 'Rikkei Soft' : 'Rikkei Academy'
    }));
  };

  render() {
    return (
      <div>
        <h1>Tên công ty: {this.state.companyName}</h1>
        <button onClick={this.handleChange}>Change</button>
      </div>
    );
  }
}
