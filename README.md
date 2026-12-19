# AcademicFlow — Student Management Dashboard

**Simplifying Student Management**

AcademicFlow is a responsive Student Management Dashboard built with React.js. It lets you view enrollment summaries, browse and search students, add new students through a validated form, and open a detailed profile for each student.

This is a **frontend-only** project. It needs no backend or database: the app starts with mock student data, and new students are saved in the browser's **Local Storage**, so they are still there after a page refresh.

🔗 **Live Demo:** _add your Netlify link here_

---

## Technologies Used

| Technology            | Purpose                                         |
| --------------------- | ----------------------------------------------- |
| **React.js 19**       | Functional components, props, `useState`, `useEffect` |
| **Vite**              | Development server and production build         |
| **React Router DOM**  | Client-side routing and dynamic routes          |
| **CSS3**              | Modular stylesheets and responsive layout       |
| **Lucide React**      | Icons                                           |
| **Local Storage API** | Saving student data in the browser              |

---

## Features

- **Home Page** with a welcome message, an app overview and quick navigation links
- **Dashboard** with summary cards for *Total Students*, *Active Students* and *Total Courses*, plus a *Recently Added Students* section
- **Students Page** listing each student's name, email, course and status
  - Search students by name
  - Filter by course and by status
  - "View Details" link for every student
- **Add Student Page** with a form for name, email, phone number and course
  - Validates required fields, email format, a 10-digit phone number and duplicate emails
  - Shows an error message under each invalid field
  - Shows a success message after a student is added
- **Student Details Page** using the dynamic route `/students/:id`, with a "Back to Students" button and a friendly message for unknown IDs
- **About Page** explaining the purpose of the application
- **Custom 404 Page** for invalid routes, with a link back to Home
- **Local Storage persistence:** added students stay after a refresh
- **Responsive design:** collapsible sidebar on mobile, stacked cards and horizontally scrollable tables
- **Page titles:** the browser tab title updates for each route

---

## Routes

| Path               | Page            |
| ------------------ | --------------- |
| `/`                | Home            |
| `/dashboard`       | Dashboard       |
| `/students`        | Students List   |
| `/students/add`    | Add Student     |
| `/students/:id`    | Student Details |
| `/about`           | About           |
| `*`                | 404 Not Found   |

---

## Folder Structure

```
react-student-management-dashboard/
├── public/
│   └── favicon.svg
├── screenshots/              # Screenshots used in this README
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── DetailItem.jsx
│   │   ├── EmptyState.jsx
│   │   ├── FormField.jsx
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── PageHeader.jsx
│   │   ├── SearchBar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StatCard.jsx
│   │   ├── StatusBadge.jsx
│   │   ├── StudentForm.jsx
│   │   └── StudentTable.jsx
│   ├── data/                 # Mock data and navigation config
│   │   ├── navigationData.js
│   │   └── studentsData.js
│   ├── pages/                # One component per route
│   │   ├── About.jsx
│   │   ├── AddStudent.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   ├── StudentDetails.jsx
│   │   └── Students.jsx
│   ├── styles/               # Modular CSS
│   │   ├── variables.css
│   │   ├── global.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   └── pages.css
│   ├── utils/                # Helper functions
│   │   ├── storage.js
│   │   ├── studentHelpers.js
│   │   └── validation.js
│   ├── App.jsx               # Routes and student state
│   └── main.jsx              # App entry point
├── index.html
├── netlify.toml              # Netlify build and SPA redirect settings
├── package.json
└── vite.config.js
```

---

## Installation

**Prerequisite:** [Node.js](https://nodejs.org/) version 20.19 or newer (22 LTS recommended).

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/react-student-management-dashboard.git
   ```
2. Go to the project folder:
   ```bash
   cd react-student-management-dashboard
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

---

## Commands to Run the Application

| Command           | Description                                      |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Start the development server (http://localhost:5173) |
| `npm run build`   | Create a production build in the `dist/` folder  |
| `npm run preview` | Preview the production build locally             |
| `npm run lint`    | Check the code with oxlint                       |

---

## Screenshots

### Home
![Home page](screenshots/home.png)

### Dashboard
![Dashboard page](screenshots/dashboard.png)

### Students
![Students page](screenshots/students.png)

### Add Student
![Add Student page](screenshots/add-student.png)

### Student Details
![Student Details page](screenshots/student-details.png)

### About
![About page](screenshots/about.png)

### 404 Not Found
![404 page](screenshots/not-found.png)

---

## Deployment

The app is deployed on **Netlify**. The included `netlify.toml` sets:

- Build command: `npm run build`
- Publish directory: `dist`
- A redirect rule that sends every route to `index.html`, so refreshing a page such as `/students/AF-101` doesn't return a 404

---

## Author

**Datla Akshaya** — Individual React Mini Project
