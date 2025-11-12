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
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';
import { JavaScript } from './components/tutorialDocumentation/javaScriptTutorial/JavaScript';
import Functions from './components/tutorialDocumentation/javaScriptTutorial/javaScriptLecture/15_Functions';
import MetadataAndLinking from './components/tutorialDocumentation/htmlTutorial/htmlLecture/17_MetadataAndLinking';
import ContactFeedbackForm from './components/tutorialDocumentation/htmlTutorial/htmlLecture/18_Project3Contact&FeedbackForm';
import ResponsiveImages from './components/tutorialDocumentation/htmlTutorial/htmlLecture/19_ResponsiveImages';
import AccessibilityAndARIA from './components/tutorialDocumentation/htmlTutorial/htmlLecture/20_AccessibilityAndARIA';
import DataAttributes from './components/tutorialDocumentation/htmlTutorial/htmlLecture/21_DataAttributes';
import BestPractices from './components/tutorialDocumentation/htmlTutorial/htmlLecture/22_BestPractices';
import PersonalPortfolio from './components/tutorialDocumentation/htmlTutorial/htmlLecture/23_Project4PersonalPortfolio';

function App() {
  return (
    <>
      <Router>
        <Layout>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/courses" element={<ProtectedRoute><Courses /></ProtectedRoute>} />
            <Route path="/assignments" element={<ProtectedRoute><Assignments /></ProtectedRoute>} />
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
            <Route path="/functions" element={<ProtectedRoute><Functions /></ProtectedRoute>} />
            <Route path="/code" element={<PersonalPortfolio/>} />
          </Routes>
        </Layout>
      </Router>
    </>
  );
}

export default App;
