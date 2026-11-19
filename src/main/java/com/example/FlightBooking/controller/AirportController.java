package com.example.FlightBooking.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.FlightBooking.entity.Airport;
import com.example.FlightBooking.service.AirportService;

@RestController
@RequestMapping("/airport")
public class AirportController {
	
	@Autowired
	private AirportService airportservice;
	
	@PostMapping("/save")
	public Airport saveAirport(@RequestBody Airport airport) {
		return airportservice.saveAirport(airport);
	}
	
	@GetMapping("/get")
	public List<Airport> getAllAirport() {
		return airportservice.getAllAirport();
	}
	
	@GetMapping("/get/{id}")
	public Airport getByAirportId(@PathVariable int id) {
		return airportservice.getByAirportId(id);
	}
	
	@DeleteMapping("/delete/{id}")
	public void deleteByAirportId(@PathVariable int id) {
		airportservice.deleteAirport(id);
	}
	
}
