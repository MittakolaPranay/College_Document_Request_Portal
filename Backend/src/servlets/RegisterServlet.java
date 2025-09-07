package servlets;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.json.JSONObject;
import utils.DBConnection;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;


public class RegisterServlet extends HttpServlet {
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        response.setContentType("application/json");
        PrintWriter writer = response.getWriter();
        JSONObject jsonResponse = new JSONObject();


        response.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
        response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        response.setHeader("Access-Control-Allow-Headers", "Content-Type");
        response.setHeader("Access-Control-Allow-Credentials", "true");


        String name = request.getParameter("name");
        String email = request.getParameter("email");
        String password = request.getParameter("password");
        String role = request.getParameter("role").toLowerCase();

        if (!role.equals("student") && !role.equals("admin")) {
            jsonResponse.put("success", false);
            jsonResponse.put("message", "Invalid role selected");
            writer.print(jsonResponse.toString());
            return;
        }


        try {
            Connection connection = DBConnection.getConnector();
            String sqlQuery = "select * from users where email = ?";
            PreparedStatement checkEmail = connection.prepareStatement(sqlQuery);
            checkEmail.setString(1,email);

            ResultSet resultSet = checkEmail.executeQuery();

            if(resultSet.next()){
                jsonResponse.put("success",false);
                jsonResponse.put("message","email already exists");
            }else {
                sqlQuery = "insert into users (name,email,password,role) values (?,?,?,?)";
                PreparedStatement preparedStatement = connection.prepareStatement(sqlQuery);
                preparedStatement.setString(1,name);
                preparedStatement.setString(2,email);
                preparedStatement.setString(3,password);
                preparedStatement.setString(4,role);

                int row = preparedStatement.executeUpdate();

                if(row > 0){
                    jsonResponse.put("success",true);
                    jsonResponse.put("message","registration successful");
                }else {
                    jsonResponse.put("success",false);
                    jsonResponse.put("message","registration failed");
                }
                preparedStatement.close();
            }

            checkEmail.close();
            connection.close();
            resultSet.close();

        }catch (Exception e){
            e.printStackTrace();
            jsonResponse.put("success",false);
            jsonResponse.put("message","server error");
        }

        writer.print(jsonResponse.toString());
    }
}
