import Table from 'react-bootstrap/Table';
import { useEffect, useState } from 'react';
import "./RequestTable.css"
import UploadComponent from './UploadComponent';

function RequestTable() {
    const [request, setRequest] = useState([]);
    const [loading, setLoading] = useState(true);
    const [adminAction, setAdminAction] = useState(true);
    const [upload, setUpload] = useState(false);
    const [requestId,setRequestId] = useState();


    useEffect(() => {
        async function loadTheRequests() {
            let url = "http://localhost:8080/backend/admin-requests";

            try {
                let req = await fetch(url, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded"
                    },
                    credentials: "include"
                });
                let res = await req.json();

                setRequest(res.requests || []);
            } catch (e) {
                console.log(e);
            } finally {
                setLoading(false);
            }
        }
        loadTheRequests();
    }, [adminAction]);

    const handleApprove = async (e) => {
        setRequestId(e.target.name)
        setUpload(true);
    };

    const handleReject = async (e) => {
        let url = "http://localhost:8080/backend/admin-action";

        let statusData = new URLSearchParams();
        statusData.append("status", "Rejected");
        statusData.append("id", e.target.name);

        try {
            let req = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                credentials: "include",
                body: statusData.toString()
            });

            let res = await req.json();
            setAdminAction(!adminAction)
        } catch (e) {
            console.log(e);
        }
    };

    let onUploadComplete = () => {
        setUpload(false);
        setAdminAction(!adminAction);
    }

    if (loading) {
        return (
            <div className="container mt-5 text-center">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (upload) {
        return <UploadComponent requestId={requestId} onUploadComplete={onUploadComplete}/>
    } else {
        return (
            <div className="container mt-5">
                <div className="table-responsive">
                    <Table striped bordered hover className='table table-dark'>
                        <thead>
                            <tr>
                                <th>Request Id</th>
                                <th>Email</th>
                                <th>Document Type</th>
                                <th>Purpose</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {request.map((req, idx) => (
                                <tr key={idx}>
                                    <td>{req.requestId}</td>
                                    <td>{req.email}</td>
                                    <td>{req.document_type}</td>
                                    <td>{req.purpose}</td>
                                    <td>
                                        <span className={`badge bg-${req.status === "Approved" ? "success" :
                                                req.status === "Rejected" ? "danger" : "warning"
                                            }`}>
                                            {req.status || "Pending"}
                                        </span>
                                    </td>
                                    <td className='d-flex gap-2 flex-wrap'>
                                        {(req.status === "pending") &&
                                            <>
                                                <button
                                                    className='btn btn-success btn-sm'
                                                    onClick={handleApprove}
                                                    name={req.requestId}
                                                >
                                                    Approve & upload
                                                </button>
                                                <button
                                                    className='btn btn-danger btn-sm'
                                                    onClick={handleReject}
                                                    name={req.requestId}
                                                >
                                                    Reject
                                                </button>
                                            </>
                                        }
                                        {req.status === "Approved" &&
                                            <span className="text-success">✓ Approved</span>
                                        }
                                        {req.status === "Rejected" &&
                                            <span className="text-danger">✗ Rejected</span>
                                        }
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>
            </div>
        );
    }
}

export default RequestTable;