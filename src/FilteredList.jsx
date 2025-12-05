import React, { Component } from 'react';
import List from './List';

class FilteredList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      search: "",
      type: "All"
    };
  }

  // Sets the state whenever the user types on the search bar
  onSearch = (event) => {
    this.setState({ search: event.target.value.toLowerCase() });
  }

  // Sets the state whenever the user selects a filter option
  onFilter = (event) => {
    this.setState({ type: event.target.value });
  }

  // Function that filters the produce list by both search and type
  filterItem = (item) => {
    // Check if the item matches the search term
    const matchesSearch = item.name.toLowerCase().includes(this.state.search);
    
    // Check if the item matches the type filter
    const matchesType = this.state.type === "All" || item.type === this.state.type;
    
    // Return true only if both conditions are met
    return matchesSearch && matchesType;
  }

  render() {
    return (
      <div className="filter-list" style={{
        maxWidth: '800px',
        margin: '40px auto',
        padding: '30px',
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{
          textAlign: 'center',
          color: '#2d3748',
          marginBottom: '30px',
          fontSize: '36px',
          fontWeight: 'bold'
        }}>
          Produce Filter
        </h1>
        
        <div style={{
          display: 'flex',
          gap: '15px',
          marginBottom: '30px',
          flexWrap: 'wrap'
        }}>
          <input 
            type="text" 
            placeholder="Search for produce..." 
            onChange={this.onSearch}
            style={{
              flex: '1',
              minWidth: '200px',
              padding: '12px 20px',
              fontSize: '16px',
              border: '2px solid #e2e8f0',
              borderRadius: '10px',
              outline: 'none',
              transition: 'border-color 0.3s ease'
            }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
          />
          
          <select
            value={this.state.type}
            onChange={this.onFilter}
            style={{
              minWidth: '150px',
              padding: '12px 20px',
              fontSize: '16px',
              border: '2px solid #e2e8f0',
              borderRadius: '10px',
              outline: 'none',
              backgroundColor: 'white',
              cursor: 'pointer',
              fontWeight: '500',
              color: '#2d3748'
            }}
          >
            <option value="All">Filter: All</option>
            <option value="Fruit">Filter: Fruit</option>
            <option value="Vegetable">Filter: Vegetable</option>
          </select>
        </div>
        
        <div style={{
          background: '#f7fafc',
          padding: '20px',
          borderRadius: '10px',
          minHeight: '200px'
        }}>
          <List items={this.props.items.filter(this.filterItem)} />
        </div>
      </div>
    );
  }
}

export default FilteredList;