import { useEffect, useState } from "react";
import { Table, Badge, Button } from "react-bootstrap";
import "./MyRequests.css"; // We'll add custom CSS here

function MyRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/backend/requests", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => setRequests(data.requests || []));
  }, []);

  return (
    <div className="my-requests-container">
      <h2 className="mb-4">My Requests</h2>
      <div className="table-responsive custom-scroll">
        <Table striped bordered hover className="table table-dark mb-0">
          <thead>
            <tr>
              <th>Document Type</th>
              <th>Request Id</th>
              <th>Purpose</th>
              <th>Status</th>
              <th>Download</th>
            </tr>
          </thead>
          <tbody>
            {requests.map(req => (
              <tr key={req.id}>
                <td>{req.document_type}</td>
                <td>{req.requestId}</td>
                <td>{req.reason}</td>
                <td>
                  <Badge bg={
                    req.status === "Approved" ? "success" :
                    req.status === "Rejected" ? "danger" : "warning"
                  }>
                    {req.status}
                  </Badge>
                </td>
                <td>
                  {req.status === "pending" && (
                    <Button
                      className="disabled"
                      variant="primary"
                      size="sm"
                      href={`http://localhost:8080/backend/download?id=${req.id}`}
                      target="_blank"
                    >
                      Download
                    </Button>
                  )}
                  {
                    req.status === "Approved" && (
                      <Button
                      className="btn"
                      variant="primary"
                      size="sm"
                      href={`http://localhost:8080/backend/download?id=${req.id}`}
                      target="_blank"
                    >
                      Download
                    </Button>
                    )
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

export default MyRequests;