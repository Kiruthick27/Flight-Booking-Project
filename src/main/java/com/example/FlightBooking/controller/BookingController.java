package com.example.FlightBooking.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.FlightBooking.dto.BookingRequest;
import com.example.FlightBooking.entity.Booking;
import com.example.FlightBooking.service.BookingService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/booking")
public class BookingController {
	
	@Autowired
	private BookingService bookingService;
	
	@PostMapping("/save")
	public Booking saveBooking(@RequestBody BookingRequest booking) {
		return bookingService.saveBooking(booking);
	}
	
	@GetMapping("/get")
	public List<Booking> getAllBooking() {
		return bookingService.getAllBooking();
	}
	
	@GetMapping("/get/{id}")
	public Booking getByBookingId(@PathVariable int id) {
		return bookingService.getByBookingId(id);
	}
	
	@DeleteMapping("/delete/{id}")
	public void deleteBooking(@PathVariable int id) {
		bookingService.deleteBooking(id);
	}
	
}
