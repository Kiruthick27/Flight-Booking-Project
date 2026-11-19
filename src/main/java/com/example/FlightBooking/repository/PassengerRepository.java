package com.example.FlightBooking.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.FlightBooking.entity.Passenger;

public interface PassengerRepository extends JpaRepository<Passenger, Integer> {

}
