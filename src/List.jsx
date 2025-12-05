import React, { Component } from 'react';

class List extends Component {
  renderList() {
    const items = this.props.items.map((item, index) => {
      return (
        <li 
          key={item.name}
          style={{
            padding: '15px 20px',
            marginBottom: '10px',
            background: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            transition: 'all 0.3s ease',
            cursor: 'pointer',
            listStyle: 'none'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateX(5px)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateX(0)';
            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
          }}
        >
          <span style={{
            fontSize: '18px',
            fontWeight: '500',
            color: '#2d3748'
          }}>
            {item.name}
          </span>
          <span style={{
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: 'bold',
            backgroundColor: item.type === 'Fruit' ? '#fef3c7' : '#d1fae5',
            color: item.type === 'Fruit' ? '#92400e' : '#065f46'
          }}>
            {item.type}
          </span>
        </li>
      );
    });
    
    return items.length > 0 ? items : (
      <div style={{
        textAlign: 'center',
        padding: '40px',
        color: '#718096',
        fontSize: '18px'
      }}>
        No items found
      </div>
    );
  }

  render() {
    return (
      <ul style={{
        padding: '0',
        margin: '0'
      }}>
        {this.renderList()}
      </ul>
    );
  }
}

export default List;