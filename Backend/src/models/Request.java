package models;
import java.sql.Timestamp;

public class Request {
    private int requestId;
    private String email;
    private String documentType;
    private String reason;
    private String status;
    private Timestamp requestDate;

    public Request(String email,String documentType, String reason, Timestamp requestDate, String status,int requestId) {
        this.documentType = documentType;
        this.email = email;
        this.reason = reason;
        this.requestDate = requestDate;
        this.status = status;
        this.requestId = requestId;
    }

    public String getDocumentType() {
        return documentType;
    }

    public String getEmail() {
        return email;
    }

    public String getReason() {
        return reason;
    }

    public Timestamp getRequestDate() {
        return requestDate;
    }

    public int getRequestId() {
        return requestId;
    }

    public String getStatus() {
        return status;
    }
}
