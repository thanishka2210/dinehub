package com.dinehub.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.dinehub.model.Feedback;
import com.dinehub.repository.FeedbackRepository;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    @Autowired
    private FeedbackRepository repo;

    @PostMapping("/save")
    public Map<String,Object> save(@RequestBody Feedback feedback){

        repo.save(feedback);

        Map<String,Object> res=new HashMap<>();

        res.put("success",true);
        res.put("message","Thank you for your valuable feedback!");

        return res;

    }

}