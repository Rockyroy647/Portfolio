
import { useNavigate } from "react-router-dom";

function Result() {

    let navigate = useNavigate();

    function submit(roy) {
        roy.preventDefault();

        navigate("/Main");
    }

    return (
        <>
            <div className="border-2 mt-3.5 m-120">

                <form onSubmit={submit}>

                    <h1 className="bg-blue-800 text-amber-50">
                        LOGIN
                    </h1>

                    <label>username :</label>

                    <input
                        type="text"
                        name="username"
                    />

                    <br />

                    <label>userpassword :</label>

                    <input
                        type="text"
                        name="userpassword"
                    />

                    <br />

                    <input
                        type="submit"
                        value="login"
                    />

                </form>

            </div>
        </>
    );
}

export default Result;

