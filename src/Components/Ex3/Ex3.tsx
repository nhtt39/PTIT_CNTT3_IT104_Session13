import React, { Component } from 'react';

interface IUser {
  id: number;
  name: string;
  age: number;
}

interface IState {
  users: IUser[];
}

export default class Ex3 extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      users: [
        { id: 1, name: 'Nhat', age: 21 },
        { id: 2, name: 'Duy', age: 19 },
        { id: 3, name: 'Huy', age: 19 }
      ]
    };
  }

  render() {
    return (
      <div>
        <h1>Danh sách người dùng</h1>
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Age</th>
            </tr>
          </thead>
          <tbody>
            {this.state.users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
