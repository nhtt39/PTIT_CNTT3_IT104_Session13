import React, { Component } from 'react';

interface ITodo {
  id: number;
  task: string;
  assignee: string;
  status: boolean;
  createdAt: string;
}

interface IState {
  todos: ITodo[];
}

export default class TodoList extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      todos: [
        {
          id: 1,
          task: 'Thiet ke giao dien Header',
          assignee: 'Nguyen Van A',
          status: true,
          createdAt: new Date('2024-03-21T13:12:00').toLocaleString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          })
        },
        {
          id: 2,
          task: 'Thiet ke giao dien Footer',
          assignee: 'Nguyen Van B',
          status: false,
          createdAt: new Date('2024-03-21T15:10:50').toLocaleString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          })
        }
      ]
    };
  }

  render() {
    return (
      <div>
        <h1>Todo List</h1>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>STT</th>
              <th>Tên công việc</th>
              <th>Người thực hiện</th>
              <th>Trạng thái</th>
              <th>Thời gian tạo</th>
              <th>Chức năng</th>
            </tr>
          </thead>
          <tbody>
            {this.state.todos.map(todo => (
              <tr key={todo.id} style={{ border: '1px solid #ddd' }}>
                <td>{todo.id}</td>
                <td>{todo.task}</td>
                <td>{todo.assignee}</td>
                <td style={{ color: todo.status ? 'green' : 'red' }}>
                  {todo.status ? 'Hoàn thành' : 'Chưa hoàn thành'}
                </td>
                <td>{todo.createdAt}</td>
                <td>
                  <button>Sửa</button>
                  <button>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
