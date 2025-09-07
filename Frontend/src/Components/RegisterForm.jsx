import { useState } from "react";

function RegisterForm() {

  let [registrationForm, setRegistrationForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  let [alertType, setAlertType] = useState("");

  let [alertMessage, setAlertMessage] = useState("");



  let handleRegisterForm = (e) => {
    setRegistrationForm((prevData) => {
      return { ...prevData, [e.target.name]: e.target.value }
    });
  }

  let handleSubmit = async (e) => {

    e.preventDefault();

    let url = "http://localhost:8080/backend/register";

    let formData = new URLSearchParams();
    formData.append("name", registrationForm.name);
    formData.append("email", registrationForm.email);
    formData.append("password", registrationForm.password);
    formData.append("role", registrationForm.role);


    try {
      let req = await fetch(url,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          },
          body: formData.toString(),
          credentials: "include"
        }
      );
      let res = await req.json();
      setAlertMessage(res.message);

      if (res.success) {
        setAlertType("success");
      } else {
        setAlertType("danger");
      }

    }
    catch (e) {
      console.log(e)
    }
  }

  return (
    <>
      <form action="" onSubmit={handleSubmit}>
        <div className="input-group mb-3">
          <span className="input-group-text" id="basic-addon1">Username</span>
          <input
            type="text"
            className="form-control"
            placeholder="Username"
            aria-label="Username"
            aria-describedby="basic-addon1"
            value={registrationForm.name}
            name="name"
            onChange={handleRegisterForm}
          />
        </div>
        <div className="input-group mb-3">
          <span className="input-group-text" id="basic-addon1">@email</span>
          <input
            type="email"
            className="form-control"
            placeholder="Email"
            aria-label="Email"
            aria-describedby="basic-addon1"
            value={registrationForm.email}
            name="email"
            onChange={handleRegisterForm}
          />
        </div>
        <div className="input-group mb-3">
          <span className="input-group-text" id="basic-addon1">Password</span>
          <input
            type="password"
            className="form-control "
            placeholder="Password"
            aria-label="Password"
            aria-describedby="basic-addon1"
            value={registrationForm.password}
            name="password"
            onChange={handleRegisterForm}
          />
        </div>

        <div className="form-floating mb-3" id="floatingSelect">
          <select className="form-select " name="role" value={registrationForm.role} onChange={handleRegisterForm}>
            <option value="student">student</option>
            <option value="admin">admin</option>
          </select>
          <label htmlFor="floatingSelect">Select role</label>
        </div>

        <div className="input-group d-flex justify-content-center" >
          <button className="btn btn-success" type="submit">Register</button>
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

export default RegisterForm;