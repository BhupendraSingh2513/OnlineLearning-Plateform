# TODO: Enhance Dark Theme for HTML Tutorial Components

## Overview
The dark theme is not working on HTML tutorial components due to missing Tailwind CSS dark mode classes. The ThemeContext correctly toggles the "dark" class, but components lack dark variants.

## Steps to Complete

### 1. Update HtmlHeader.jsx
- [ ] Add dark: variants for header background (dark:bg-gray-800)
- [ ] Add dark: variants for text colors (dark:text-white, dark:text-gray-200)
- [ ] Add dark: variants for borders and shadows
- [ ] Add dark: variants for dropdown and mobile menu backgrounds
- [ ] Add dark: variants for hover states

### 2. Update HtmlFooter.jsx
- [ ] Add dark: variants for footer background (dark:bg-gray-800)
- [ ] Add dark: variants for text colors (dark:text-gray-200)
- [ ] Add dark: variants for borders and dividers
- [ ] Add dark: variants for social icon hover states

### 3. Update Html.jsx (minor)
- [ ] Ensure main element has consistent dark mode (already has dark:bg-gray-900, verify no overrides)

### 4. Update All 23 htmlLecture/*.jsx Files
- [ ] Update outer div: bg-[#f5f7fa] dark:bg-gray-900, text-[#222] dark:text-gray-200
- [ ] Update inner div: bg-white dark:bg-gray-800
- [ ] Update heading colors: text-[#1a5276] dark:text-blue-400
- [ ] Update text colors: text-blue-600 dark:text-blue-300, etc.
- [ ] Update borders: border-gray-300 dark:border-gray-600
- [ ] Update tables: bg-[#1a5276] dark:bg-gray-700, border-gray-300 dark:border-gray-600
- [ ] Update code blocks: bg-gray-100 dark:bg-gray-700, text-[#d63384] dark:text-pink-400
- [ ] Update list items and other elements accordingly

### 5. Testing
- [ ] Test dark mode toggle in browser across all components
- [ ] Verify all text is readable in dark mode
- [ ] Check dropdowns, mobile menu, and interactive elements

## Files to Edit
- src/components/tutorialDocumentation/htmlTutorial/HtmlHeader.jsx
- src/components/tutorialDocumentation/htmlTutorial/HtmlFooter.jsx
- src/components/tutorialDocumentation/htmlTutorial/Html.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/1_HTMLIntroduction.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/2_SetupHelloWeb.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/3_TextFormatting.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/4_ListsLinks.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/5_ImagesAndComments.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/6_Project1BioPage.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/7_BlockAndInline.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/8_SemanticTags.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/9_MediaEmbedding.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/10_FiguresAndCaptions.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/11_AccessibilityBasics.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/12_SimpleBlogPage.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/13_FormsBasics.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/14_FormsAdvancedInputs.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/15_FormsAttributesValidation.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/16_Tables.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/17_MetadataAndLinking.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/18_Project3Contact&FeedbackForm.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/19_ResponsiveImages.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/20_AccessibilityAndARIA.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/21_DataAttributes.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/22_BestPractices.jsx
- src/components/tutorialDocumentation/htmlTutorial/htmlLecture/23_Project4PersonalPortfolio.jsx
