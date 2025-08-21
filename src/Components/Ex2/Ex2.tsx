import React, { Component } from 'react';

interface IState {
  id: number;
  ten: string;
  ngaySinh: string;
  diaChi: string;
}

export default class Ex2 extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      id: 1,
      ten: 'Nguyễn Hoàng Nhật',
      ngaySinh: '07/01/2004',
      diaChi: 'Hai Bà Trưng, Hà Nội'
    };
  }

  render() {
    return (
      <div>
        <h1>Thông tin cá nhân</h1>
        <p>id: {this.state.id}</p>
        <p>Tên: {this.state.ten}</p>
        <p>Ngày sinh: {this.state.ngaySinh}</p>
        <p>Địa chỉ: {this.state.diaChi}</p>
      </div>
    );
  }
}
