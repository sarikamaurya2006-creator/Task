import { useState } from "react"

function ExpanceTracker(){
    const [expanse,setExpanse]=useState([]);
    return(
        <div className="card card-body col-lg-5">
          <h1>Total Expance</h1>
          <div className="card card-body">
            <h1 className="bg-dark text-light">Total Spent:</h1>
            <input type="text" placeholder="expanse title"/>
            
            <button onClick={()=>{setExpanse(expanse+1)}} className="btn btn-success">Add Expanse</button>
          </div>
        </div>
    )
}
export default ExpanceTracker