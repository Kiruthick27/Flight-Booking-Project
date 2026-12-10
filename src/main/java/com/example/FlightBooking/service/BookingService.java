package com.example.FlightBooking.service;

import java.util.List;
import com.example.FlightBooking.repository.FlightRepository;
import com.example.FlightBooking.repository.PassengerRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.FlightBooking.dto.BookingRequest;
import com.example.FlightBooking.entity.Booking;
import com.example.FlightBooking.entity.Flight;
import com.example.FlightBooking.entity.Passenger;
import com.example.FlightBooking.repository.BookingRepository;

@Service
public class BookingService {
	
	@Autowired
	private BookingRepository bookingRepo;

	@Autowired
	private FlightRepository flightRepo;

	@Autowired
	private PassengerRepository passengerRepo;
	
	public Booking saveBooking(BookingRequest request) {

	    Flight flight = flightRepo.findById(request.getFlightId())
	            .orElseThrow(() -> new RuntimeException("Flight not found"));

	    Passenger passenger = passengerRepo.findById(request.getPassengerId())
	            .orElseThrow(() -> new RuntimeException("Passenger not found"));

	    Booking booking = new Booking();

	    booking.setFlight(flight);
	    booking.setPassenger(passenger);
	    booking.setBookingDate(request.getBookingDate());
	    booking.setNumberOfSeats(request.getNumberOfSeats());
	    booking.setTotalprice(request.getTotalprice());

	    return bookingRepo.save(booking);
	}
	
	public List<Booking> getAllBooking() {
		return bookingRepo.findAll();
	}
	
	public Booking getByBookingId(int id) {
		return bookingRepo.findById(id).orElse(null);
	}
	
	public void deleteBooking(int id) {
		if(bookingRepo.existsById(id)) {
			bookingRepo.deleteById(id);
		}else {
			System.out.println("Booking Id not found");
		}
	}
	
}
