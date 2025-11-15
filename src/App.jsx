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
import { HTML } from './components/tutorialDocumentation/htmlTutorial/Html';
import { CSS } from './components/tutorialDocumentation/cssTutorial/CSS';
import ContextApi from './components/tutorialDocumentation/reactTutorial/reactLecture/25_ContextApi';
import ThemeToggle from './components/tutorialDocumentation/reactTutorial/reactLecture/26_ContextApiProject';
import ContextApiProject from './components/tutorialDocumentation/reactTutorial/reactLecture/26_ContextApiProject';
import Redux from './components/tutorialDocumentation/reactTutorial/reactLecture/27_Redux';
import UseSelector from './components/tutorialDocumentation/reactTutorial/reactLecture/28_UseSelector';
import UseDispatch from './components/tutorialDocumentation/reactTutorial/reactLecture/29_UseDispatch';
import ReduxMiniProjects from './components/tutorialDocumentation/reactTutorial/reactLecture/30_ReduxMiniProjects.Jsx';
import FormsValidation from './components/tutorialDocumentation/reactTutorial/reactLecture/31_FormsValidation';
import FormsValidationMiniProjects from './components/tutorialDocumentation/reactTutorial/reactLecture/32_FormsValidationMiniProjects';
import CustomHooks from './components/tutorialDocumentation/reactTutorial/reactLecture/33_CustomHooks';
import Tailwind from './components/tutorialDocumentation/reactTutorial/reactLecture/34_TailwindCSS';
import BlogApp from './components/tutorialDocumentation/reactTutorial/reactLecture/35_MiniProject';
import Crud from './components/tutorialDocumentation/reactTutorial/reactLecture/36_Crud';
import CrudProjects from './components/tutorialDocumentation/reactTutorial/reactLecture/37_CrudProject';
import TodoApp from './Code';
import LocalStorage from './components/tutorialDocumentation/reactTutorial/reactLecture/38_LocalStorage';
import LoginMock from './components/tutorialDocumentation/reactTutorial/reactLecture/39_LoginMock';
import FolderStructure from './components/tutorialDocumentation/reactTutorial/reactLecture/40_FolderStructure';
import ReactDeployment from './components/tutorialDocumentation/reactTutorial/reactLecture/41_ReactDeployment';
import NetlifyDeployment from './components/tutorialDocumentation/reactTutorial/reactLecture/42_NetlifyDeployment';
import VercelDeployment from './components/tutorialDocumentation/reactTutorial/reactLecture/43_VercelDeployment';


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
            <Route path="/html" element={<ProtectedRoute><HTML/></ProtectedRoute>} />
            <Route path="/css" element={<ProtectedRoute><CSS/></ProtectedRoute>} />
            <Route path="/code" element={<VercelDeployment/>} />
          </Routes>
        </Layout>
      </Router>
    </>
  );
}

export default App;
