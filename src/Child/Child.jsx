import React from 'react';
import "../App.css";

export default function Child(props) {
  let { personDate } = props;
  const { name, age, salary } = personDate;

  return (
    <div className="p-4 border border-gray-300 rounded m-2">
      <h3 className="text-xl font-bold">Child Component</h3>
      <h2>Name: {name}</h2>
      <h2>Age: {age}</h2>
      <h2>Salary: {salary}</h2>
    </div>
  );
}