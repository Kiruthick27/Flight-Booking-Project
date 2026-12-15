
import { jsPDF } from 'jspdf'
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
  const [hasSearched, setHasSearched] = useState(false)
  const [bookingId, setBookingId] = useState(null)

  function searchFlights() {
    const result = flights.filter((flight) => {
      return (
        flight.sourceAirport.city.trim().toLowerCase() === from.trim().toLowerCase() &&
        flight.destinationAirport.city.trim().toLowerCase() === to.trim().toLowerCase() &&
        flight.departureDate === departureDate
      )
    })
    setHasSearched(true)

    setFilteredFlights(result)
  }
  async function bookFlight() {
    // function downloadTicket() {
    //   const doc = new jsPDF();

    //   doc.setFontSize(20);
    //   doc.text("FLIGHT BOOKING TICKET", 20, 20);

    //   doc.setFontSize(12);
    //   doc.text(`Booking ID: ${bookingId}`, 20, 40);
    //   doc.text(`Passenger Name: ${passengerName}`, 20, 50);
    //   doc.text(`Airline: ${selectedFlight.airLineName}`, 20, 60);
    //   doc.text(`Flight Number: ${selectedFlight.flightNumber}`, 20, 70);
    //   doc.text(`Route: ${selectedFlight.sourceAirport.city} to ${selectedFlight.destinationAirport.city}`, 20, 80);
    //   doc.text(`Travel Date: ${selectedFlight.departureDate}`, 20, 90);
    //   doc.text(`Seats: ${numberOfSeats}`, 20, 100);
    //   doc.text(`Total Price: Rs. ${selectedFlight.price * numberOfSeats}`, 20, 110);

    //   doc.save("Flight-Ticket.pdf");
    // }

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
    setBookingId(bookingData.bookingId)
    setBookingSuccess(true)
  }

  useEffect(() => {
    fetch('http://localhost:8080/flight/get')
      .then(response => response.json())
      .then(data => {
        console.log("Flight Data:", data)
        setFlights(data)
      })
      .catch(error => console.log(error))
  }, [])
  function downloadTicket() {
    const doc = new jsPDF();
    // PDF Header Background
    doc.setFillColor(112, 71, 235);
    doc.rect(0, 0, 210, 35, "F");

    // Header Title
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("FLIGHT BOOKING TICKET", 20, 22);
    // Ticket Details Box
    doc.setFillColor(248, 247, 255);
    doc.roundedRect(15, 45, 180, 100, 5, 5, "F");

    // Section Heading
    doc.setTextColor(112, 71, 235);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("PASSENGER & FLIGHT DETAILS", 20, 55);
    // Details Text Styling
    doc.setTextColor(45, 41, 65);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    doc.text(`Booking ID: ${bookingId}`, 20, 70);
    doc.text(`Passenger Name: ${passengerName}`, 20, 80);
    doc.text(`Airline: ${selectedFlight.airLineName}`, 20, 90);
    doc.text(`Flight Number: ${selectedFlight.flightNumber}`, 20, 100);
    doc.text(
      `Route: ${selectedFlight.sourceAirport.city} to ${selectedFlight.destinationAirport.city}`,
      20,
      110
    );

    doc.text(`Travel Date: ${selectedFlight.departureDate}`, 20, 120);
    doc.text(`Seats: ${numberOfSeats}`, 20, 130);
    // Total Price Highlight
    doc.setFillColor(112, 71, 235);
    doc.roundedRect(15, 145, 180, 20, 4, 4, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);

    doc.text(
      `TOTAL PRICE: Rs. ${selectedFlight.price * numberOfSeats}`,
      20,
      158
    );
    // Ticket Footer
    doc.setTextColor(120, 115, 140);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(10);

    doc.text("Thank you for booking with us!", 105, 185, {
      align: "center"
    });

    doc.setFont("helvetica", "normal");
    doc.text("Have a safe and happy journey!", 105, 192, {
      align: "center"
    });

    doc.save("Flight-Ticket.pdf");
  }

  return (
    <>
      {bookingSuccess ? (
        <div className="booking-success">
          <h2>🎉 Booking Confirmed!</h2>
          <p>Booking ID: {bookingId}</p>
          <p>Passenger Name: {passengerName}</p>
          <p>Route: {selectedFlight.sourceAirport.city} → {selectedFlight.destinationAirport.city}</p>
          <p>Travel Date: {selectedFlight.departureDate}</p>
          <p>Your flight has been booked successfully.</p>
          <p>Airline: {selectedFlight.airLineName}</p>
          <p>Flight: {selectedFlight.flightNumber}</p>
          <p>Seats: {numberOfSeats}</p>
          <p>Total Price: ₹{selectedFlight.price * numberOfSeats}</p>
          <button onClick={downloadTicket}>
            Download Ticket
          </button>
        </div>
      ) : (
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

            {!hasSearched ? (
              <p>Enter your travel details and search for flights.</p>
            ) : filteredFlights.length > 0 ? (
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
      )}
    </>
  )
}

export default App
