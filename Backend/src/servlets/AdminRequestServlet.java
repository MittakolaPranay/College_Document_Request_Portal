package servlets;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import models.Request;
import org.json.JSONArray;
import org.json.JSONObject;
import utils.DBConnection;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;

public class AdminRequestServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse res) throws ServletException, IOException {

        res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
        res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type");
        res.setHeader("Access-Control-Allow-Credentials", "true");

        res.setContentType("application/json");
        PrintWriter writer = res.getWriter();
        JSONObject jsonResponse = new JSONObject();
        JSONArray jsonArray = new JSONArray();


        try (
                Connection connection = DBConnection.getConnector();
                PreparedStatement preparedStatement = connection.prepareStatement("select * from document_request");
                ResultSet rs = preparedStatement.executeQuery();
                ) {

            List<Request> requests = new ArrayList<>();

            while(rs.next()) {
                requests.add(new Request(rs.getString("email"),
                        rs.getString("document_type"),
                        rs.getString("reason"),
                        rs.getTimestamp("request_date"),
                        rs.getString("status"),
                        rs.getInt("id")
                        ));
            }

            for(Request request: requests){
                JSONObject jsonObject = new JSONObject();
                jsonObject.put("email",request.getEmail());
                jsonObject.put("document_type",request.getDocumentType());
                jsonObject.put("purpose",request.getReason());
                jsonObject.put("status",request.getStatus());
                jsonObject.put("requestId",request.getRequestId());
                jsonArray.put(jsonObject);
            }
            

        }catch (Exception e){
            e.printStackTrace();
            jsonResponse.put("success",false);
            jsonResponse.put("message","cannot extract document request table");
        }
        
        jsonResponse.put("requests",jsonArray);
        jsonResponse.put("success",true);

        writer.print(jsonResponse.toString());
        writer.flush();
    }
}
