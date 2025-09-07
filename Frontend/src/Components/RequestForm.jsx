import { useState } from "react";
import ToastAlert from "./ToastAlert";

function RequestForm() {
  const [requestForm, setRequestForm] = useState({
    docType: "",
    purpose: ""
  });

  const [toast, setToast] = useState({
    show: false,
    message: "",
    bg: "success"
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    let formData = new URLSearchParams();
    formData.append("document_type", requestForm.docType);
    formData.append("reason", requestForm.purpose);

    const url = "http://localhost:8080/backend/documentroot";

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

      setToast({
        show: true,
        message: res.message || "Request submitted!",
        bg: res.status ? "success" : "danger"
      });

      // Optionally reset form on success
      if (res.status) {
        setRequestForm({ docType: "", purpose: "" });
      }
    } catch (e) {
      setToast({
        show: true,
        message: "Network error. Please try again.",
        bg: "danger"
      });
    }

    setIsLoading(false);
  };

  const handleRequestForm = (e) => {
    setRequestForm((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value
    }));
  };

  const handleClose = () => {
    setToast((prev) => ({ ...prev, show: false }));
  };

  return (
    <div className="container mt-5">
      <h1>Request Form</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Document Type</label>
          <select
            className="form-select"
            name="docType"
            value={requestForm.docType}
            onChange={handleRequestForm}
            required
          >
            <option value="">Select Document Type</option>
            <option value="bonafide">Bonafide Certificate</option>
            <option value="transcript">Transcript</option>
            <option value="internship">Internship Letter</option>
            <option value="character">Character Certificate</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Purpose</label>
          <textarea
            className="form-control"
            name="purpose"
            rows="3"
            value={requestForm.purpose}
            onChange={handleRequestForm}
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="btn btn-success w-100"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2"></span>
              Submitting...
            </>
          ) : (
            <>
              <i className="fas fa-paper-plane me-2"></i>
              Submit Request
            </>
          )}
        </button>
      </form>

      <ToastAlert
        show={toast.show}
        onClose={handleClose}
        message={toast.message}
        bg={toast.bg}
      />
    </div>
  );
}

export default RequestForm;