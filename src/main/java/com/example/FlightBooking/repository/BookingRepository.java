package com.example.FlightBooking.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.FlightBooking.entity.Booking;

public interface BookingRepository extends JpaRepository<Booking, Integer> {

}
