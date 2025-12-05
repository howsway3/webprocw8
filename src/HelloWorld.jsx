import React, { Component } from 'react';

class HelloWorld extends Component {
  render() {
    return (
      <div style={{
        textAlign: 'center',
        padding: '30px',
        margin: '20px auto',
        maxWidth: '600px',
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        borderRadius: '15px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
      }}>
        <h1 style={{
          color: 'white',
          fontSize: '36px',
          fontWeight: 'bold',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
          margin: '0'
        }}>
          Hello, {this.props.name}!
        </h1>
        <p style={{
          color: 'rgba(255,255,255,0.9)',
          fontSize: '18px',
          marginTop: '10px'
        }}>
          Welcome to React
        </p>
      </div>
    );
  }
}

export default HelloWorld;