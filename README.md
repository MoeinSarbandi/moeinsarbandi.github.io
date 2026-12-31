# Moein Sarbandi — Academic Website

This repository contains the source code and content for my academic website:

**https://moeinsarbandi.github.io/**

The site presents my research, publications, student projects, teaching activities, academic service, conference and research gallery, and curriculum vitae.

My research focuses on robust and nonlinear control, sliding-mode control, data-driven control and informativity, observer design, learning-based control, and applications to floating offshore wind turbines.

## Main sections

- About
- Publications
- Projects
- Teaching
- Academic activities
- Gallery
- CV

The website is built with Jekyll and the **al-folio** academic website framework. Theme/runtime files are retained where they are needed for building, deploying, testing, or maintaining the site; example/demo content from the original template is not part of the website content.

## French version

The French site is at https://moeinsarbandi.github.io/fr/. When the English content changes, update the French text too:

- Pages: `_pages/fr/` (`translation_of` is the URL of the English page)
- News: the `fr:` text in each `_news/*.md` file
- CV: `_data/cv_fr.yml`
- Gallery: `fr:` and `alt_fr:` in `_data/gallery.yml`
- Research passport: `_data/passport_fr.yml` (each English text of `assets/js/passport.js` with its French version)
- Menu, buttons and month names: `_data/i18n.yml`

News, projects, courses and gallery events that have no French text yet appear in English on the French pages. Publications need nothing: both lists come from `_bibliography/papers.bib`.

## Contact

Moein Sarbandi  
LS2N / École Centrale Nantes  
Nantes, France  
moein.sarbandi@ec-nantes.fr
