import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from "./components/Layout";
import Courses from "./views/pages/Courses";
import { Home } from "./components/Home";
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
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';
import { JavaScript } from './components/tutorialDocumentation/javaScriptTutorial/JavaScript';
import { HTML } from './components/tutorialDocumentation/htmlTutorial/Html';
import { CSS } from './components/tutorialDocumentation/cssTutorial/CSS';
import ReactDocumentation from './components/tutorialDocumentation/reactTutorial/React';
import HTMLAssignment from './components/assignments/HTMLAssignment';
import CSSAssignment from './components/assignments/CSSAssignment';
import JavaScriptAssignment from './components/assignments/JavaScriptAssignment';
import ReactAssignment from './components/assignments/ReactAssignment';
import NodeAssignment from './components/assignments/NodeAssignment';
import ExpressAssignment from './components/assignments/ExpressAssignment';

function App() {
  return (
    <>
      <Router>
        <Layout>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path="/courses" element={<ProtectedRoute><Courses /></ProtectedRoute>} />
            <Route path="/assignments" element={<ProtectedRoute><Assignments /></ProtectedRoute>} />
            <Route path="/assignments/html" element={<ProtectedRoute><HTMLAssignment /></ProtectedRoute>} />
            <Route path="/assignments/css" element={<ProtectedRoute><CSSAssignment /></ProtectedRoute>} />
            <Route path="/assignments/javascript" element={<ProtectedRoute><JavaScriptAssignment /></ProtectedRoute>} />
            <Route path="/assignments/react" element={<ProtectedRoute><ReactAssignment /></ProtectedRoute>} />
            <Route path="/assignments/node" element={<ProtectedRoute><NodeAssignment /></ProtectedRoute>} />
            <Route path="/assignments/express" element={<ProtectedRoute><ExpressAssignment /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
            <Route path="/mock-interview" element={<ProtectedRoute><MockInterview /></ProtectedRoute>} />
            <Route path="/certificates" element={<ProtectedRoute><Certificates /></ProtectedRoute>} />
            <Route path="/library" element={<ProtectedRoute><Library /></ProtectedRoute>} />
            <Route path="/tutorials" element={<ProtectedRoute><Tutorials /></ProtectedRoute>} />
            <Route path="/help" element={<ProtectedRoute><Help /></ProtectedRoute>} />
            <Route path="/forums" element={<ProtectedRoute><Forums /></ProtectedRoute>} />
            <Route path="/discussions" element={<ProtectedRoute><Discussions /></ProtectedRoute>} />
            <Route path="/study-groups" element={<ProtectedRoute><StudyGroups /></ProtectedRoute>} />
            <Route path="/js" element={<ProtectedRoute><JavaScript /></ProtectedRoute>} />
            <Route path="/html" element={<ProtectedRoute><HTML/></ProtectedRoute>} />
            <Route path="/css" element={<ProtectedRoute><CSS/></ProtectedRoute>} />
            <Route path="/react" element={<ProtectedRoute><ReactDocumentation/></ProtectedRoute>} />
            {/* <Route path="/code" element={<ExpressAssignment/>} /> */}
          </Routes>
        </Layout>
      </Router>
    </>
  );
}

export default App;
