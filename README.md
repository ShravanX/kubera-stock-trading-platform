# Kubera – Stock Trading Platform

Kubera is a stock trading web application that I developed as a full-stack development project. The idea behind building this application was to understand how a trading platform works and gain practical experience in developing a complete web application using the MERN stack.

The application provides a separate trading dashboard where users can manage their watchlist, view their holdings and positions, check orders, and perform buy and sell operations. I have also developed a main website that includes user registration, login, and other informational pages.

## Features

- **User Authentication:** Registration and login functionality with JWT-based authentication.
- **Trading Dashboard:** A dedicated interface to manage different trading activities.
- **Watchlist:** View and keep track of selected stocks.
- **Holdings:** Check stocks available in the user's portfolio.
- **Positions:** View and manage trading positions.
- **Orders:** Place buy and sell orders and view order details.
- **Funds:** Access the funds management section.

## Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

**Tools**
- Git and GitHub
- VS Code
- Postman

## Project Structure

The project is divided into three main parts:

```text
Kubera/
│
├── frontend/     # Main website
│
├── dashboard/    # Stock trading dashboard
│
├── backend/      # Backend APIs and database logic
│
└── README.md
```

## Running the Project Locally

First, clone the repository:

```bash
git clone https://github.com/ShravanX/kubera-stock-trading-platform.git
```

Move into the project directory:

```bash
cd kubera-stock-trading-platform
```

Install dependencies separately for all three applications:

```bash
cd backend
npm install

cd ../dashboard
npm install

cd ../frontend
npm install
```

Configure the required environment variables in the respective project directories. These include database connection details, authentication secrets, and API configuration.

Start each application using the scripts defined in its `package.json` file. Run the backend, frontend, and dashboard in separate terminals.

## What I Learned

While developing Kubera, I got practical experience with React components, state management, REST API integration, Express routing, MongoDB operations, and JWT authentication.

One of the important parts of this project was connecting the trading dashboard with the backend and managing data such as orders, holdings, and positions.

I also learned how to organize a full-stack project into separate modules and maintain the code using Git and GitHub.

## Future Improvements

- Integrate reliable live stock market data.
- Improve portfolio performance tracking.
- Add interactive stock charts.
- Enhance watchlist functionality.
- Deploy the complete application.

## Developer

**Shravan Thakare**

- GitHub: https://github.com/ShravanX
- LinkedIn: https://linkedin.com/in/shravan-thakare-8b014a370

---

*Kubera is a personal development project built for learning and demonstrating full-stack web development. It is not an actual stockbroker or a platform for executing trades on stock exchanges.*
