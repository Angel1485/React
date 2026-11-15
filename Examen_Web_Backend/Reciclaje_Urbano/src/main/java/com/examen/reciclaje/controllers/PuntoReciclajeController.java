package com.examen.reciclaje.controllers;

import com.examen.reciclaje.entidades.PuntoReciclaje;
import com.examen.reciclaje.repositories.PuntoReciclajeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/puntos")
public class PuntoReciclajeController {

    private final PuntoReciclajeRepository repository;
    

	public PuntoReciclajeController(PuntoReciclajeRepository repository) {
		this.repository = repository;
	}

	// GET /api/puntos
    @GetMapping
    public List<?> listarTodos() {
        return repository.findAll();
    }

    // POST /api/puntos
    @PostMapping
    public ResponseEntity<?> crear(@RequestBody PuntoReciclaje punto) {
        PuntoReciclaje guardado = repository.save(punto);
        return ResponseEntity.ok(guardado);
    }
}