package com.example.FlightBooking.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Data
public class Booking {
	
	@ManyToOne
	@JoinColumn(name="flight_id")
	private Flight flight;
	
	@ManyToOne
	@JoinColumn(name="passenger_id")
	private Passenger passenger;
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer bookingId;
	
	private String bookingDate;
	private int numberOfSeats;
	private double totalprice;
	
}
