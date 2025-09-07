package servlets;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.json.JSONObject;

import java.io.IOException;
import java.io.PrintWriter;

public class LogoutServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {



        resp.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
        resp.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        resp.setHeader("Access-Control-Allow-Headers", "Content-Type");
        resp.setHeader("Access-Control-Allow-Credentials", "true");



        HttpSession session = req.getSession(false);

        resp.setContentType("application/json");
        JSONObject jsonResponse = new JSONObject();
        PrintWriter writer = resp.getWriter();

        if(session != null &&
                session.getAttribute("userName") != null &&
                session.getAttribute("userEmail") != null &&
                session.getAttribute("userRole") != null
        ) {
            session.invalidate();
            jsonResponse.put("message","Logout successfully completed");
        }else {
            jsonResponse.put("message","No active session found");
        }

        try{
            writer.print(jsonResponse.toString());
        }catch (Exception e){
            writer.print("server error");
            e.printStackTrace();
        }
    }
}
