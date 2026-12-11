package com.example.FlightBooking.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.FlightBooking.entity.Passenger;
import com.example.FlightBooking.service.PassengerService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/passenger")
public class PassengerController {
	
	@Autowired
	private PassengerService passengerService;
	
	@PostMapping("/save")
	public Passenger savePassenger(@RequestBody Passenger passenger) {
		return passengerService.savePassenger(passenger);
	}
	
	@GetMapping("/get")
	public List<Passenger> getAllPassenger() {
		return passengerService.getAllPassenger();
	}
	
	@GetMapping("/get/{id}")
	public Passenger getByPassengerId(@PathVariable int id) {
		return passengerService.getByPassengerId(id);
	}
	
	@DeleteMapping("/delete/{id}")
	public void deleteByPassengerId(@PathVariable int id) {
		passengerService.deletePassenger(id);
	}
	
}
