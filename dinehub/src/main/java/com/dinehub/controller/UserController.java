package com.dinehub.controller;

import com.dinehub.model.User;
import com.dinehub.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserRepository userRepo;

    @PostMapping("/signup")
    public Map<String, Object> signup(@RequestBody User user) {
        Map<String, Object> res = new HashMap<>();
        if (userRepo.findByEmail(user.getEmail()) != null) {
            res.put("success", false);
            res.put("message", "Email already registered!");
            return res;
        }
        userRepo.save(user);
        res.put("success", true);
        res.put("message", "Signup successful!");
        res.put("name", user.getName());
        res.put("email", user.getEmail());
        return res;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody User user) {
        Map<String, Object> res = new HashMap<>();
        User found = userRepo.findByEmail(user.getEmail());
        if (found == null || !found.getPassword().equals(user.getPassword())) {
            res.put("success", false);
            res.put("message", "Invalid email or password!");
            return res;
        }
        res.put("success", true);
        res.put("message", "Login successful!");
        res.put("name", found.getName());
        res.put("email", found.getEmail());
        return res;
    }
}