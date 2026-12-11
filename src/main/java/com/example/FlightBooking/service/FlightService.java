package com.example.FlightBooking.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.FlightBooking.entity.Flight;
import com.example.FlightBooking.repository.FlightRepository;

@Service
public class FlightService {
	
	@Autowired
	private FlightRepository flightRepo;
	
	public Flight saveFlight(Flight flight) {
		return flightRepo.save(flight);
	}
	
	public List<Flight> getAllFlight() {
		return flightRepo.findAll();
	}
	public List<Flight> getFlightsByDate(LocalDate date) {
	    return flightRepo.findByDepartureDate(date);
	}
	
	public Flight getByFlightId(int id) {
		return flightRepo.findById(id).orElse(null);
	}
	
	public void deleteByFlightId(int id) {
		if(flightRepo.existsById(id)) {
			flightRepo.deleteById(id);
		}else {
			System.out.println("Flight Id not found");
		}
	}
}
