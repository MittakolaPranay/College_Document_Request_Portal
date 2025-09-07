import { useEffect, useState } from "react";
import UserInfo from "../Components/UserInfo";
import RequestForm from "../Components/RequestForm";
import MyRequests from "../Components/MyRequests";
import Navbar from "../Components/NavBar";
import ToastAlert from "../Components/ToastAlert";

function StudentDashboard() {
  const [userInfo, setUserInfo] = useState({
    email: "",
    name: "",
    role: "",
  });

  const [myRequests, setMyRequests] = useState(false);

  const [toast, setToast] = useState({
    show: false,
    bg: ""
  });

  let handleClose = (e) => {
    setToast((prevToast) => {
      return { ...prevToast, show: false };
    })
  }

  let handleMyRequests = (e) => {
    setMyRequests(!myRequests);
  }

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const url = "http://localhost:8080/backend/student";
        const req = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          },
          credentials: "include"
        });

        const res = await req.json();

        setToast(() => {
          return { show: true, bg: res.success ? "success" : "danger" };
        })

        if (res.status) {
          setUserInfo({
            name: res.name,
            email: res.email,
            role: res.role
          });
        } else {
          console.log("User not logged in or session expired");
        }
      } catch (e) {
        console.error("Error fetching user info:", e);
      }
    };

    fetchUserInfo();
  }, []);


  return (
    <div className="container">
      {
        userInfo.role != "student" ?
          <ToastAlert show={toast.show} bg={toast.bg} message={"Session not found"} onClose={handleClose} /> :
          <div className="container mt-5 d-flex flex-column gap-3">
            <Navbar />
            <div className="align-self-end">
              <button className={!myRequests ? "btn btn-success" : "btn btn-danger"} onClick={handleMyRequests}>{!myRequests ? "See My Requets" : "Back"}</button>
            </div>
            {
              !myRequests ? <section>
                <UserInfo
                  role={userInfo.role}
                  name={userInfo.name}
                  email={userInfo.email}
                />
                <RequestForm />
              </section> : <section>
                <MyRequests />
              </section>
            }
          </div>
      }
    </div>
  );
}

export default StudentDashboard;
