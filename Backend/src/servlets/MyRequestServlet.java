package servlets;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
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
import java.util.Arrays;
import java.util.List;

public class MyRequestServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse res) throws ServletException, IOException {

        res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
        res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type");
        res.setHeader("Access-Control-Allow-Credentials", "true");

        res.setContentType("application/json");
        PrintWriter writer = res.getWriter();
        JSONArray resArray = new JSONArray();
        JSONObject responseJson = new JSONObject();

        List<Request> requests = new ArrayList<>();

        HttpSession session = req.getSession(false);

        if(session != null &&
                session.getAttribute("userEmail") != null
        ){
            String email = session.getAttribute("userEmail").toString();

            try {
                Connection connection = DBConnection.getConnector();
                String sqlQuery = "select * from document_request where email = ?";
                PreparedStatement preparedStatement = connection.prepareStatement(sqlQuery);

                preparedStatement.setString(1,email);

                ResultSet rs = preparedStatement.executeQuery();

                while (rs.next()) {
                    requests.add(new Request(rs.getString("email"),
                            rs.getString("document_type"),
                            rs.getString("reason"),
                            rs.getTimestamp("request_date"),
                            rs.getString("status"),
                            rs.getInt("id")
                            )
                    );
                }

                for(Request data: requests){
                    JSONObject jsonData = new JSONObject();
                    jsonData.put("email",data.getEmail());
                    jsonData.put("document_type",data.getDocumentType());
                    jsonData.put("reason",data.getReason());
                    jsonData.put("request_date",data.getRequestDate());
                    jsonData.put("status",data.getStatus());
                    jsonData.put("requestId",data.getRequestId());

                    resArray.put(jsonData);
                }

                connection.close();
                preparedStatement.close();
                rs.close();

            }catch (Exception e){
                e.printStackTrace();
                responseJson.put("message","your requests list failed");
                responseJson.put("success",false);
                writer.print(responseJson.toString());
                return;
            }
        }else {
            responseJson.put("message","Server error");
            responseJson.put("success",false);
            writer.print(responseJson.toString());
            return;
        }

        responseJson.put("requests",resArray);
        responseJson.put("success",true);
        writer.print(responseJson.toString());
    }
}
