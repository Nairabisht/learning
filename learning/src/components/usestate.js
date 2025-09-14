import React, { useEffect, useState,useRef} from "react";

// const initialTodos = [
//     {
//         id:1,
//         title:"todo",
//         complete:false,
//     },
//     {
//         id:2,
//         title:"todo2",
//         complete:false,
//     }
// ]
// const reducer =(state,action) =>{
//     switch (action.type){
//         case "COMPLETE":
//       return state.map((todo) => {
//         if (initialTodos.id === action.id) {
//           return { ...todo, complete: !todo.complete };
//         } else {
//           return todo;
//         }
//       });
//     default:
//       return state;
//     }
// }

const FavoriteColor = () => {

  const [car, setCar] = useState({
    brand:"Ford",
    model:"Mustang",
    year:"1945",
    color:"red"
  });
  
  const updateColor= () =>{
    setCar(peviousState =>{
     return{...peviousState,color:"blue"}
    });
  }

//   const [count, setCount] = useState(0);


//   useEffect(() =>{
//     let timer=setTimeout(() => {
//         setCount(() => count+1)
//     },1000);

//   return () => clearTimeout(timer)
// });
// const [inputValue,setInputValue] = useState("");
// const count =useRef(0);

// useEffect(() => {
//     count.current=count.current+1;
// });
const [inputValue,setInputValue]=useState("");
const previousInputValue = useRef("");
useEffect(() => {
    previousInputValue.current = inputValue;
},[inputValue])
  return (
    <>
    <div style={{ textAlign: "center", marginTop: "50px" }}>
     <input type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}/>
        <h2>Current Val : {inputValue}</h2>
        <h2>Previos Val : {previousInputValue.current}</h2>

     <h1>What's Your Favorite Color?</h1>
      <p>Your current favorite Car is: <strong>{car.brand},Model:{car.model} from Year {car.year} color {car.color}</strong></p>
      <div style={{ marginTop: "20px" }}>
        <button onClick={updateColor} style={{ margin: "0 10px" }}>
          Red
        </button>
      </div>
    </div>
    </>
  );
};

export default FavoriteColor;
