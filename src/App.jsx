import React from 'react';
import Users from './component/Users';
const fethdata = fetch("http://localhost:3000/users").then(res=>res.json())
const App = () => {
  return (
    <div>
      <Users fethdata={fethdata} />
    </div>
  );
};

export default App;