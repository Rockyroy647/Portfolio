

function About(){

let person=[
    {
        name:"avdhesh",age:16,contact:123456,Image:myimg ,city:"indor"
    },
    {
     name:"sauravh" ,age:28,contact:123433567,Image:myimg,city:"bhopal"
    }
]



    return(
        <>
 <h1>about page</h1>
{
    person.map((e)=>(

        <div>
            <img src={e.Image} alt="" />
            <h2>{e.name}</h2>
            <h3>{e.age}</h3>
            <h4>{e.contact}</h4>
        </div>
    ))
   

}
        
    </>
)
}
export default About;