import { useEffect, useState } from "react";
import UserInfo from "../Components/UserInfo";
import ToastAlert from "../Components/ToastAlert";
import NavBar from "../Components/NavBar";
import RequestTable from "../Components/RequestTable";

function AdminDashboard() {

    let [userInfo, setUserInfo] = useState({
        name: "",
        email: "",
        role: ""
    });

    const [toast, setToast] = useState({
        show: false,
        bg: "success"
    });


    let handleClose = (e) => {
        setToast((prevToast) => {
            return { ...prevToast, show: false };
        })
    }

    useEffect((e) => {
        async function loadSession() {
            const url = "http://localhost:8080/backend/student";

            try {
                let req = await fetch(url,
                    {
                        method: "GET",
                        headers: {
                            "Content-Type": "application/x-www-form-urlencoded"
                        },
                        credentials: "include"
                    }
                );
                let res = await req.json();

                setUserInfo(() => {
                    return {
                        name: res.name,
                        role: res.role,
                        email: res.email
                    }
                });


                setToast({
                    show: true,
                    message: res.message || "",
                    bg: res.status ? "success" : "danger"
                });


            }
            catch (e) {
                console.log(e);
                <ToastAlert
                    show={toast.show}
                    message={"Session not found"}
                    onClose={handleClose}
                    bg="danger"
                />
            }

        }

        loadSession();
    }, [])
    return <div className="container">

        {userInfo.role != "admin" ?
            <ToastAlert
                show={toast.show}
                message={"Session not found"}
                onClose={handleClose}
                bg="danger"
            /> :
            <div className="container mt-5">
                <NavBar />
                <UserInfo
                    role={userInfo.role}
                    name={userInfo.name}
                    email={userInfo.email}
                />
                <RequestTable />
            </div>
        }
    </div>

}

export default AdminDashboard;