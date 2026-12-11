
import { useState, useEffect } from 'react'
import './App.css'

function App() {

  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')

  const [flights, setFlights] = useState([])
  const [filteredFlights, setFilteredFlights] = useState([])
  const [selectedFlight, setSelectedFlight] = useState(null)
  const [passengerName, setPassengerName] = useState('')
const [email, setEmail] = useState('')
const [phoneNumber, setPhoneNumber] = useState('')
const [numberOfSeats, setNumberOfSeats] = useState(1)
const [departureDate, setDepartureDate] = useState('')
const [bookingSuccess, setBookingSuccess] = useState(false)

  function searchFlights() {
  const result = flights.filter((flight) => {
    return (
      flight.sourceAirport.city.toLowerCase() === from.toLowerCase() &&
      flight.destinationAirport.city.toLowerCase() === to.toLowerCase()&&
      flight.departureDate === departureDate
    )
  })

  setFilteredFlights(result)
}
async function bookFlight() {

  if (!passengerName.trim() || !email.trim() || !phoneNumber.trim() || !departureDate || numberOfSeats < 1) {
  alert("Please fill all passenger details correctly!");
  return;
}
  const passenger = {
    passengerName: passengerName,
    email: email,
    phoneNumber: phoneNumber
  }

  const response = await fetch('http://localhost:8080/passenger/save', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(passenger)
  })

  const data = await response.json()

  console.log("Passenger Saved:", data)
  const booking = {
  flightId: selectedFlight.flightId,
  passengerId: data.passengerId,
  bookingDate: departureDate,
  numberOfSeats: numberOfSeats,
  totalprice: selectedFlight.price * numberOfSeats
}

const bookingResponse = await fetch('http://localhost:8080/booking/save', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(booking)
})

const bookingData = await bookingResponse.json()

console.log("Booking Saved:", bookingData)
setBookingSuccess(true)
}

useEffect(() => {
  fetch('http://localhost:8080/flight/get')
    .then(response => response.json())
    .then(data => {
      console.log("Flight Data:", data)
      setFlights(data)
      setFilteredFlights(data)
    })
    .catch(error => console.log(error))
}, [])

  return (
    <>
    {bookingSuccess && (
  <div className="booking-success">
    <h2>🎉 Booking Confirmed!</h2>
    <p>Your flight has been booked successfully.</p>
    <p>Airline: {selectedFlight.airLineName}</p>
    <p>Flight: {selectedFlight.flightNumber}</p>
    <p>Seats: {numberOfSeats}</p>
    <p>Total Price: ₹{selectedFlight.price * numberOfSeats}</p>
  </div>
)}
      <nav>
        <h2>Flight Booking</h2>
stop
        <div>
          <a href="#">Home</a>
          <a href="#">Search Flights</a>
          <a href="#">My Bookings</a>
          <a href="#">Login</a>
        </div>
      </nav>

      <section className="hero">
        <h1>Explore the World with Us!</h1>
        <p>Find and book your perfect flight.</p>

        <div className="search-box">

          <div>
            <label>From</label>
            <input
              type="text"
              placeholder="Enter source city"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </div>

          <div>
            <label>To</label>
            <input
              type="text"
              placeholder="Enter destination city"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </div>

          <div>
            <label>Departure Date</label>
            <input
  type="date"
  value={departureDate}
  onChange={(e) => setDepartureDate(e.target.value)}
/>
          </div>

          <button onClick={searchFlights}>
            Search Flights
          </button>

        </div>
      </section>

<section className="flight-results">

  <h2>Available Flights</h2>

  {filteredFlights.length > 0 ? (
  filteredFlights.map((flight) => (
    <div className="flight-card" key={flight.flightId}>

      <h3>{flight.airLineName}</h3>

      <p>Flight Number: {flight.flightNumber}</p>

      <p>
        From: {flight.sourceAirport.city}
      </p>

      <p>
        To: {flight.destinationAirport.city}
      </p>

      <h3>₹{flight.price}</h3>

     <button onClick={() => setSelectedFlight(flight)}>
      Book Now
    </button>

    </div>
  ))
    ) : (
      <p>No flights available for this route.</p>
    )}

  </section> 
  {selectedFlight && (
  <section className="booking-form">

    <h2>Book Your Flight</h2>

    <h3>{selectedFlight.airLineName}</h3>

    <p>
      {selectedFlight.sourceAirport.city} → 
      {selectedFlight.destinationAirport.city}
    </p>

    <p>Price: ₹{selectedFlight.price}</p>
    <h3>Passenger Details</h3>

<div>
  <label>Passenger Name</label>
  <input
    type="text"
    placeholder="Enter your name"
    value={passengerName}
    onChange={(e) => setPassengerName(e.target.value)}
  />
</div>

<div>
  <label>Email</label>
  <input
    type="email"
    placeholder="Enter your email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
</div>

<div>
  <label>Phone Number</label>
  <input
    type="text"
    placeholder="Enter your phone number"
    value={phoneNumber}
    onChange={(e) => setPhoneNumber(e.target.value)}
  />
</div>

<div>
  <label>Number of Seats</label>
  <input
    type="number"
    min="1"
    value={numberOfSeats}
    onChange={(e) => setNumberOfSeats(Number(e.target.value))}
  />
  <button onClick={bookFlight}>
  Confirm Booking
</button>
</div>

  </section>
)}
  </>
    )
  }

export default App
