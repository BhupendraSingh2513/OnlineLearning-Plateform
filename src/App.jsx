import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from "./components/Layout";
import Courses from "./views/pages/Courses";
import { Home } from "./components/Home";
import Dashboard from "./views/pages/Dashboard";
import Assignments from './views/pages/Assignment';
import Settings from './views/pages/Settings';
import MockInterview from './views/pages/MockInterview';
import Certificates from './views/pages/Certificates';
import Library from './views/pages/Library';
import Tutorials from './views/pages/Tutorials';
import Help from './views/pages/Help';
import Forums from './views/pages/Forums';
import Discussions from './views/pages/Discussions';
import StudyGroups from './views/pages/StudyGroups';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/assignments" element={<Assignments/>} />
          <Route path="/settings" element={<Settings/>} />
          <Route path="/mock-interview" element={<MockInterview/>} />
          <Route path="/certificates" element={<Certificates/>} />
          <Route path="/library" element={<Library/>} />
          <Route path="/tutorials" element={<Tutorials/>} />
          <Route path="/help" element={<Help/>} />
          <Route path="/forums" element={<Forums/>} />
          <Route path="/discussions" element={<Discussions/>} />
          <Route path="/study-groups" element={<StudyGroups/>} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
