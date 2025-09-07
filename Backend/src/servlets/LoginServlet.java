package servlets;


import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import utils.DBConnection;
import org.json.JSONObject;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

public class LoginServlet extends HttpServlet {
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        response.setContentType("application/json");
        PrintWriter writer = response.getWriter();
        JSONObject jsonResponse = new JSONObject();


        response.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
        response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        response.setHeader("Access-Control-Allow-Headers", "Content-Type");
        response.setHeader("Access-Control-Allow-Credentials", "true");



        String email = request.getParameter("email");
        String password = request.getParameter("password");

        Connection connection = null;
        PreparedStatement preparedStatement = null;

       try {
           connection = DBConnection.getConnector();
           String sqlQuery = "select * from users where email = ? and password = ?";
           preparedStatement = connection.prepareStatement(sqlQuery);

           preparedStatement.setString(1,email);
           preparedStatement.setString(2,password);

           ResultSet resultSet = preparedStatement.executeQuery();

           if(resultSet.next()){

               HttpSession oldSession = request.getSession(false);
               if(oldSession != null){
                   oldSession.invalidate();
               }


               HttpSession session = request.getSession(true);
               session.setAttribute("userName",resultSet.getString("name"));
               session.setAttribute("userEmail",email);
               session.setAttribute("userRole",resultSet.getString("role"));
               session.setMaxInactiveInterval(6000);

               String role = resultSet.getString("role");

               jsonResponse.put("success",true);
               jsonResponse.put("role",role);
           }else {
               jsonResponse.put("success",false);
               jsonResponse.put("message","Invalid Email or Password");

           }

           connection.close();
           preparedStatement.close();
           resultSet.close();
       }
       catch (Exception e){
           jsonResponse.put("success",false);
           jsonResponse.put("message","server error");
       }

       writer.print(jsonResponse.toString());
    }
}
