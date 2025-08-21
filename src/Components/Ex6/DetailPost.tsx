import React, { Component } from 'react';

interface IProps {
  id: number;
  title: string;
  content: string;
  author: string;
}

export default class DetailPost extends Component<IProps> {
  render() {
    return (
      <div style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px' }}>
        <p>Id: {this.props.id}</p>
        <p>Title: {this.props.title}</p>
        <p>Content: {this.props.content}</p>
        <p>Author: {this.props.author}</p>
      </div>
    );
  }
}
