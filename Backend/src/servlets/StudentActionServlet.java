package servlets;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.json.JSONObject;

import java.io.IOException;
import java.io.PrintWriter;

public class StudentActionServlet extends HttpServlet {

    // Handles preflight CORS requests
    @Override
    protected void doOptions(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        setCorsHeaders(response);
    }

    // Handles actual GET request
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        setCorsHeaders(response);
        response.setContentType("application/json");

        HttpSession session = request.getSession(false);
        JSONObject jsonObject = new JSONObject();
        PrintWriter writer = response.getWriter();

        if (session != null &&
                session.getAttribute("userName") != null &&
                session.getAttribute("userEmail") != null &&
                session.getAttribute("userRole") != null) {

            jsonObject.put("status", true);
            jsonObject.put("name", session.getAttribute("userName"));
            jsonObject.put("email", session.getAttribute("userEmail"));
            jsonObject.put("role", session.getAttribute("userRole"));
        } else {
            jsonObject.put("status", false);
            jsonObject.put("message", "User session not found or expired.");
        }

        writer.print(jsonObject.toString());
        writer.flush();
    }

    private void setCorsHeaders(HttpServletResponse response) {
        response.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
        response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        response.setHeader("Access-Control-Allow-Headers", "Content-Type");
        response.setHeader("Access-Control-Allow-Credentials", "true");
    }
}

