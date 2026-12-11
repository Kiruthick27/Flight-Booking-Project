package com.example.FlightBooking.entity;

import java.time.LocalDate;

import jakarta.persistence.Entity;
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
public class Flight {
	
	@ManyToOne
	@JoinColumn(name ="source_airport_id")
	private Airport sourceAirport;
	
	@ManyToOne
	@JoinColumn(name="destination_airport_id")
	private Airport destinationAirport;
	
	@Id
	private int flightId;
	
	private String flightNumber;
	private String airLineName;
	private Double price;
	private LocalDate departureDate;
	
	
}
