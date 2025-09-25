import { useState, useEffect } from "react";

function City(){

    const [city, setCity] = useState("");
    const [isHungry, setIsHungry] = useState(false)

    const submitCity=()=>{
        const cityInput =  document.getElementById("city").value;
        setCity(cityInput)
    }

    useEffect(()=>{
        const hungryStatus = isHungry ? "yes" : "No";
        document.getElementById("hungry").textContent = hungryStatus;
    }, [isHungry]);
    return(
       <div>
            <h1>City: {city}</h1>
            <input type="city" id="city"/>
            <button onClick={submitCity}>Enter</button>


        <div>
            <p>Are you hungry? <span id="hungry"></span></p>

            <button onClick={()=>setIsHungry(true)}>Yes</button> 
            <button onClick={()=>setIsHungry(false)}>No</button>
        </div>
       </div>
    );
}

export default City;