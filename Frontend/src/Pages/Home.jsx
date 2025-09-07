import LoginForm from '../Components/LoginForm';
import RegisterForm from '../Components/RegisterForm';
import { useState } from 'react';
import "./home.css";

export default function Home() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="home container mt-5 p-3 d-flex flex-column justify-content-center align-items-center">
      <div className="text-center">
        <h2>College Document Portal</h2>
        <div className="btn-group mt-3">
          <button className={isLogin ? "btn btn-success" : "btn btn-outline-success"} onClick={() => setIsLogin(true)}>Login</button>
          <button className={!isLogin ? "btn btn-success" : "btn btn-outline-success"} onClick={() => setIsLogin(false)}>Register</button>
        </div>
      </div>

      <div className="mt-5">
        {isLogin ? <LoginForm /> : <RegisterForm />}
      </div>
    </div>
  );
}

