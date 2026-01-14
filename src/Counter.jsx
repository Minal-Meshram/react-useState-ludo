import { useState } from "react";

function init() {
    console.log("init was executed");
    return Math.random();
}
export default function Counter() {
    let [count, setCount] =  useState(init);//useState(0); //initialization
    console.log("Component is rendered1");
    console.log(`count = ${count}`);


    let inCount = () => {
        //callback updation
        setCount((currCount) => {
            return currCount + 1;
        });
         setCount((currCount) => {
            return currCount + 1;
        });
        // setCount(count + 1);
        // console.log(`inside inCount , count = ${count}`);
        // count += 1;
        // console.log(count);
    };
    return (
        <div>
            <h3>Count = {count} </h3>
            <button onClick={inCount}>Increase Count</button>
        </div>
    )
}