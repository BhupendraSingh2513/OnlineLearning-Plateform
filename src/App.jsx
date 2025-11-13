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
import JsFooter from './components/tutorialDocumentation/javaScriptTutorial/JsFooter';
import CssFooter from './components/tutorialDocumentation/cssTutorial/cssFooter';
import { HTML } from './components/tutorialDocumentation/htmlTutorial/Html';
import CSSIntroduction from './components/tutorialDocumentation/cssTutorial/cssLecture/1_Introduction';
import CSSSelectors from './components/tutorialDocumentation/cssTutorial/cssLecture/2_Selectors';
import CSSColorsFontsText from './components/tutorialDocumentation/cssTutorial/cssLecture/3_ColorsFontsText';
import CSSBoxModel from './components/tutorialDocumentation/cssTutorial/cssLecture/4_BoxModel';
import CSSDisplayAndUnits from './components/tutorialDocumentation/cssTutorial/cssLecture/5_DisplayAndUnits';
import CSSSpecificityAndInheritance from './components/tutorialDocumentation/cssTutorial/cssLecture/6_SpecificityAndInheritance';
import PersonalInfoCard from './components/tutorialDocumentation/cssTutorial/cssLecture/7_PersonalInfoCardProject';
import CSSPersonalInfoCard from './components/tutorialDocumentation/cssTutorial/cssLecture/7_PersonalInfoCardProject';
import CSSPositioning from './components/tutorialDocumentation/cssTutorial/cssLecture/8_Positioning';
import CSSPositioningDetailed from './components/tutorialDocumentation/cssTutorial/cssLecture/8_Positioning';
import CSSFlexbox from './components/tutorialDocumentation/cssTutorial/cssLecture/9_Flexbox';
import CSSFlexboxNotes from './components/tutorialDocumentation/cssTutorial/cssLecture/9_Flexbox';
import CSSFlexboxAdvanced from './components/tutorialDocumentation/cssTutorial/cssLecture/10_FlexboxAdvanced';
import CSSGridBasics from './components/tutorialDocumentation/cssTutorial/cssLecture/11_GridBasics';
import CSSGridAdvanced from './components/tutorialDocumentation/cssTutorial/cssLecture/12_GridAdvanced';
import CSSFloatAndClear from './components/tutorialDocumentation/cssTutorial/cssLecture/13_FloatAndClear';
import LandingPageProject from './components/tutorialDocumentation/cssTutorial/cssLecture/14_LandingPageProject';
import CSSLandingPageProject from './components/tutorialDocumentation/cssTutorial/cssLecture/14_LandingPageProject';
import CSSResponsiveDesign from './components/tutorialDocumentation/cssTutorial/cssLecture/15_ResponsiveDesign';
import CSSMediaQueries from './components/tutorialDocumentation/cssTutorial/cssLecture/16_MediaQueries';
import CSSVariablesAndTheming from './components/tutorialDocumentation/cssTutorial/cssLecture/17_VariablesAndTheming';
import CSSPseudoClassesElements from './components/tutorialDocumentation/cssTutorial/cssLecture/18_PseudoClassesElements';
import CSSFormsButtons from './components/tutorialDocumentation/cssTutorial/cssLecture/19_FormsButtons';
import CSSTransitions from './components/tutorialDocumentation/cssTutorial/cssLecture/20_Transitions';
import CSSPortfolioTutorial from './components/tutorialDocumentation/cssTutorial/cssLecture/21_PortfolioTutorialProject';
import CSSTransformsAnimations from './components/tutorialDocumentation/cssTutorial/cssLecture/22_TransformsAnimations';
import CSSAdvancedFunctions from './components/tutorialDocumentation/cssTutorial/cssLecture/23_AdvancedFunctions';
import TailwindIntro from './components/tutorialDocumentation/cssTutorial/cssLecture/24_TailwindIntro';
import CSSBEMMethodology from './components/tutorialDocumentation/cssTutorial/cssLecture/25_BEMMethodology';
import CSSDebuggingAccessibility from './components/tutorialDocumentation/cssTutorial/cssLecture/26_DebuggingAccessibility';
import CSSLandingPageTutorial from './components/tutorialDocumentation/cssTutorial/cssLecture/27_LandingPageTutorial';
import CSSFinalProject from './components/tutorialDocumentation/cssTutorial/cssLecture/28_FinalProject';
import CSSFinalProjectFullWidth from './components/tutorialDocumentation/cssTutorial/cssLecture/28_FinalProject';
import CSSFilterDemo from './Code';
import { CSS } from './components/tutorialDocumentation/cssTutorial/CSS';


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
            <Route path="/code" element={<CSSFilterDemo/>} />
          </Routes>
        </Layout>
      </Router>
    </>
  );
}

export default App;
