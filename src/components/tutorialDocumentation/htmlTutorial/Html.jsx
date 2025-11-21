import React, { useState, useEffect, Suspense } from 'react';
import HtmlHeader from './HtmlHeader';
import HtmlFooter from './HtmlFooter';

// Lazy load lecture components for better performance
const Introduction = React.lazy(() => import('./htmlLecture/1_HTMLIntroduction'));
const SetUp = React.lazy(() => import('./htmlLecture/2_SetupHelloWeb'));
const TextFormatting = React.lazy(() => import('./htmlLecture/3_TextFormatting'));
const ListsLink = React.lazy(() => import('./htmlLecture/4_ListsLinks'));
const ImageComment = React.lazy(() => import('./htmlLecture/5_ImagesAndComments'));
const BioPage = React.lazy(() => import('./htmlLecture/6_Project1BioPage'));
const BlockInline = React.lazy(() => import('./htmlLecture/7_BlockAndInline'));
const Semantic = React.lazy(() => import('./htmlLecture/8_SemanticTags'));
const MediaEmbedding = React.lazy(() => import('./htmlLecture/9_MediaEmbedding'));
const FiguresCaption = React.lazy(() => import('./htmlLecture/10_FiguresAndCaptions'));
const Accessibility = React.lazy(() => import('./htmlLecture/11_AccessibilityBasics'));
const BlogPage = React.lazy(() => import('./htmlLecture/12_SimpleBlogPage'));
const Form = React.lazy(() => import('./htmlLecture/13_FormsBasics'));
const FormAdvance = React.lazy(() => import('./htmlLecture/14_FormsAdvancedInputs'));
const FormAttributesValidation = React.lazy(() => import('./htmlLecture/15_FormsAttributesValidation'));
const Tables = React.lazy(() => import('./htmlLecture/16_Tables'));
const MatadataLinking = React.lazy(() => import('./htmlLecture/17_MetadataAndLinking'));
const ContactFeedbackForm = React.lazy(() => import('./htmlLecture/18_Project3Contact&FeedbackForm'));
const ResponsiveImages = React.lazy(() => import('./htmlLecture/19_ResponsiveImages'));
const AccessibilittyARIA = React.lazy(() => import('./htmlLecture/20_AccessibilityAndARIA'));
const DataAttributes = React.lazy(() => import('./htmlLecture/21_DataAttributes'));
const BestPractices = React.lazy(() => import('./htmlLecture/22_BestPractices'));
const Portfolio = React.lazy(() => import('./htmlLecture/23_Project4PersonalPortfolio'));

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
      <p className="text-lg">Please select a valid HTML topic from the sidebar.</p>
    </div>
  </div>
);

// All HTML lecture components here
const lectureComponents = {
  'introduction': Introduction,
  'setup': SetUp,
  'text-formatting': TextFormatting,
  'lists-link': ListsLink,
  'image-and-comment': ImageComment,
  'bio-page': BioPage,
  'block-inline': BlockInline,
  'semantic': Semantic,
  'media-embedding': MediaEmbedding,
  'figures-caption': FiguresCaption,
  'accessibility': Accessibility,
  'blog-page': BlogPage,
  'form': Form,
  'form-advance': FormAdvance,
  'form-attributes-validation': FormAttributesValidation,
  'tables': Tables,
  'matadata-linking': MatadataLinking,
  'contact-feedback-form': ContactFeedbackForm,
  'responsive-images': ResponsiveImages,
  'accessibilitty-aria': AccessibilittyARIA,
  'data-attributes': DataAttributes,
  'best-practices': BestPractices,
  'portfolio': Portfolio,
};

export const HTML = () => {
  const [currentLecture, setCurrentLecture] = useState(null);

  useEffect(() => {
    const updateLecture = () => {
      const hash = window.location.hash.substring(1).toLowerCase();
      const component = lectureComponents[hash] || Introduction;
      setCurrentLecture(component);

      // Update document title
      document.title = hash
        ? `HTML - ${hash.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}`
        : 'HTML Documentation';
        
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
        <HtmlHeader />
        <main className="min-h-screen bg-gray-900">
          <LoadingSpinner />
        </main>
        <HtmlFooter />
      </>
    );
  }

  const CurrentComponent = currentLecture;

  return (
    <>
      <HtmlHeader />
      <main className="min-h-screen bg-[#f5f7fa] dark:bg-gray-900">
        <Suspense fallback={<LoadingSpinner />}>
          <div className="transition-all duration-300 ease-in-out">
            <CurrentComponent />
          </div>
        </Suspense>
      </main>
      <HtmlFooter />
    </>
  );
};
