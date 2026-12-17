import React from 'react'
import { useState, useEffect } from "react"

const Greetings = ({pageTitle, name}) => {
  const [fName, setFName] = useState("Joyce")
  const [lName, setLName] = useState("Arizo")
  const [contactNumber, setContactNumber] = useState("+639278682734")

  return (
    <div>
      <h1>Welcome to {pageTitle} Page!</h1>
      <h3>Greetings from: {name}</h3>

     
      {pageTitle === "DragonBall" && (
        <>
          <label>First Name</label>
          <input type="text" value={fName} onChange={(event) => setFName(event.target.value)}/>
          <h1>{fName}</h1>
        </>
      )}

   
      {pageTitle === "Naruto" && (
        <>
          <label>Naruto</label>
          <input type="text" value={lName} onChange={(event) => setLName(event.target.value)}/>
          <h1>{lName}</h1>
        </>
      )}
      
    
      {pageTitle === "Pokemon" && (
        <>
          <label>Pokemon</label>
          <input type="text" value={contactNumber} onChange={(event) => setContactNumber(event.target.value)}/>
          <h1>{contactNumber}</h1>
        </>
      )}
      
      
    </div>
  )
}


export default Greetings