import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import AddStudent from './pages/AddStudent';
import StudentDetails from './pages/StudentDetails';
import About from './pages/About';
import NotFound from './pages/NotFound';
import { generateStudentId } from './utils/studentHelpers';
import { loadStudents, saveStudents } from './utils/storage';

function App() {
  const [students, setStudents] = useState(() => loadStudents());

  useEffect(() => {
    saveStudents(students);
  }, [students]);

  const handleAddStudent = (formData) => {
    const newStudent = {
      id: generateStudentId(students),
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      course: formData.course,
      status: 'Active',
      registrationDate: new Date().toISOString().split('T')[0],
    };

    setStudents((prevStudents) => [...prevStudents, newStudent]);
    return newStudent;
  };

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/dashboard"
            element={<Dashboard students={students} />}
          />
          <Route path="/students" element={<Students students={students} />} />
          <Route
            path="/students/add"
            element={
              <AddStudent students={students} onAddStudent={handleAddStudent} />
            }
          />
          <Route
            path="/students/:id"
            element={<StudentDetails students={students} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
