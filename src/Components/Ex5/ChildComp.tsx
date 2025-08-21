import React, { Component } from 'react';

interface IProps {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default class ChildComp extends Component<IProps> {
  render() {
    return (
      <div>
        <p>Id: {this.props.id}</p>
        <p>Product name: {this.props.name}</p>
        <p>Price: {this.props.price} đ</p>
        <p>Quantity: {this.props.quantity}</p>
      </div>
    );
  }
}
