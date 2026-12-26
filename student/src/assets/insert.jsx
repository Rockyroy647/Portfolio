import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Insert() {

    let [frmdata, setfrmdata] = useState({
        username: "",
        age: "",
        contact: "",
        city: ""
    });

    let navigate = useNavigate();

    function hinput(e) {

        let { name, value } = e.target;

        setfrmdata({
            ...frmdata,
            [name]: value
        });

    }

    function submit(e) {

        e.preventDefault();

        axios.post("http://localhost:3000/userinfo", frmdata)
            .then(() => {

                alert("Student added successfully");

                navigate("/show");

            })
            .catch((err) => {

                console.log(err);

            });

    }

    return (
        <>
            <h1>Add New Student</h1>

            <form onSubmit={submit}>

                <label>Name</label>
                <br />

                <input
                    type="text"
                    name="username"
                    value={frmdata.username}
                    onChange={hinput}
                />

                <br />
                <br />

                <label>Age</label>
                <br />

                <input
                    type="text"
                    name="age"
                    value={frmdata.age}
                    onChange={hinput}
                />

                <br />
                <br />

                <label>Contact</label>
                <br />

                <input
                    type="text"
                    name="contact"
                    value={frmdata.contact}
                    onChange={hinput}
                />

                <br />
                <br />

                <label>City</label>
                <br />

                <input
                    type="text"
                    name="city"
                    value={frmdata.city}
                    onChange={hinput}
                />

                <br />
                <br />

                <input
                    type="submit"
                    value="Add Student"
                />

            </form>
        </>
    );
}

export default Insert;
