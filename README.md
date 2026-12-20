# Printora – Custom Printing Platform

## 1. Project Overview

Printora is a custom printing e-commerce platform that allows users to explore different printing products and customize their selections.

The application provides product categories, product details, customization options, user authentication, and product management.

This project uses the MERN-related technologies MongoDB, Express.js, React.js, and Node.js, with Next.js for the frontend application.

## 2. Features

- Product categories and product listings.
- Dynamic product pages using reusable components and JSON data.
- Product customization options.
- User authentication.
- Admin product management.
- MongoDB database integration.
- Express.js REST API for retrieving products.
- API input validation and error handling.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| Next.js | Frontend application |
| React.js | UI components |
| Tailwind CSS | Styling |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB | Database |
| Mongoose | Database operations |
| JavaScript | Backend development |
| Git and GitHub | Version control |

## 4. Project Architecture

The application contains two main parts:

**Frontend**
- Built using Next.js and React.js.
- Displays product categories and product details.
- Uses reusable components and JSON-based product data.

**Backend**
- Built using Node.js and Express.js.
- Connects to MongoDB using Mongoose.
- Provides REST API endpoints to retrieve product information.

### Architecture Flow

User → Next.js / React Frontend → Express.js API → Mongoose → MongoDB

The Express API can also be tested independently using a browser or API testing tool.

## 5. Backend API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Checks server status |
| GET | `/api/products` | Retrieves all products |
| GET | `/api/products/:slug` | Retrieves a product by slug |

### Example API Requests

Get all products:

`GET http://localhost:5000/api/products`

Get a single product:

`GET http://localhost:5000/api/products/classic-pique-polo`

### Error Handling

- 400 – Invalid product slug.
- 404 – Product not found or API route not found.
- 500 – Server or database error.

## 6. Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB connection
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/DevayaniJagtap/Printora.git
cd Printora
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env.local` file in the project root.

Add your MongoDB connection string:

```env
MONGODB_URI=your_mongodb_connection_string
```

Do not upload your `.env.local` file or database credentials to GitHub.

### Step 4: Start the Frontend

```bash
npm run dev
```

Open `http://localhost:3000`.

### Step 5: Start the Express Backend

Open another terminal and run:

```bash
npm run server
```

The backend runs at `http://localhost:5000`.

## 7. API Testing

The following API tests were performed:

| Test Case | Expected Result | Status |
|---|---|---|
| Health check | 200 OK | Passed |
| Retrieve all products | 200 OK | Passed |
| Retrieve product by slug | 200 OK | Passed |
| Invalid product slug | 400 Bad Request | Passed |
| Non-existing product | 404 Not Found | Passed |

The GET all products API successfully retrieved 664 products during testing.

## 8. Screenshots

Add screenshots of:

1. Printora homepage.
2. Product listing page.
3. Product customization page.
4. MongoDB connection and backend terminal.
5. GET all products API response.
6. GET product by slug API response.
7. Invalid slug and product not found responses.

## 9. AI Development Experience – Code0

Code0 was used as a development assistance tool during the project.

Document 3–5 actual development activities. For each activity, explain:

- Task given to Code0.
- How Code0 helped.
- What was independently verified.
- Final outcome.

The completed activity records are included in the Code0 Development Activities section of this README.

## 10. Current Limitations

- The Express product API currently supports GET operations.
- POST, PUT and DELETE product endpoints have not been implemented in this Express API.
- The existing frontend is not connected to these new Express GET endpoints.
- API testing was performed independently of the frontend.

## 11. GitHub Repository

Repository: https://github.com/DevayaniJagtap/Printora

## 12. Conclusion

Printora demonstrates a custom printing e-commerce platform with a React-based frontend, MongoDB database integration, and an Express.js backend.

The project includes product retrieval APIs, database connectivity, input validation, error handling, and API testing.
