package com.example.FlightBooking.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.FlightBooking.entity.Passenger;
import com.example.FlightBooking.repository.PassengerRepository;

@Service
public class PassengerService {
	
	@Autowired
	private PassengerRepository passengerRepo;
	
	public Passenger savePassenger(Passenger passenger) {
		return passengerRepo.save(passenger);
	}
	
	public List<Passenger> getAllPassenger() {
		return passengerRepo.findAll();
	}
	
	public Passenger getByPassengerId(int id) {
		return passengerRepo.findById(id).orElse(null);
	}
	
	public void deletePassenger(int id) {
		if(passengerRepo.existsById(id)) {
			passengerRepo.deleteById(id);
		}else {
			System.out.println("Passenger Id not found");
		}
	}
	
}