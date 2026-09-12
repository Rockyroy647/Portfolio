import { obdata } from "../../main";
function Child1(){
    return(
        <>
<h1>child page</h1>
        
<obdata.Consumer>
    {
    (data) => <h1> my name {data}</h1> 
    }
</obdata.Consumer>

        </>
    )
}
export default Child1;