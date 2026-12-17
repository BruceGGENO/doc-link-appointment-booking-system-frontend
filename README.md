# DocLink Appointment Booking System — Frontend

## Project Overview

DocLink is a web-based healthcare appointment booking system designed
to simplify the management of members, medical practitioners, medical
fields, consultation rooms, bookings and consultation notes.

The frontend is developed using React and Tailwind CSS and communicates
with a Spring Boot REST API through Axios.


## Student Information

| Information | Details |
|---|---|
| Student Name | Geno Bruce |
| Student ID | 27193 |

## Technologies Used

### Frontend

- React
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- Axios


### Development Tools

- Visual Studio Code
- Git
- GitHub
- Postman
- Chrome Developer Tools








## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/BruceGGENO/doc-link-appointment-booking-system-frontend
```

Navigate to the project directory:

```bash
cd doc-link-appointment-booking-system-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Backend

Ensure that PostgreSQL is running and that the database
configuration in the Spring Boot backend is correct.

Navigate to the backend project directory and execute:

```bash
mvn spring-boot:run
```

The backend server should be available at:

```text
http://localhost:8080
```

The REST API base URL is:

```text
http://localhost:8080/api
```

Ensure that the Axios configuration in the frontend uses
the correct backend API base URL.

### 4. Start the Frontend

Navigate to the frontend project directory and execute:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

> **Note:** Both the frontend and backend applications must
> be running for DocLink to function correctly.

## Application Pages

| Page | Description |
|---|---|
| Home | Welcome page and system overview |
| Members | Register, search, update and delete members |
| Practitioners | Register and manage medical practitioners |
| Practitioner Details | View practitioner information and associated members |
| Medical Fields | Manage medical specialties |
| Consultation Rooms | Manage consultation rooms |
| Bookings | View, filter and manage bookings |
| New Booking | Create consultation bookings |
| Booking Details | View booking information and create consultation notes |
| Consultation History | View and delete member consultation notes |
| Not Found | Handle invalid application routes |



## Acknowledgements

This project was developed as part of the Web Technology
course at the Adventist University of Central Africa (AUCA).

It demonstrates the practical integration of modern
frontend development technologies with a Spring Boot
REST API and a PostgreSQL database.

Special Thanks to [Lecturer Patrick Dushimimana](https://github.com/patrickdushimimana) for the guidance!
