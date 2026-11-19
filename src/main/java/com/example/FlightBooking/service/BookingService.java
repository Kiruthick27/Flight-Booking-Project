package com.example.FlightBooking.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.FlightBooking.entity.Booking;
import com.example.FlightBooking.repository.BookingRepository;

@Service
public class BookingService {
	
	@Autowired
	private BookingRepository bookingRepo;
	
	public Booking saveBooking(Booking booking) {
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
