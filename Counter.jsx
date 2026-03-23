import { useState } from "react";

const Counter = () => {

    let nameOfStore = "Counter App with Tailwind CSS";
const [count, setCount] = useState(0);
// const increase = () => {
//   setCount(count + 1);
// };
//   const decrease = () => {
//     if (count > 0){
//   setCount(count - 1);
//     }
// };
  return (  
  <div className=" h-screen bg-fuchsia-500"> 
<h1 className="text-3xl text-center">{nameOfStore}</h1>
<div className="space-x-6 text-center mt-24">
    <button onClick ={() => setCount(count > 0 && count - 1)}
     className="w-28 bg-green-500 h-12 text-white text-4xl rounded-lg"> - </button>
    <span className="font-bold text-4xl"> {count} </span>
    <button onClick ={() => setCount(count + 1)}
     className="w-28 bg-red-500 h-12 text-white text-4xl rounded-lg"> + </button>
</div>
  </div>
  );
};
export default Counter;


//usestate is a React hook that allows you to add state to functional components. It returns an array with two elements: the current state value and a function to update that value. You can use it to manage and update state in your React components, enabling dynamic behavior and interactivity.