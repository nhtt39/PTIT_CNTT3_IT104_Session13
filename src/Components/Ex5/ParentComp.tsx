import React, { Component } from 'react';
import ChildComp from './ChildComp';

interface IProduct {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface IState {
  product: IProduct;
}

export default class ParentComp extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      product: {
        id: 1,
        name: 'Bưởi ba roi',
        price: 12000,
        quantity: 6
      }
    };
  }

  render() {
    const { id, name, price, quantity } = this.state.product;
    return (
      <div>
        <h1>Dữ liệu trong component con</h1>
        <ChildComp id={id} name={name} price={price} quantity={quantity} />
      </div>
    );
  }
}
