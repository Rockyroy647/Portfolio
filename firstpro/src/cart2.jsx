function Cart2 (props){
    return(

<div className="image">
    <img src={props.image} alt="collage" />
    
        <h1>this second page</h1>
       <h3> collage {props.collage}</h3>
<h3>fee{props.fee}</h3>


        </div>
    )
}
export default Cart2;