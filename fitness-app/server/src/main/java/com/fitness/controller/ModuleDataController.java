package com.fitness.controller;

import com.fitness.model.ModuleData;
import com.fitness.repository.ModuleDataRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/modules")
@CrossOrigin(origins = "*")
public class ModuleDataController {

    @Autowired
    private ModuleDataRepository moduleDataRepository;

    @GetMapping
    public List<ModuleData> getAllModules(@RequestParam(required = false) String category) {
        if (category != null) {
            return moduleDataRepository.findByCategory(category);
        }
        return moduleDataRepository.findAll();
    }

    @PostMapping
    public ModuleData createModule(@RequestBody ModuleData moduleData) {
        return moduleDataRepository.save(moduleData);
    }

    @PutMapping("/{id}")
    public ModuleData updateModule(@PathVariable Long id, @RequestBody ModuleData details) {
        return moduleDataRepository.findById(id).map(mod -> {
            mod.setTitle(details.getTitle());
            mod.setDescription(details.getDescription());
            mod.setLevel(details.getLevel());
            mod.setType(details.getType());
            mod.setCategory(details.getCategory());
            return moduleDataRepository.save(mod);
        }).orElseThrow(() -> new RuntimeException("Module not found"));
    }

    @DeleteMapping("/{id}")
    public void deleteModule(@PathVariable Long id) {
        moduleDataRepository.deleteById(id);
    }
}
