import {useState} from "react";

export default function LudoBoard(){
    const[moves ,setMoves] = useState({blue:0 , yellow :0 , green : 0, red : 0 });

    let updateBlue= () => {

    console.log(`moves.blue = ${moves.blue}`);
    setMoves((prevMoves) => {
      return {...moves , blue : moves.blue += 1 }
    });
    }

    let updateYellow= () => {

    console.log(`moves.Yellow = ${moves.yellow}`);
    setMoves((prevMoves) => {
      return {...moves , yellow : moves.yellow += 1 }
    });
    }

    let updateGreen= () => {

    console.log(`moves.Green= ${moves.green}`);
    setMoves((prevMoves) => {
      return {...moves , green : moves.green += 1 }
    });
    }

    let updateRed= () => {

    console.log(`moves.red = ${moves.red}`);
    setMoves((prevMoves) => {
      return {...moves , red : moves.red += 1 }
    });
    }
    return(
      <>
        <p>Game Begins!</p>
        <p>Blue moves :{moves.blue} </p>
        <button style={{backgroundColor : "blue"}} onClick = {updateBlue}>+1</button>
        <p>Yellow moves : {moves.yellow}</p>
        <button  style={{backgroundColor : "yellow", color:"black"}} onClick = {updateYellow}>+1</button>
        <p>Green moves :{moves.green} </p>
        <button  style={{backgroundColor : "green"}} onClick = {updateGreen}>+1</button>
        <p>Red moves : {moves.red}</p>
        <button  style={{backgroundColor : "red"}} onClick = {updateRed}>+1</button>
      </>
    )
}