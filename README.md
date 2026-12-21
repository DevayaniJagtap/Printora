# Printora – Custom Printing & E-Commerce Platform

## 1. Project Overview

**Printora** is a custom printing and e-commerce web application that allows customers to explore printing products, customize product options, and manage their shopping experience.

The platform provides a customer-facing website and an Admin Panel for product management. It uses a reusable, data-driven product structure to display different product categories and their specific customization options.

**Live Website:** https://digitalprintora.tech/  
**GitHub Repository:** https://github.com/DevayaniJagtap/Printora

---

## 2. Project Objectives

- Develop a responsive custom printing e-commerce platform.
- Provide multiple printing product categories.
- Implement reusable product pages using JSON-based configuration.
- Provide product customization options.
- Integrate MongoDB for storing application data.
- Develop backend APIs for retrieving product information.
- Provide an Admin Panel for product management.
- Maintain structured, reusable, and maintainable code.

---

## 3. Key Features

### Customer Website

- Responsive homepage and navigation.
- Multiple product categories.
- Product listing and product detail pages.
- Product-specific customization options.
- Dynamic product information.
- Product pricing and availability information.
- User authentication.
- Shopping experience with product selection.

### Admin Panel

- Admin dashboard interface.
- Product management.
- Product information management.
- MongoDB integration for product data.
- Backend API integration for retrieving product information.

### Backend

- Node.js and Express.js server.
- MongoDB database connection using Mongoose.
- REST API endpoints.
- Product retrieval by category-independent product slug.
- Input validation and error responses.
- Health-check endpoint.

---

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| Next.js | Frontend application framework |
| React.js | User interface development |
| Tailwind CSS | Styling and responsive design |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JavaScript | Application development |
| Git & GitHub | Version control |

---

## 5. Project Architecture

The project follows a frontend, backend, and database architecture.

```text
                 CUSTOMER / ADMIN
                        |
                        v
                Next.js / React UI
                        |
                        v
                 Backend API
                 Node.js + Express
                        |
             -----------------------
             |                     |
             v                     v
       Product API           Health API
             |
             v
          Mongoose
             |
             v
          MongoDB
          Database
          printora
             |
             v
          products
```

### Architecture Description

1. The frontend provides customer and admin interfaces.
2. The frontend communicates with backend API endpoints.
3. Express.js handles incoming API requests.
4. Mongoose manages communication with MongoDB.
5. MongoDB stores product information in the `printora` database.
6. The backend returns product data in JSON format.

---

## 6. Product Management Using JSON

Printora uses a reusable product-page approach to maintain consistency across different product categories.

Instead of creating completely separate page structures for every product, common product information and category-specific customization options are organized using structured data.

### Benefits

- Reusable product page structure.
- Easier product management.
- Category-specific customization options.
- Reduced duplicate code.
- Easier integration with backend APIs.

---

## 7. Project Structure

The main project structure is organized as follows. Exact folders may vary depending on the current repository.

```text
Printora/
│
├── app/
│   ├── page.js
│   ├── admin/
│   └── api/
│
├── components/
│
├── public/
│   └── screenshots/
│
├── server/
│   ├── server.js
│   ├── db.js
│   ├── Product.js
│   └── productRoutes.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

### Important Backend Files

| File | Description |
|---|---|
| `server.js` | Express server and API endpoints |
| `db.js` | MongoDB connection configuration |
| `Product.js` | Mongoose product schema |
| `productRoutes.js` | Product route definitions |

---

## 8. Database Configuration

**Database:** MongoDB  
**Database Name:** `printora`  
**Collection:** `products`

The product collection stores information such as:

- Product ID
- Product slug
- Product name
- Description
- Product images
- Price and original price
- Rating and review count
- Stock availability
- Product colors
- Product attributes
- Customization information
- Category information

The database connection is configured through an environment variable.

### Environment Variable

Create a `.env.local` file in the project root:

```env
MONGODB_URI=your_mongodb_connection_string
```

**Important:** Never upload `.env.local` or database credentials to GitHub.

---

## 9. Installation and Setup

### Prerequisites

- Node.js installed.
- npm installed.
- MongoDB database configured.
- Git installed.

### Step 1: Clone the Repository

```bash
git clone https://github.com/DevayaniJagtap/Printora.git
```

### Step 2: Navigate to the Project

```bash
cd Printora
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create `.env.local` in the root directory and add your MongoDB connection string.

```env
MONGODB_URI=your_mongodb_connection_string
```

### Step 5: Start the Frontend

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Step 6: Start the Backend

Open another terminal in the project directory:

```bash
npm run server
```

Backend URL:

```text
http://localhost:5000
```

