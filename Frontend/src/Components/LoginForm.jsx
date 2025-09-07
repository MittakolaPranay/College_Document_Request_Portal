import { useState } from "react";
import { useNavigate } from "react-router-dom";


function LoginForm() {

  let [loginForm, setloginForm] = useState({
    email: "",
    password: ""
  });

  let handleLoginForm = (e) => {
    setloginForm((prevData) => {
      return { ...prevData, [e.target.name]: e.target.value }
    })
  };


  let [alertType,setAlertType] = useState("");

  let [alertMessage,setAlertMessage]  =useState("");

  let navigate = useNavigate();


  let handleSubmit = async (e) => {
    e.preventDefault();

    let formData = new URLSearchParams();
    formData.append("email", loginForm.email);
    formData.append("password", loginForm.password);

    let url = "http://localhost:8080/backend/login";

    try {
      let req = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: formData.toString(),
        credentials: "include"
      });

      let res = await req.json();

      if(res.success && res.role == "student"){
        navigate("/student");
      }

      else if (res.success && res.role == "admin"){
        navigate("/admin");
      }

      else {
        setAlertMessage(res.message);
        setAlertType("danger");
      }

    }catch (e) {
      console.log(e);
    }
  }


  return (
    <>
      <form className=" form container-sm " onSubmit={handleSubmit}>
        <div className="input-group mb-3">
          <span className="input-group-text" id="basic-addon1">@email</span>
          <input
            type="email"
            className="form-control"
            placeholder="Email"
            aria-label="Email"
            aria-describedby="basic-addon1"
            id="validationCustom01"
            name="email"
            value={loginForm.email}
            onChange={handleLoginForm}
          />
          <div className="valid-feedback">

          </div>
        </div>


        <div className="input-group mb-3">
          <span className="input-group-text" id="basic-addon1">Password</span>
          <input
            type="password"
            className="form-control"
            placeholder="Password"
            aria-label="Password"
            aria-describedby="basic-addon1"
            name="password"
            value={loginForm.password}
            onChange={handleLoginForm}
          />
        </div >

        <div className="input-group  d-flex justify-content-center" >
          <button className="btn btn-success text-white" type="submit">Login</button>
        </div>

      </form>


      {alertMessage && (
        <div className={`alert alert-${alertType}  mt-5 alert-dismissible fade show`} role="alert">
          {alertMessage}
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="alert"
            aria-label="Close"
            onClick={() => setAlertMessage("")}
          ></button>
        </div>
      )}


    </>
  )
}

export default LoginForm;