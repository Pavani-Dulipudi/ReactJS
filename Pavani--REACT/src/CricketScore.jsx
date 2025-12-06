import { useState } from "react";
function Score(){
    const {score,setScore}=useState(0);
    const handlefour=()=>{
        setScore(score+4);
    };
    const handlesix=()=>{
        setScore(score+6);

    };
    const handleout=()=>{
        setScore(0);

    };
    return (
        <div>
            <h1 id="score">{score}</h1>
            <button id="four"onclick="{handlefour}">four</button>
            <button id="six"onclick="{handlesix}">six</button>
            <button id="out"onclick="{handleout}">out</button>
        </div>
    );
    }