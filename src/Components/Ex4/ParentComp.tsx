import React, { Component } from 'react';
import ChildComp from './ChildComp';

interface IState {
  name: string;
}

export default class ParentComp extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      name: 'Nguyễn Văn Nam'
    };
  }

  render() {
    return (
      <div>
        <h1>Họ và tên bên component cha: {this.state.name}</h1>
        <ChildComp name={this.state.name} />
      </div>
    );
  }
}
