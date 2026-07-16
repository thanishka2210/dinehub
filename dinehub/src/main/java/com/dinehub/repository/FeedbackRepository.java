package com.dinehub.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.dinehub.model.Feedback;

public interface FeedbackRepository extends JpaRepository<Feedback,Long>{

}