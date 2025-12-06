import { useState } from 'react';

function Name() {
  const [Name,setName] = useState("Name"); 

  function SurName() {
    setName("Dulipudi"); 
  }

  function LastName() {
    setName("PAVANI");  
  }

  function FullName() {
    setName("Dulipudi Pavani"); 
    }

  return (
    <div>
      <h2> Student Name : {Name}</h2>
      <button onClick={SurName}>Sur Name</button>
      <button onClick={LastName}>Last Name</button>
      <button onClick={FullName}>Full Name</button>
    </div>
  );
}
export default Name