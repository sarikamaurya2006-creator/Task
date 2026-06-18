import { useState } from "react";

function Star(){
    const[star,setStar]=useState(0);
    
    return(
        <div>
           <h1>Star Rating</h1> 
           <h2>{star}</h2>
           <div>
            
            {[...Array(5)].map((_, index) => {
          const starValue = index + 1;})}
           </div>
           <button onClick={()=>{setStar(star+1)}} className="btn btn-primary ">Rate me</button>
        </div>
    )
}
export default Star;