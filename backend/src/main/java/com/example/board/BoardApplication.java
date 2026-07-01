package com.example.board;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.jdbc.autoconfigure.DataSourceAutoConfiguration;

@SpringBootApplication
public class BoardApplication {

    public static void main(String[] args) {
        System.out.println("start");
        SpringApplication.run(BoardApplication.class, args);
        System.out.println("end");
    }


}
