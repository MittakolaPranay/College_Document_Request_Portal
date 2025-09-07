package servlets;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import utils.DBConnection;

import java.io.*;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

public class DownloadPDFServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse res) throws ServletException, IOException {

        res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
        res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type");
        res.setHeader("Access-Control-Allow-Credentials", "true");

        res.setContentType("application/octet-stream");
        String id = req.getParameter("id");
        String filePath = null;

        try (
                Connection connection = DBConnection.getConnector();
                PreparedStatement preparedStatement = connection.prepareStatement("select file_path from document_request where id = ?");
                ) {

            preparedStatement.setString(1,id);
            ResultSet rs = preparedStatement.executeQuery();
            if(rs.next()) {
                filePath = rs.getString("file_path");
            }
        } catch (Exception e){
            e.printStackTrace();
        }

        if(filePath == null){
            res.getWriter().print("file not found");
            return;
        }

        File file = new File(filePath);

        if(!file.exists()){
            res.getWriter().print("file not found on server");
            return;
        }

        res.setHeader("Content-Disposition", "attachment;filename=\"" + file.getName() + "\"");

        try (
                BufferedInputStream inputStream = new BufferedInputStream(new FileInputStream(file))
                ) {
            byte[] buffer = new byte[4096];
            OutputStream os = res.getOutputStream();
            int reader = inputStream.read(buffer);

            while(reader != -1){
                os.write(buffer,0,reader);
                reader = inputStream.read(buffer);
            }
        }catch (Exception e){
            e.printStackTrace();
        }
    }
}
