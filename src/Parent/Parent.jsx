import React, { useState } from "react";
import Child from "../Child/Child.jsx";
import "../App.css";

export default function Parent() {
  const [person, setPerson] = useState({
    name: 'Ammar',
    age: 20,
    salary: 1000 
  });

  return (
    <div className="p-6">
      <p className="text-2xl font-bold text-blue-600">Parent Component</p>
      <Child personDate={person} />
    </div>
  );
}