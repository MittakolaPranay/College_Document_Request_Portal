package servlets;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.MultipartConfig;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.Part;
import org.json.JSONObject;
import utils.DBConnection;

import java.io.File;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;

@MultipartConfig
public class AdminActionServlet extends HttpServlet {
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {


        response.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
        response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        response.setHeader("Access-Control-Allow-Headers", "*");
        response.setHeader("Access-Control-Allow-Credentials", "true");


        System.out.println(getServletContext().getRealPath("/../documents"));

        response.setContentType("application/json");
        JSONObject jsonResponse = new JSONObject();
        PrintWriter writer = response.getWriter();

        String status = request.getParameter("status");
        String id = request.getParameter("id");


        if(status.equals("Approved")) {
            try(
                    Connection connection = DBConnection.getConnector();
                    PreparedStatement preparedStatement = connection.prepareStatement("update document_request set status = ?, file_path = ? where id = ?");
                    ){

                Part filePart = request.getPart("document");
                String fileName = filePart.getSubmittedFileName();
                String uploadPath = "D:\\PRANAY\\Tools\\apache-tomcat-10.1.43-windows-x64\\apache-tomcat-10.1.43\\webapps\\documents";
                filePart.write(uploadPath+File.separator+fileName);
                String filePath = uploadPath+File.separator+fileName;


                preparedStatement.setString(1,status);
                preparedStatement.setString(2,filePath);
                preparedStatement.setString(3,id);

                int row = preparedStatement.executeUpdate();

                if(row >= 1){
                    jsonResponse.put("message","Accepted");
                }


            } catch (Exception e){
                jsonResponse.put("message","Server error at accepted");
                e.printStackTrace();
            }
        } else if (status.equals("Rejected"))
        {
            try(
                    Connection connection = DBConnection.getConnector();
                    PreparedStatement preparedStatement = connection.prepareStatement("update document_request set status = ? where id = ?");
            ){
                preparedStatement.setString(1,status);
                preparedStatement.setString(2,id);

                int row = preparedStatement.executeUpdate();

                if(row >= 1){
                    jsonResponse.put("message","Rejected");
                }
            } catch (Exception e){
                jsonResponse.put("message","Server error at rejected");
                e.printStackTrace();
            }
        }
        else
        {
            jsonResponse.put("message","invalid status");
        }

        writer.print(jsonResponse.toString());

    }
}
