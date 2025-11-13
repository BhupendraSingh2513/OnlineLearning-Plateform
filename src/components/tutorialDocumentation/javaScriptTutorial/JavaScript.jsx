import React, { useState, useEffect, Suspense } from 'react';
import JsHeader from './JsHeader';
import JsFooter from './JsFooter';

// Lazy load lecture components for better performance
const Introduction = React.lazy(() => import('./javaScriptLecture/1_Introduction'));
const Variables = React.lazy(() => import('./javaScriptLecture/2_Variables'));
const DataTypes = React.lazy(() => import('./javaScriptLecture/3_DataTypes'));
const TypeConversion = React.lazy(() => import('./javaScriptLecture/4_TypeConversion'));
const Operators = React.lazy(() => import('./javaScriptLecture/5_Operators'));
const Comparison = React.lazy(() => import('./javaScriptLecture/6_Comparison'));
const MemoryAllocation = React.lazy(() => import('./javaScriptLecture/7_MemoryAllocation'));
const Strings = React.lazy(() => import('./javaScriptLecture/8_Strings'));
const Number = React.lazy(() => import('./javaScriptLecture/9_Number'));
const MathLib = React.lazy(() => import('./javaScriptLecture/10_MathLib'));
const DateTime = React.lazy(() => import('./javaScriptLecture/11_DateTime'));
const Arrays = React.lazy(() => import('./javaScriptLecture/12_Arrays'));
const Object1 = React.lazy(() => import('./javaScriptLecture/13_Object1'));
const Object2 = React.lazy(() => import('./javaScriptLecture/14_Object2'));
const Functions = React.lazy(() => import('./javaScriptLecture/15_Functions'));
const RecursiveFunction = React.lazy(() => import('./javaScriptLecture/15.1_RecursiveFunction'));
const Scope = React.lazy(() => import('./javaScriptLecture/16_Scope'));
const IIFE = React.lazy(() => import('./javaScriptLecture/17_IIFE'));
const CodeExecutionContext = React.lazy(() => import('./javaScriptLecture/18_CodeExecutionContext'));
const ConditionalStatements = React.lazy(() => import('./javaScriptLecture/19_ConditionalStatements'));
const Loops = React.lazy(() => import('./javaScriptLecture/20_Loops'));
const HigherOrderFunctions = React.lazy(() => import('./javaScriptLecture/21_HigherOrderFunctions'));
const DOM_Basic = React.lazy(() => import('./javaScriptLecture/22_DOM_Basic'));
const DOM = React.lazy(() => import('./javaScriptLecture/23_DOM'));
const EventBasic = React.lazy(() => import('./javaScriptLecture/24_EventBasic'));
const InlineEvent = React.lazy(() => import('./javaScriptLecture/25_InlineEvent'));
const FunctionEvent = React.lazy(() => import('./javaScriptLecture/26_FunctionEvent'));
const AddEventListener = React.lazy(() => import('./javaScriptLecture/27_AddEventListener'));
const EventObject = React.lazy(() => import('./javaScriptLecture/28_EventObject'));
const SyncVsAsync = React.lazy(() => import('./javaScriptLecture/29_SyncVsAsync'));
const SetTimeoutAndInterval = React.lazy(() => import('./javaScriptLecture/30_SetTimeoutAndInterval'));
const CallbackHell = React.lazy(() => import('./javaScriptLecture/31_CallbackHell'));
const Promises = React.lazy(() => import('./javaScriptLecture/32_Promises'));
const AsyncAwait = React.lazy(() => import('./javaScriptLecture/33_AsyncAwait'));
const API = React.lazy(() => import('./javaScriptLecture/34_API'));
const ErrorHandling = React.lazy(() => import('./javaScriptLecture/35_ErrorHandling'));
const ES6Features = React.lazy(() => import('./javaScriptLecture/36_ES6-Features'));

// Loading component
const LoadingSpinner = () => (
  <div className="flex justify-center items-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
  </div>
);

// Not found component for invalid hashes
const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-900 text-cyan-400">
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Topic Not Found</h1>
      <p className="text-lg">The requested JavaScript topic could not be found.</p>
      <p className="mt-2">Please select a valid topic from the dropdown.</p>
    </div>
  </div>
);

// All Js lecture components here
const lectureComponents = {
  'introduction': Introduction,
  'variables': Variables,
  'data-types': DataTypes,
  'type-conversion': TypeConversion,
  'operators': Operators,
  'comparison': Comparison,
  'memory-allocation': MemoryAllocation,
  'string': Strings,
  'number': Number,
  'math-library': MathLib,
  'date-&-time': DateTime,
  'array': Arrays,
  'object-overview': Object1,
  'object': Object2,
  'functions': Functions,
  'recursion': RecursiveFunction,
  'scope': Scope,
  'iife': IIFE,
  'code-execution-context': CodeExecutionContext,
  'conditional-statements': ConditionalStatements,
  'loops': Loops,
  'higher-order-function': HigherOrderFunctions,
  'dom-basic': DOM_Basic,
  'dom-manipulation': DOM,
  'event-basic': EventBasic,
  'inline-events': InlineEvent,
  'function-events': FunctionEvent,
  'addeventlistener': AddEventListener,
  'event-object': EventObject,
  'synchronous-&-asynchronous': SyncVsAsync,
  'settimeout-&-setinterval': SetTimeoutAndInterval,
  'callback-hell': CallbackHell,
  'promises': Promises,
  'async/await': AsyncAwait,
  'api': API,
  'error-handling': ErrorHandling,
  'es6-features': ES6Features,
};

export const JavaScript = () => {
  const [currentLecture, setCurrentLecture] = useState(null);

  useEffect(() => {
    const updateLecture = () => {
      const hash = window.location.hash.substring(1).toLowerCase();
      const component = lectureComponents[hash] || Introduction;
      setCurrentLecture(component);

      // Update document title
      document.title = hash
        ? `JavaScript - ${hash.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}`
        : 'JavaScript Documentation';

      // Scroll to top on lecture change
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    updateLecture();
    window.addEventListener('hashchange', updateLecture);
    return () => window.removeEventListener('hashchange', updateLecture);
  }, []);

  if (!currentLecture) {
    return (
      <>
        <JsHeader />
        <main className="min-h-screen bg-gray-900">
          <LoadingSpinner />
        </main>
        <JsFooter />
      </>
    );
  }

  const CurrentComponent = currentLecture;

  return (
    <>
      <JsHeader />
      <main className="min-h-screen bg-[#f5f7fa]">
        <Suspense fallback={<LoadingSpinner />}>
          <div className="transition-all duration-300 ease-in-out">
            <CurrentComponent />
          </div>
        </Suspense>
      </main>
      <JsFooter />
    </>
  );
};
