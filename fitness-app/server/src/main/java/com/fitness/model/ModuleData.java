package com.fitness.model;

import jakarta.persistence.*;

@Entity
@Table(name = "modules")
public class ModuleData {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String category; // 'plans', 'weight-gain', 'weight-loss', 'diet'
    private String title;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private String level; // For plans (e.g., Beginner)
    private String type; // For diet (e.g., gain, loss)

    public ModuleData() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getLevel() { return level; }
    public void setLevel(String level) { this.level = level; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
}