---

## 10. Backend API Documentation

The backend provides REST API endpoints for application health and product retrieval.

### 10.1 Health Check API

**Endpoint:**

```http
GET /api/health
```

**Purpose:** Checks whether the backend server is running.

### 10.2 Get All Products

**Endpoint:**

```http
GET /api/products
```

**Purpose:** Retrieves all products from MongoDB.

**Successful response structure:**

```json
{
  "success": true,
  "count": 664,
  "data": []
}
```

The actual product objects are returned inside the `data` array.

### 10.3 Get Product by Slug

**Endpoint:**

```http
GET /api/products/:slug
```

**Example:**

```http
GET /api/products/classic-pique-polo
```

**Purpose:** Retrieves a specific product using its slug.

### 10.4 Error Handling

The backend handles:

- Invalid product slugs.
- Products that do not exist.
- Unknown API routes.
- Database connection errors.

---

## 11. Testing and Verification

The following backend checks were performed during development.

| Test | Result |
|---|---|
| MongoDB connection | Successful |
| Backend server startup | Successful |
| Health API | Successful |
| Get all products API | Successful |
| Product count | 664 |
| Get product by slug | Successful |
| Invalid slug handling | Tested |
| Non-existent product handling | Tested |

**Verified database result:** The `printora` database contains 664 product documents in the `products` collection at the time of testing.

---

## 12. Screenshots

Add actual project screenshots to the `public/screenshots/` directory and use the image references below for the screenshots you have saved.

### Homepage

![Printora Homepage](public/screenshots/homepage.png)

### Product Listing

![Product Listing](public/screenshots/products.png)

### Product Customization

![Product Customization](public/screenshots/product-customization.png)

### Admin Dashboard

![Admin Dashboard](public/screenshots/admin-dashboard.png)

### Admin Product Management

![Admin Product Management](public/screenshots/admin-products.png)

### Backend Health API

![Health API](public/screenshots/api-health.png)

### Products API

![Products API](public/screenshots/api-products.png)

---

## 13. AI-Assisted Development – Code0

Code0 was explored as an AI-assisted development tool during the project.

The development workflow focused on understanding existing code, identifying issues, and validating changes independently.

### Development Activities

**Activity 1: Project Structure Review**

- Reviewed the existing project structure.
- Inspected frontend and backend files.
- Identified the responsibilities of important project files.

**Activity 2: Backend Code Review**

- Reviewed the Express server implementation.
- Examined the MongoDB connection configuration.
- Inspected the product schema and API implementation.

**Activity 3: Database Configuration**

- Investigated the database connection and collection configuration.
- Identified the database name configuration issue.
- Verified the connection against the intended `printora` database.

**Activity 4: API Testing**

- Checked the health endpoint.
- Verified product retrieval.
- Tested retrieving an individual product using its slug.

**Activity 5: Documentation**

- Organized project information.
- Documented the project architecture, setup instructions, API endpoints, and testing results.
- Reviewed the documentation against the implemented project.

### Independent Verification

AI-generated suggestions were not treated as automatically correct. Changes and API behavior were checked using the local development environment and MongoDB.

Code0 authentication and execution limitations affected some development activities, so this documentation does not claim that every implementation or test was completed automatically by Code0.

---

## 14. Challenges Faced

During development, the following challenges were addressed:

1. Maintaining a consistent UI across multiple product categories.
2. Creating reusable product-page structures.
3. Managing category-specific product customization options.
4. Configuring MongoDB connectivity.
5. Retrieving product information through backend APIs.
6. Debugging backend server and API issues.
7. Maintaining frontend and backend integration.

---

## 15. Future Enhancements

- Improve automated testing.
- Complete and strengthen admin authentication and authorization.
- Add product creation, editing, and deletion workflows where required.
- Integrate shopping cart and checkout functionality.
- Add payment gateway integration.
- Improve API validation and security.
- Add order management and tracking.
- Improve application performance and deployment monitoring.

---

## 16. Conclusion

Printora demonstrates the development of a custom printing and e-commerce platform using modern web technologies.

The project combines a reusable React-based frontend, Node.js and Express backend APIs, and MongoDB database integration. It provides customer-facing product pages, customization features, and an admin interface for product management.

The project also provided practical experience in frontend development, backend API development, database integration, debugging, testing, GitHub version control, and AI-assisted development.

---

## 17. Project Links

- **Live Website:** https://digitalprintora.tech/
- **GitHub Repository:** https://github.com/DevayaniJagtap/Printora

---

**Project:** Printora – Custom Printing & E-Commerce Platform  
**Technology:** MERN-related stack with Next.js  
**Developer:** Devayani Jagtap