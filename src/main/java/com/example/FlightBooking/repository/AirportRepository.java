package com.example.FlightBooking.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.FlightBooking.entity.Airport;

public interface AirportRepository extends JpaRepository<Airport, Integer> {

}
