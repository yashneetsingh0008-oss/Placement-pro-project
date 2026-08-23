import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import useLocalStorage from './hooks/useLocalStorage';
import Home from './pages/Home';
import About from './pages/About';
import Aptitude from './pages/Aptitude';
import Coding from './pages/Coding';
import Technical from './pages/Technical';
import Interview from './pages/Interview';
import Companies from './pages/Companies';
import CompanyDetails from './pages/CompanyDetails';
import MockTest from './pages/MockTest';
import MockTestResults from './pages/MockTestResults';
import Dashboard from './pages/Dashboard';
import Progress from './pages/Progress';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import './styles/global.css';

function App() {
  const [latestAptitudeResult, setLatestAptitudeResult] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useLocalStorage('is-logged-in', false);
  const [studentName, setStudentName] = useLocalStorage('student-name', '');

  function handleQuizComplete(score, total) {
    setLatestAptitudeResult({ score, total });
  }

  function handleLogin(name) {
    setStudentName(name);
    setIsLoggedIn(true);
  }

  return (
    <Routes>
      <Route path="/" element={<Layout latestAptitudeResult={latestAptitudeResult} />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="aptitude" element={<Aptitude onQuizComplete={handleQuizComplete} />} />
        <Route path="coding" element={<Coding />} />
        <Route path="technical" element={<Technical />} />
        <Route path="interview" element={<Interview />} />
        <Route path="companies" element={<Companies />} />
        <Route path="companies/:companyId" element={<CompanyDetails />} />
        <Route path="mock-test" element={<MockTest />} />
        <Route path="login" element={<Login onLogin={handleLogin} />} />

        <Route element={<ProtectedRoute isAuthenticated={isLoggedIn} />}>
          <Route path="dashboard" element={<Dashboard studentName={studentName} />} />
          <Route path="progress" element={<Progress />} />
          <Route path="mock-test/results" element={<MockTestResults />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
