package com.example.FlightBooking.repository;


import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.FlightBooking.entity.Flight;

public interface FlightRepository extends JpaRepository<Flight, Integer> {
	
	 List<Flight> findByDepartureDate(LocalDate departureDate);
	
}
