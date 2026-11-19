package com.example.FlightBooking.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.FlightBooking.entity.Flight;

public interface FlightRepository extends JpaRepository<Flight, Integer> {

}
