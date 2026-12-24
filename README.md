\# To-Do List Management System



A full-stack To-Do List Management System developed using React, Node.js, Express.js, and MongoDB. The application allows users to register, log in, and manage their personal tasks securely.



\## Project Overview



The To-Do List Management System helps users organize their daily activities by creating, viewing, updating, completing, and deleting tasks. It uses JWT authentication to protect user accounts and ensure that users can access only their own tasks.



\## Features



\- User registration and login.

\- Secure password hashing using bcrypt.

\- JWT-based authentication.

\- Protected API routes.

\- Create new tasks.

\- View personal tasks.

\- Update task details.

\- Mark tasks as completed.

\- Delete tasks.

\- Add task descriptions and due dates.

\- MongoDB database integration.



\## Technologies Used



\*\*Frontend\*\*

\- React.js

\- Vite

\- Axios

\- React Router DOM

\- CSS



\*\*Backend\*\*

\- Node.js

\- Express.js

\- MongoDB

\- Mongoose

\- JSON Web Token (JWT)

\- bcryptjs



\## Project Structure



```text

task-management-system/

│

├── backend/

│   ├── config/

│   ├── controllers/

│   ├── middleware/

│   ├── models/

│   ├── routes/

│   ├── .env

│   ├── package.json

│   └── server.js

│

├── frontend/

│   ├── public/

│   ├── src/

│   │   ├── api/

│   │   ├── assets/

│   │   ├── App.jsx

│   │   ├── App.css

│   │   └── index.css

│   └── package.json

│

├── .gitignore

└── README.md

```



\## Installation and Setup



\### 1. Clone the Repository



```bash

git clone https://github.com/sushantbasnet-40/task-management-system.git

```



Open the project directory:



```bash

cd task-management-system

```



\### 2. Backend Setup



Open a terminal:



```bash

cd backend

npm install

```



Create a `.env` file inside the backend folder and configure:



```env

PORT=5000

MONGO\_URI=your\_mongodb\_connection\_string

JWT\_SECRET=your\_secure\_random\_secret

```



Replace the placeholder values with your own MongoDB connection string and a secure JWT secret.



Start the backend:



```bash

npm run dev

```



The backend runs at:



`http://localhost:5000`



\### 3. Frontend Setup



Open a second terminal:



```bash

cd frontend

npm install

```



Start the frontend:



```bash

npm run dev

```



Open the application:



`http://localhost:5173`



\## API Endpoints



\### User Authentication



| Method | Endpoint | Description |

|---|---|---|

| POST | `/api/users/register` | Register a new user |

| POST | `/api/users/login` | Log in a user |

| GET | `/api/users/profile` | Get logged-in user profile |



\### Task Management



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/tasks` | Get user's tasks |

| POST | `/api/tasks` | Create a task |

| PUT | `/api/tasks/:id` | Update a task |

| PATCH | `/api/tasks/:id/completion` | Update task completion |

| DELETE | `/api/tasks/:id` | Delete a task |



Protected task endpoints require a valid JWT Bearer token in the Authorization header.



\## Database Setup



This project uses MongoDB for storing user accounts and tasks.



You can use MongoDB Atlas or a local MongoDB installation.



Create a MongoDB database and configure its connection string in the backend `.env` file.



\## Security



\- Passwords are hashed using bcryptjs.

\- JWT is used for authentication.

\- Protected routes require valid authentication.

\- Each task is associated with its owner.

\- Environment variables are excluded from Git using `.gitignore`.



\*\*Important:\*\* Never upload your actual `.env` file or share your database credentials.



\## Author



\*\*Sushant Basnet\*\*



GitHub: https://github.com/sushantbasnet-40



\## Project Repository



https://github.com/sushantbasnet-40/task-management-system



