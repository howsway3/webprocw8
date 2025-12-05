import React, { Component } from 'react';
import './App.css';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';

const produce = [
  {name: "Apple", type: "Fruit"},
  {name: "Pineapple", type: "Fruit"},
  {name: "Banana", type: "Fruit"},
  {name: "Pear", type: "Fruit"},
  {name: "Strawberry", type: "Fruit"},
  {name: "Orange", type: "Fruit"},
  {name: "Lettuce", type: "Vegetable"},
  {name: "Cucumber", type: "Vegetable"},
  {name: "Eggplant", type: "Vegetable"},
  {name: "Squash", type: "Vegetable"},
  {name: "Bell pepper", type: "Vegetable"},
  {name: "Onion", type: "Vegetable"}
];

class App extends Component {
  render() {
    return (
      <div className="App" style={{
        minHeight: '100vh',
        background: 'linear-gradient(to bottom, #f0f9ff, #e0f2fe)',
        padding: '20px'
      }}>
        <header style={{
          textAlign: 'center',
          marginBottom: '40px'
        }}>
          <h1 style={{
            fontSize: '48px',
            color: '#1e293b',
            marginBottom: '10px',
            fontWeight: 'bold'
          }}>
            React CW08 Assignment
          </h1>
          <p style={{
            fontSize: '18px',
            color: '#64748b'
          }}>
            Interactive Components Demo
          </p>
        </header>

        <HelloWorld name="[Irfan Bhuiyan]" />
        
        <Counter />
        
        <FilteredList items={produce} />
        
        <footer style={{
          textAlign: 'center',
          marginTop: '60px',
          padding: '20px',
          color: '#64748b'
        }}>
          <p>Web Pro 25 - React Assignment</p>
        </footer>
      </div>
    );
  }
}

export default App;