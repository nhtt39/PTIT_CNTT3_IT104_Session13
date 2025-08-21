import React, { Component } from 'react';

interface IState {
  hoVaTen: string;
}

export default class Ex1 extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      hoVaTen: 'Nguyễn Hoàng Nhật'
    };
  }

  render() {
    return (
      <div>
        <h1>Họ và tên: {this.state.hoVaTen}</h1>
      </div>
    );
  }
}
