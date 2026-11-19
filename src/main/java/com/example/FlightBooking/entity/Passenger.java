package com.example.FlightBooking.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Data
public class Passenger {
	
	@Id
	
	private int passengerId;
	private String passengerName;
	private String email;
	private String phoneNumber;
	
	
}
