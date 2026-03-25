<!-- ABOUT THE PROJECT -->
## 📖 About The Project

INVENTO is a comprehensive inventory tracking system that allows users to manage their product stock efficiently. Built entirely on the MERN stack (MongoDB, Express.js, React, and Node.js), the application features a dynamic dashboard to monitor business performance, product limits, and total store value. It provides secure user authentication, profile management, and seamless media handling.

### ✨ Key Features

*   **Secure Authentication & Authorization**: User registration, login, and robust session management using HTTP-only cookies and JSON Web Tokens (JWT).
*   **User Profiles & Avatars**: Manage personal profile details, biographies, and custom avatars uploaded directly to Cloudinary.
*   **Inventory Dashboard**: View an overview of all products, total inventory value, and out-of-stock items at a single glance.
*   **Complete Product Management (CRUD)**: Easily add, view, edit, and safely delete items from your inventory.
*   **Detailed Product Records**: Track metadata strictly including SKU, category, stock quantity, price, rich-text description (via React Quill), and associated product images.
*   **Contact Form & Emailing**: Send communications straight from the app using integrated email services powered by Nodemailer.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### 💻 Built With

**Frontend Engine**:
*   React 18 & React DOM
*   Redux Toolkit (State Management)
*   React Router DOM (Navigation)
*   SASS (Styling Framework)
*   Axios (HTTP Client)
*   React Quill (Rich Text Editor)

**Backend Architecture**:
*   Node.js & Express.js API
*   MongoDB & Mongoose
*   JSON Web Tokens (JWT) & bcryptjs (Security)
*   Multer & Cloudinary (File/Image Uploading)
*   Nodemailer (Email Service)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->
## 🚀 Getting Started

Follow these instructions to set up the project locally on your machine.

### Prerequisites

Ensure you have the following services and tools installed/created:
*   [Node.js](https://nodejs.org/en/) (v16+ recommended)
*   A [MongoDB](https://www.mongodb.com/) Database URI (Atlas Cluster or Local Instance)
*   A [Cloudinary](https://cloudinary.com/) Account API Key for product image management.

### Installation

1. **Clone the repository**
   ```sh
   git clone https://github.com/AhmedJJ006/Invento.git
   ```

2. **Setup the Backend Services**
   ```sh
   cd INVENTO/backend
   npm install
   ```
   Create a `.env` file in the `backend` directory mapping the following fields:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=<Your MongoDB Connection String>
   JWT_SECRET=<Your Encrypted Server JWT Key>
   FRONTEND_URL=http://localhost:3000
   
   # For Email Functionality (Nodemailer)
   EMAIL_HOST=<Your Email Host (e.g., smtp.gmail.com)>
   EMAIL_USER=<Your Secure Contact Email>
   EMAIL_PASS=<Your App/Third-Party Specific Password>

   # For Image Hosting (Cloudinary)
   CLOUD_NAME=<Your Cloudinary Name>
   CLOUD_KEY=<Your Cloudinary API Key>
   CLOUD_SECRET=<Your Cloudinary API Secret>
   ```
   Start the backend dev server:
   ```sh
   npm run backend
   ```

3. **Setup the Frontend Client**
   ```sh
   cd ../frontend
   npm install
   ```
   Create a `.env` file in the `frontend` root configuring the backend API endpoint:
   ```env
   REACT_APP_BACKEND_URL=http://localhost:5000
   ```
   Start the frontend React application:
   ```sh
   npm start
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- PROJECT STRUCTURE -->
## 📂 Project Structure Snapshot

```text
INVENTO/
├── backend/            
│   ├── controllers/    # API logic and route handlers
│   ├── middleWare/     # Custom auth token and error tracking middlewares
│   ├── models/         # Mongoose Schemas definitions
│   ├── routes/         # Express endpoint definitions
│   ├── utils/          # Standalone utilities (nodemailer, etc.)
│   └── server.js       # Main runtime entry point
└── frontend/           
    └── src/
        ├── components/ # Granular reusable React components
        ├── customHook/ # Dedicated hooks for lifecycle/auth tracking
        ├── pages/      # View layer routing components
        ├── redux/      # Slices, store setup, asynchronous thunks
        └── services/   # Frontend API request aggregators
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTRIBUTING -->
## 🤝 Contributing

Contributions make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo or open an issue.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- LICENSE -->
## 📜 License

Distributed under the ISC License. 

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->
## 📬 Contact

AhmedJJ006 - [GitHub Profile](https://github.com/AhmedJJ006)

Project Link: [https://github.com/AhmedJJ006/Invento](https://github.com/AhmedJJ006/Invento)

<p align="right">(<a href="#readme-top">back to top</a>)</p>
