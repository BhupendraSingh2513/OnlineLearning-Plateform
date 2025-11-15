import React, { useState, useEffect, Suspense } from "react";
import JsHeader from "./ReactHeader";
import JsFooter from "./ReactFooter";

// Lazy-loaded React lecture components
const Introduction = React.lazy(() =>import("./reactLecture/1_ReactIntroduction"));
const Components = React.lazy(() =>import("./reactLecture/2_ComponentsJSX"));
const Props = React.lazy(() =>import("./reactLecture/3_Props"));
const Fragment = React.lazy(() =>import("./reactLecture/4_Fragment"));
const HigherOrderArrayMethods = React.lazy(() =>import("./reactLecture/5_HigherOrderArrayMethods"));
const Hooks = React.lazy(() =>import("./reactLecture/6_Hooks"));
const UseStateHooks = React.lazy(() =>import("./reactLecture/7_UseStateHooks"));
const UseStateHooksProject = React.lazy(() =>import("./reactLecture/8_UseStateHooksProject"));
const Event = React.lazy(() =>import("./reactLecture/9_Event"));
const ToDoListProject = React.lazy(() =>import("./reactLecture/10_ToDoListProject"));
const UseEffectHooks = React.lazy(() =>import("./reactLecture/11_UseEffectHooks"));
const UseEffectHooksProject = React.lazy(() =>import("./reactLecture/12_UseEffectProject"));
const FetchApi = React.lazy(() =>import("./reactLecture/13_FetchAPI"));
const Axios = React.lazy(() =>import("./reactLecture/14_Axios"));
const JSON = React.lazy(() =>import("./reactLecture/15_JSON"));
const ConditionalRendering = React.lazy(() =>import("./reactLecture/16_ConditionalRendering"));
const ReactRouterDOM = React.lazy(() =>import("./reactLecture/17_ReactRouterDOM"));
const UseNavigate = React.lazy(() =>import("./reactLecture/18_UseNavigate"));
const UseNavigateProject = React.lazy(() =>import("./reactLecture/19_UseNavigateProject"));
const UseParams = React.lazy(() =>import("./reactLecture/20_UseParams"));
const UseParamsProject = React.lazy(() =>import("./reactLecture/21_UseParamsProjects"));
const PropsDrilling = React.lazy(() =>import("./reactLecture/22_PropsDrilling"));
const Layout = React.lazy(() =>import("./reactLecture/23_LayoutChildren"));
const LayoutAdvance = React.lazy(() =>import("./reactLecture/24_LayoutHeaderFooter"));
const ContextApi = React.lazy(() =>import("./reactLecture/25_ContextApi"));
const ContextApiProject = React.lazy(() =>import("./reactLecture/26_ContextApiProject"));
const Redux = React.lazy(() =>import("./reactLecture/27_Redux"));
const UseSelector = React.lazy(() =>import("./reactLecture/28_UseSelector"));
const UseDispatch = React.lazy(() =>import("./reactLecture/29_UseDispatch"));
const ReduxMiniProject = React.lazy(() =>import("./reactLecture/30_ReduxMiniProjects"));
const FormValidation = React.lazy(() =>import("./reactLecture/31_FormsValidation"));
const FormValidationProject = React.lazy(() =>import("./reactLecture/32_FormsValidationMiniProjects"));
const CustomHooks = React.lazy(() =>import("./reactLecture/33_CustomHooks"));
const TailwindCSS = React.lazy(() =>import("./reactLecture/34_TailwindCSS"));
const MiniProject = React.lazy(() =>import("./reactLecture/35_MiniProject"));
const CRUD = React.lazy(() =>import("./reactLecture/36_Crud"));
const CRUDProject = React.lazy(() =>import("./reactLecture/37_CrudProject"));
const LocalStorage = React.lazy(() =>import("./reactLecture/38_LocalStorage"));
const LoginMock = React.lazy(() =>import("./reactLecture/39_LoginMock"));
const FolderStructure = React.lazy(() =>import("./reactLecture/40_FolderStructure"));
const Deployment = React.lazy(() =>import("./reactLecture/41_ReactDeployment"));
const NetlifyDeployment = React.lazy(() =>import("./reactLecture/42_NetlifyDeployment"));
const VercelDeployment = React.lazy(() =>import("./reactLecture/43_VercelDeployment"));


// Add ALL your React lecture components here
const reactLectureComponents = {

"react-introduction": Introduction,
"components": Components,
"props": Props,
"fragment": Fragment,
"higher-order-array-methods": HigherOrderArrayMethods,
"hooks": Hooks,
"usestate-hooks": UseStateHooks,
"usestate-hooks-project": UseStateHooksProject,
"event": Event,
"to-do-list-project": ToDoListProject,
"useeffect-hooks": UseEffectHooks,
"useeffect-hooks-project": UseEffectHooksProject,
"fetch-api": FetchApi,
"axios": Axios,
"json": JSON,
"conditional-rendering": ConditionalRendering,
"react-router-dom": ReactRouterDOM,
"usenavigate": UseNavigate,
"usenavigate-project": UseNavigateProject,
"useparams": UseParams,
"useparams-project": UseParamsProject,
"props-drilling": PropsDrilling,
"layout": Layout,
"layout-advance": LayoutAdvance,
"context-api": ContextApi,
"context-api-project": ContextApiProject,
"redux": Redux,
"useselector": UseSelector,
"usedispatch": UseDispatch,
"redux-mini-project": ReduxMiniProject,
"form-validation": FormValidation,
"form-validation-project": FormValidationProject,
"custom-hooks": CustomHooks,
"tailwind-css": TailwindCSS,
"mini-project": MiniProject,
"crud": CRUD,
"crud-project": CRUDProject,
"local-storage": LocalStorage,
"login-mock": LoginMock,
"folder-structure": FolderStructure,
"deployment": Deployment,
"netlify-deployment": NetlifyDeployment,
"vercel-deployment": VercelDeployment,
};

// Loading spinner
const LoadingSpinner = () => (
  <div className="flex justify-center items-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
  </div>
);

// Not Found Screen
const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-900 text-red-400">
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Topic Not Found</h1>
      <p className="text-lg">This React topic does not exist.</p>
      <p className="mt-2">Please select a valid topic from the list.</p>
    </div>
  </div>
);

export const ReactDocumentation = () => {
  const [currentLecture, setCurrentLecture] = useState(null);

  useEffect(() => {
    const updateLecture = () => {
      const hash = window.location.hash.substring(1).toLowerCase();
      const Component =
        reactLectureComponents[hash] || Introduction;

      setCurrentLecture(Component);

      document.title = hash
        ? `React - ${hash.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}`
        :  "React Documentation";

      window.scrollTo({ top:  0, behavior:  "smooth" });
    };

    updateLecture();
    window.addEventListener("hashchange", updateLecture);

    return () => window.removeEventListener("hashchange", updateLecture);
  }, []);

  if (!currentLecture) {
    return (
      <>
        <JsHeader />
        <main className="min-h-screen bg-gray-100">
          <LoadingSpinner />
        </main>
        <JsFooter />
      </>
    );
  }

  const Current = currentLecture;

  return (
    <>
      <JsHeader />
      <main className="min-h-screen bg-gray-50">
        <Suspense fallback={<LoadingSpinner />}>
          <div className="transition-all duration-300 ease-in-out">
            <Current />
          </div>
        </Suspense>
      </main>
      <JsFooter />
    </>
  );
};

export default ReactDocumentation;
