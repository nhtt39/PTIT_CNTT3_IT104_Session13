import React, { Component } from 'react';

interface IProps {
  name: string;
}

export default class ChildComp extends Component<IProps> {
  render() {
    return (
      <div>
        <h1>Họ và tên bên component con: {this.props.name}</h1>
      </div>
    );
  }
}
