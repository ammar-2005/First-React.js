import React from 'react'
import app from './App.jsx'
import react ,{useState } from 'react';

export default function Home() { 
// hooks
const [contact, setContact] = useState(0);
const [name, setName] = useState('Ammar');


function ChangeContact() {
  setContact(contact +1);
}

function ChangeName() {
  setName('Ail' );
}

return (
<div className="home">
   <h1>home </h1>
   <p>Welcome to the home page</p>
   <p>Name: {name}</p>
   <p>Contact: {contact}</p>

   <button onClick={ChangeContact} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
      Change Contact
   </button>

   <button onClick={ChangeName} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
     Change Name
   </button>

 </div>

 )
}