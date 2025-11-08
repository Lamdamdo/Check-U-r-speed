import { useState, useRef } from "react";

export default function Player() {
 const playerName = useRef("");
 const [name, setName] = useState("Enter Player Name");
//  const [submitted, setSubmitted] = useState(false);

//  function handleSetName(event) {
//   setSubmitted(false);
//   setName(event.target.value);
//  }

 function handleclick() {
  setName(playerName.current.value);
  playerName.current.value =" "
 }

 return (
    <section id="player">
      {/* <h2>Welcome {submitted ? name : 'unknown entity'}</h2> */}
      <h2>Welcome {name ?? 'unknown entity'}</h2>
      <p>
        <input ref={playerName} 
        type="text" 
        // onChange={handleSetName} 
        // value={name}
        />
        <button onClick={handleclick}>Set Name</button>
      </p>
    </section>
  );
}
