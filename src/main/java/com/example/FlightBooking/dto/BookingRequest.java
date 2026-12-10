package com.example.FlightBooking.dto;

import lombok.Data;

@Data
public class BookingRequest {

    private int flightId;
    private int passengerId;
    private String bookingDate;
    private int numberOfSeats;
    private double totalprice;
}