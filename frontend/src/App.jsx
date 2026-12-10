
import { useState, useEffect } from 'react'
import './App.css'

function App() {

  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')

  const [flights, setFlights] = useState([])
  const [filteredFlights, setFilteredFlights] = useState([])
  const [selectedFlight, setSelectedFlight] = useState(null)

  function searchFlights() {
  const result = flights.filter((flight) => {
    return (
      flight.sourceAirport.city.toLowerCase() === from.toLowerCase() &&
      flight.destinationAirport.city.toLowerCase() === to.toLowerCase()
    )
  })

  setFilteredFlights(result)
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
      <nav>
        <h2>Flight Booking</h2>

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
            <input type="date" />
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

  </section>
)}
  </>
    )
  }

export default App
