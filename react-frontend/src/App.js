
import React, {useEffect, useState} from 'react';

function App(){
  const [message,setMessage] = useState("Loading...");

  useEffect(()=>{
    fetch("http://localhost:8080/api/hello")
    .then(res=>res.text())
    .then(data=>setMessage(data));
  },[]);

  return (
    <div>
      <h1>React + Spring Boot</h1>
      <h2>{message}</h2>
    </div>
  );
}

export default App;
