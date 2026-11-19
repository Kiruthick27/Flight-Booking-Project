package com.example.FlightBooking.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@NoArgsConstructor
@AllArgsConstructor
@Data
public class Airport {
	
	@Id
	
	private int airportId;
	private String airportName;
	private String airportCode;
	private String city;
	
	

}
