import React, { useState } from 'react';

/**
 * Counter Component
 * Demonstrates:
 * 1. Functional Components
 * 2. State Management with useState Hook
 * 3. Event Handling (onClick button events)
 */
function Counter() {
  // Declare state variable 'count' initialized to 0
  const [count, setCount] = useState(0);

  // Event handler for Increment button click
  const handleIncrement = () => {
    setCount(prevCount => prevCount + 1);
  };

  // Event handler for Decrement button click
  const handleDecrement = () => {
    setCount(prevCount => prevCount - 1);
  };

  // Event handler for Reset button click
  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="counter-card">
      <h1 className="counter-heading">React Counter Application</h1>
      
      {/* Displaying Count State */}
      <div className="count-display-container">
        <span className={`count-value ${count > 0 ? 'positive' : count < 0 ? 'negative' : 'zero'}`}>
          {count}
        </span>
      </div>

      {/* Button Controls for Handling Click Events */}
      <div className="button-container">
        <button 
          className="btn btn-decrement" 
          onClick={handleDecrement}
        >
          - Decrement
        </button>

        <button 
          className="btn btn-reset" 
          onClick={handleReset}
        >
          Reset
        </button>

        <button 
          className="btn btn-increment" 
          onClick={handleIncrement}
        >
          + Increment
        </button>
      </div>
    </div>
  );
}

export default Counter;
