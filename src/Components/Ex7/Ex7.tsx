import React, { Component } from 'react';

interface IState {
  theme: 'light' | 'dark';
  language: 'english' | 'vietnamese';
}

export default class Ex7 extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      theme: 'light',
      language: 'english'
    };
  }

  render() {
    const { theme, language } = this.state;

    const getContent = () => {
      const isVietnamese = language === 'vietnamese';
      const isDark = theme === 'dark';

      return (
        <div style={{ background: isDark ? '#333' : '#fff', color: isDark ? '#fff' : '#000', padding: '20px' }}>
          <h1>Nền: {isVietnamese ? 'Sáng' : 'Morning'}</h1>
          <h2>Ngôn ngữ: {isVietnamese ? 'Tiếng Việt' : 'English'}</h2>
        </div>
      );
    };

    return (
      <div>
        {getContent()}
      </div>
    );
  }
}
