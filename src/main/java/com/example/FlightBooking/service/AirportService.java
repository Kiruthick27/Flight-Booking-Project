package com.example.FlightBooking.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.FlightBooking.entity.Airport;
import com.example.FlightBooking.repository.AirportRepository;

@Service
public class AirportService {
	
	@Autowired
	private AirportRepository airportRepo;
	
	public Airport saveAirport(Airport airport) {
		return airportRepo.save(airport);
	}
	
	public List<Airport> getAllAirport() {
		return airportRepo.findAll();
	}
	
	public Airport getByAirportId(int id) {
		return airportRepo.findById(id).orElse(null);
	}
	
	public void deleteAirport(int id) {
		if(airportRepo.existsById(id)) {
			airportRepo.deleteById(id);
		}else {
			System.out.println("Airport Id not found");
		}
	}
	
}
