import React from 'react';
import RegistrationForm from './RegistrationForm';
import './main.css';   // ⬅️ use ONE global stylesheet only

function App() {
  return (
    <div className="app-container">
      <div className="content-wrapper">
        <h1>Course Registration System</h1>
        <RegistrationForm />
      </div>
    </div>
  );
}

export default App;
