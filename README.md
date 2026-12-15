# ✈️ Flight Booking System

A Full Stack Flight Booking Web Application developed using **React.js, Spring Boot, and MySQL**. Users can search flights, enter passenger details, book tickets, and download booking confirmations as PDF tickets.

## 🚀 Features

- Search flights by source city and destination city.
- Filter flights based on departure date.
- View available flight details and ticket prices.
- Enter passenger details and book flights.
- Automatic booking ID generation.
- Calculate total ticket price based on number of seats.
- Display booking confirmation.
- Download flight tickets as PDF.
- Responsive user interface with a purple theme.

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- jsPDF

**Backend**
- Java
- Spring Boot
- Spring Data JPA
- REST APIs

**Database**
- MySQL

**Tools**
- Eclipse
- Visual Studio Code
- Postman
- MySQL Workbench
- Git & GitHub

## 📂 Project Structure

```text
FlightBooking/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── src/
│   └── main/
│       ├── java/
│       └── resources/
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Kiruthick27/Flight-Booking-Project.git
```

### 2. Run the Backend

- Open the project in Eclipse.
- Configure your MySQL database in `application.properties`.
- Run the Spring Boot application.
- Backend runs at:

```text
http://localhost:8080
```

### 3. Run the Frontend

Open a terminal inside the frontend folder:

```bash
cd frontend
npm install
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## 🔗 Main API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/flight/get` | Get all flights |
| GET | `/flight/search?date=YYYY-MM-DD` | Search flights by date |
| POST | `/passenger/save` | Save passenger details |
| POST | `/booking/save` | Create a booking |

## 💻 Application Workflow

1. Search flights using source, destination, and travel date.
2. Select an available flight.
3. Enter passenger details.
4. Confirm the booking.
5. View booking confirmation and generated booking ID.
6. Download the PDF flight ticket.

## 👨‍💻 Developer

**Kiruthickraj A**

GitHub: [Kiruthick27](https://github.com/Kiruthick27)

---

⭐ If you find this project useful, feel free to explore the repository!
## 📸 Screenshots

### Home Page
![Home Page](sceernshort/home-page.png)

### Flight Search
![Flight Search](sceernshort/Screenshot%202026-12-15%20203901.png)

### Booking Page
![Booking Page](sceernshort/Screenshot%202026-12-15%20203936.png)

### Booking Confirmation
![Booking Confirmation](sceernshort/Screenshot%202026-12-15%20203944.png)