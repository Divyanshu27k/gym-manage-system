package com.fitness.repository;

import com.fitness.model.ModuleData;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ModuleDataRepository extends JpaRepository<ModuleData, Long> {
    List<ModuleData> findByCategory(String category);
}
