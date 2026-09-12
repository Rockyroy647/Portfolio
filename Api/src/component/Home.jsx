import axios from "axios";
import { useEffect, useState } from "react";

function Home(){

let[data,setdata]= useState([])

useEffect(()=>{
    axios.get("https://jsonplaceholder.typicode.com/todos")
    .then((shyam)=>setdata(shyam.data))
    .catch((err) => console.log("this is error"))
},[])

    return(
        <>
        <h1>hello baby home page</h1>
       <table border="cd">
        
            <tr>
                <th>id</th>
                <th>title</th>
                <th>completed</th>
            </tr>
       
        {
            data.map((itam)=>(
                <tr>
                    <td>{itam.id}</td>
                    <td>{itam.title}</td>
                    <td>{itam.completed}</td>
                </tr>
            ))
        }
       </table>


        </>
    )
}
export default Home;