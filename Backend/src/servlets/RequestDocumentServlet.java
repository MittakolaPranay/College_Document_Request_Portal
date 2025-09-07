package servlets;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.*;
import org.json.JSONObject;
import utils.DBConnection;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;

public class RequestDocumentServlet extends HttpServlet {
    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse res) throws ServletException, IOException {

        JSONObject jsonResponse = new JSONObject();
        res.setContentType("application/json");
        PrintWriter writer = res.getWriter();

        res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
        res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type");
        res.setHeader("Access-Control-Allow-Credentials", "true");


        // Check session
        HttpSession session = req.getSession(false);

        String documentType = req.getParameter("document_type");
        String reason = req.getParameter("reason");


        if(session != null &&
                session.getAttribute("userEmail") != null
        ){
            String email = session.getAttribute("userEmail").toString();

            try {
                Connection connection = DBConnection.getConnector();
                String sqlQuery = "insert into document_request (email,document_type,reason) values (?,?,?)";
                PreparedStatement preparedStatement = connection.prepareStatement(sqlQuery);

                preparedStatement.setString(1,email);
                preparedStatement.setString(2,documentType);
                preparedStatement.setString(3,reason);

                int row = preparedStatement.executeUpdate();

                if(row > 0){
                    jsonResponse.put("status",true);
                    jsonResponse.put("message","Document request submitted successful");
                }else{
                    jsonResponse.put("status",false);
                    jsonResponse.put("message","Document request failed");
                }

            }catch (Exception e){
                e.printStackTrace();
                jsonResponse.put("status",false);
                jsonResponse.put("message", "Server error: " + e.getMessage());
            }
        }else {
            jsonResponse.put("status",false);
            jsonResponse.put("message","Session expired login again");
        }

        writer.print(jsonResponse.toString());
        writer.flush();
    }
}
