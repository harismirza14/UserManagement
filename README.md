# Demo App

A full-stack user management web application built with **React**, **Vite**, and **Supabase**. It features authentication (sign up, sign in, sign out) and a protected dashboard for managing user records with full CRUD operations.

---

##  Features

- User authentication (Sign Up / Sign In / Sign Out) via Supabase Auth
- Protected routes — unauthenticated users are redirected to login
- Create, Read, Update, and Delete user records
- Responsive UI with CSS Modules
- Real-time state management with React Context API

---

## 🛠️ Tech Stack

| Layer       | Technology          |
|-------------|---------------------|
| Frontend    | React 18, Vite      |
| Styling     | CSS Modules         |
| Backend/DB  | Supabase (PostgreSQL)|
| Routing     | React Router DOM    |

---

##  Project Structure

```
Demo-App/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── context/
│   │   └── AuthContext.jsx      # Auth state & Supabase auth methods
│   ├── lib/
│   │   └── supabase.js          # Supabase client initialization
│   ├── Pages/
│   │   ├── Login.jsx            # Sign in page
│   │   ├── Login.module.css
│   │   ├── Signup.jsx           # Sign up page
│   │   ├── Signup.module.css
│   │   ├── User.jsx             # Protected user management dashboard
│   │   └── User.module.css
│   ├── App.jsx                  # App entry, routing, protected routes
│   ├── App.css
│   └── main.jsx
├── .env                         # Environment variables (NOT committed)
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

---

##  Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- A [Supabase](https://supabase.com/) project with a table named `DemoApp`

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/demo-app.git
cd demo-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

> ⚠️ Never commit your `.env` file. It is listed in `.gitignore`.

### 4. Set Up Supabase Table

In your Supabase project, create a table called `DemoApp` with the following columns:

| Column       | Type        |                   
|--------------|-------------|
| `id`         | uuid        | 
| `Name`       | text        |
| `City`       | text        | 
| `gender`     | text        | 
| `created_at` | timestamptz | 

 > Note: Column names are case-sensitive because they were created with quotes in PostgreSQL. In production systems, lowercase naming is recommended.

### 5. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

---

##  Authentication Flow

1. New users register via `/signup` (name, city, gender, email, password)
2. After signup, users are redirected to `/login`
3. On successful login, users are sent to `/users` (protected dashboard)
4. Auth state is managed globally via `AuthContext`
5. Unauthenticated access to `/users` redirects to `/login`

---

## Available Scripts

| Script          | Description                    |
|-----------------|--------------------------------|
| `npm run dev`   | Start development server       |
| `npm run build` | Build for production           |
| `npm run preview` | Preview production build     |

---

##  Environment Variables Reference

| Variable                  | Description                        |
|---------------------------|------------------------------------|
| `VITE_SUPABASE_URL`       | Your Supabase project URL          |
| `VITE_SUPABASE_ANON_KEY`  | Your Supabase anonymous/public key |

---

