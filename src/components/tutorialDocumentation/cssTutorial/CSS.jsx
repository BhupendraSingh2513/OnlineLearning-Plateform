import React, { useState, useEffect, Suspense } from 'react';
import CssHeader from './cssHeader';
import CssFooter from './cssFooter';

// Lazy load CSS lecture components for better performance
const Introduction = React.lazy(() => import('./cssLecture/1_Introduction'));
const Selectors = React.lazy(() => import('./cssLecture/2_Selectors'));
const ColorsFont = React.lazy(() => import('./cssLecture/3_ColorsFontsText'));
const Boxmodal = React.lazy(() => import('./cssLecture/4_BoxModel'));
const DisplayUnit = React.lazy(() => import('./cssLecture/5_DisplayAndUnits'));
const SpecificityInheritance = React.lazy(() => import('./cssLecture/6_SpecificityAndInheritance'));
const Project1 = React.lazy(() => import('./cssLecture/7_PersonalInfoCardProject'));
const Positioning = React.lazy(() => import('./cssLecture/8_Positioning'));
const FlexboxBasics = React.lazy(() => import('./cssLecture/9_Flexbox'));
const FlexboxAdvanced = React.lazy(() => import('./cssLecture/10_FlexboxAdvanced'));
const GridBasics = React.lazy(() => import('./cssLecture/11_GridBasics'));
const GridAdvanced = React.lazy(() => import('./cssLecture/12_GridAdvanced'));
const Float_Clear = React.lazy(() => import('./cssLecture/13_FloatAndClear'));
const Project2 = React.lazy(() => import('./cssLecture/14_LandingPageProject'));
const ResponsiveDesign = React.lazy(() => import('./cssLecture/15_ResponsiveDesign'));
const MediaQueries = React.lazy(() => import('./cssLecture/16_MediaQueries'));
const Variables_Theming = React.lazy(() => import('./cssLecture/17_VariablesAndTheming'));
const PseudoClasses = React.lazy(() => import('./cssLecture/18_PseudoClassesElements'));
const FormsButtons= React.lazy(() => import('./cssLecture/19_FormsButtons'));
const Transitions = React.lazy(() => import('./cssLecture/20_Transitions'));
const Project3 = React.lazy(() => import('./cssLecture/21_PortfolioTutorialProject'));
const Transforms_Animations = React.lazy(() => import('./cssLecture/22_TransformsAnimations'));
const AdvancedFunction = React.lazy(() => import('./cssLecture/23_AdvancedFunctions'));
const Tailwind = React.lazy(() => import('./cssLecture/24_TailwindIntro'));
const BEM_Method = React.lazy(() => import('./cssLecture/25_BEMMethodology'));
const Debugging = React.lazy(() => import('./cssLecture/26_DebuggingAccessibility'));
const LandingPage = React.lazy(() => import('./cssLecture/27_LandingPageTutorial'));
const Project4 = React.lazy(() => import('./cssLecture/28_FinalProject'));

// Loading component
const LoadingSpinner = () => (
  <div className="flex justify-center items-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
  </div>
);

// Not found component
const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-900 text-cyan-400">
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Topic Not Found</h1>
      <p className="text-lg">The requested CSS topic could not be found.</p>
      <p className="mt-2">Please select a valid CSS topic from the dropdown.</p>
    </div>
  </div>
);

// CSS lecture components map
const lectureComponents = {
  // 'introduction': Introduction,
  // 'selectors': Selectors,
  // 'colorsFont': ColorsFont,
  // 'backgrounds': Backgrounds,
  // 'borders': Borders,
  // 'margin-padding': MarginPadding,
  // 'box-model': BoxModel,
  // 'flexbox': Flexbox,
  // 'grid': Grid,
  // 'position': Position,
  // 'display': Display,
  // 'units': Units,
  // 'specificity': Specificity,
  // 'transitions': Transitions,
  // 'animations': Animations,
  // 'media-queries': MediaQueries,
  // 'filters': Filters,
  // 'variables': Variables,
  // 'tailwind-basics': TailwindBasics,



'introduction': Introduction,
'selectors':Selectors,
'colorsFont':ColorsFont,
'boxmodal':Boxmodal,
'displayUnit':DisplayUnit,
'specificityAndInheritance':SpecificityInheritance,
'project1':Project1,
'positioning':Positioning,
'flexboxBasics':FlexboxBasics,
'flexboxAdvanced':FlexboxAdvanced,
'gridBasics':GridBasics,
'gridAdvanced':GridAdvanced,
'float_Clear':Float_Clear,
'project2':Project2,
'responsiveDesign':ResponsiveDesign,
'mediaQueries':MediaQueries,
'variables_Theming':Variables_Theming,
'pseudoClasses':PseudoClasses,
'formsButtons':FormsButtons,
'transitions':Transitions,
'project3':Project3,
'transformsAnimations':Transforms_Animations,
'advancedFunction':AdvancedFunction,
'tailwind':Tailwind,
'bEM_Method':BEM_Method,
'debugging':Debugging,
'landingPage':LandingPage,
'project4':Project4,
};

export const CSS = () => {
  const [currentLecture, setCurrentLecture] = useState(null);

  useEffect(() => {
    const updateLecture = () => {
      const hash = window.location.hash.substring(1).toLowerCase();
      const component = lectureComponents[hash] || Introduction;
      setCurrentLecture(component);

      document.title = hash
        ? `CSS - ${hash.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}`
        : 'CSS Documentation';

      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    updateLecture();
    window.addEventListener('hashchange', updateLecture);
    return () => window.removeEventListener('hashchange', updateLecture);
  }, []);

  if (!currentLecture) {
    return (
      <>
        <CssHeader />
        <main className="min-h-screen bg-gray-900">
          <LoadingSpinner />
        </main>
        <CssFooter />
      </>
    );
  }

  const CurrentComponent = currentLecture;

  return (
    <>
      <CssHeader />
      <main className="min-h-screen bg-[#f5f7fa]">
        <Suspense fallback={<LoadingSpinner />}>
          <div className="transition-all duration-300 ease-in-out">
            <CurrentComponent />
          </div>
        </Suspense>
      </main>
      <CssFooter />
    </>
  );
};
