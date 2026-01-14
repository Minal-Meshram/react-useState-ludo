import { use, useState } from "react"

export default function LudoBoard(){

    let [moves , setMoves] = useState({blue: 0, yellow :0, green : 0, red : 0});

let updateBlue = () =>{
    // console.log(`moves.blue${moves.blue}`);
    setMoves((prevMoves) => {
     return {  ...prevMoves, blue: prevMoves.blue + 1};
    }); //...prevMoves is spread return a new object to print current value
   
}


let updateYellow = () =>{
    // console.log(`moves.blue${moves.yellow}`);
    setMoves((prevMoves) => {
     return {  ...prevMoves, yellow: prevMoves.yellow + 1};
    }); //...prevMoves is spread return a new object to print current value
   
}

let updateGreen = () =>{
    // console.log(`moves.blue${moves.green}`);
    setMoves((prevMoves) => {
     return {  ...prevMoves, green: prevMoves.green + 1};
    }); //...prevMoves is spread return a new object to print current value
   
}


let updateRed = () =>{
    // console.log(`moves.blue${moves.red}`);
    setMoves((prevMoves) => {
     return {  ...prevMoves, red: prevMoves.red + 1};
    }); //...prevMoves is spread return a new object to print current value
   
}


    return (<div>

        <p>Game Begins</p>

        <p>Blue Moves = {moves.blue}</p>
        <button style={{backgroundColor: "blue"}} onClick={updateBlue}>+1=</button>

        <p>Yellow moves =  {moves.yellow}</p>
        <button style={{backgroundColor: "yellow", color: "black"}} onClick={updateYellow}>+1</button>

        <p>Green Moves=  {moves.green}</p>
        <button style={{backgroundColor: "green"}} onClick={updateGreen}>+1</button>

        <p>Red Moves =  {moves.red}</p>
        <button style={{backgroundColor: "red"}} onClick={updateRed}>+1</button>
    </div>)
}