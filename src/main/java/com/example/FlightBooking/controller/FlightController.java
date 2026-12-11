package com.example.FlightBooking.controller;

import java.time.LocalDate;
import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.FlightBooking.entity.Flight;
import com.example.FlightBooking.service.FlightService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/flight")
public class FlightController {
	
	@Autowired
	private FlightService flightService;
	
	@PostMapping("/save")
	public Flight saveFlight(@RequestBody Flight flight) {
		return flightService.saveFlight(flight);
	}
	
	@GetMapping("/get")
	public List<Flight> getAllFlight() {
		return flightService.getAllFlight();
	}
	
	@GetMapping("/get/{id}")
	public Flight getByFlightId(@PathVariable int id) {
		return flightService.getByFlightId(id);
	}
	
	@DeleteMapping("/delete/{id}")
	public void deleteFlight(@PathVariable int id) {
		flightService.deleteByFlightId(id);
	}
	@GetMapping("/search")
	public List<Flight> searchFlightsByDate(@RequestParam LocalDate date) {
	    return flightService.getFlightsByDate(date);
	}
	
}
