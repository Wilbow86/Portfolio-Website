import logo from './logo.svg';
import './App.css';

import routes from "./routes";

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Landing from './pages/landing';
import Resume from './pages/Resume';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

function App() {
  return (
    <Routes>

    <Route path="/" element={<Landing />} />
    <Route path="/resume" element={<Resume />} />
    <Route path="/projects" element={<Projects />} />
    <Route path="/contact" element={<Contact />} />

    {routes.map(({ path, component: Component }) => (
        <Route key={path} path={path} element={<Component />} />
      ))}

    </Routes>
  );
}

export default App;
