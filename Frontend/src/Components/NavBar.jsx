import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ToastAlert from './ToastAlert';

function NavBar() {
    const navigate = useNavigate();

    const [toast,setToast] = useState({
        show : false,
        message : "",
        bg : ""
    })

    const handleLogout = async(e) => {
        let url = "http://localhost:8080/backend/logout";

        try {
            let req = await fetch(url,{
                method : "GET",
                headers : {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                credentials : "include"
            });

            let res = await req.json();

            if(res.message === "Logout successfully completed") {
                navigate("/");
            }else {
                setToast({
                    show : true,
                    message : res.message,
                    bg : "danger"
                })
            }
        } catch(e) {
            console.log(e);
        }
    };

    let handleClose = () => {
        setToast({
            show : false,
            bg : "",
            message: ""
        })
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <span className="navbar-brand" style={{ cursor: 'pointer' }}>
                    <i className="fas fa-graduation-cap me-2"></i>
                    College Portal
                </span>
                
                <div className="ms-auto">
                    <button 
                        className="btn btn-outline-light"
                        onClick={handleLogout}
                    >
                        <i className="fas fa-sign-out-alt me-1"></i>
                        Logout
                    </button>
                </div>
            </div>
            <ToastAlert 
            show={toast.show} 
            message={toast.message} 
            bg={toast.bg}
            onClose={handleClose}
            />
        </nav>
    );
}

export default NavBar;