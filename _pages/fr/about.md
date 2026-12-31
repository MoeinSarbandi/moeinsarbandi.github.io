---
layout: about
title: accueil
permalink: /fr/
translation_of: /
seo_title: Moein Sarbandi | Automatique, Centrale Nantes
description: >
  Moein Sarbandi, doctorant MSCA en automatique à Centrale Nantes et au LS2N : commande basée sur les données, modes glissants, algorithmes de super-twisting et éoliennes flottantes.
nav_fr: true
nav_order: 1
subtitle: >
  Doctorant Marie Skłodowska-Curie en automatique ·
  <a href="https://www.ec-nantes.fr" target="_blank">Centrale Nantes</a> ·
  <a href="https://dense-dn.eu/" target="_blank">réseau doctoral DENSE</a> ·
  <a href="https://www.ls2n.fr" target="_blank">laboratoire LS2N</a>

profile:
  align: right
  image: prof_pic.jpg
  image_alt: Portrait de Moein Sarbandi
  image_circular: true
  more_info: >
    <p>Centrale Nantes</p>
    <p>Nantes, France</p>
    <p>Courriel : <a href="mailto:moein.sarbandi@ec-nantes.fr">moein.sarbandi@ec-nantes.fr</a></p>

selected_papers: true
social: true

announcements:
  enabled: true
  scrollable: true
  limit: 50
---

Je prépare une thèse de doctorat en automatique au [Laboratoire des sciences du numérique de Nantes (LS2N)](https://www.ls2n.fr/), au sein de l’équipe CODEx, à [Centrale Nantes](https://www.ec-nantes.fr). Ma thèse est encadrée par les professeurs [Franck Plestan](https://scholar.google.fr/citations?user=fJNH7aQAAAAJ&hl=fr) et [Mohamed Assaad Hamida](https://scholar.google.com/citations?user=Bx-jJ64AAAAJ&hl=fr) et financée par le [réseau doctoral DENSE](https://dense-dn.eu/) (Actions Marie Skłodowska-Curie, Horizon Europe).

Mes recherches portent sur la commande non linéaire robuste, la commande basée sur les données et la commande par apprentissage pour les systèmes dynamiques incertains, avec des applications à la commande des éoliennes flottantes en mer. J’étudie en particulier la commande par modes glissants basée sur les données, l’informativité des données pour la commande, les algorithmes de super-twisting, la commande adaptative par modes glissants intégraux et les observateurs non linéaires, notamment pour l’estimation de la vitesse du vent. J’utilise MATLAB/Simulink et OpenFAST pour la simulation et la validation _software-in-the-loop_ (SIL). Dans un [article paru dans _Wind Energy Science_](https://wes.copernicus.org/articles/11/2405/2026/), mes coauteurs et moi avons validé une approche par modes glissants pour l’estimation de la vitesse du vent, sous OpenFAST et lors d’un essai à échelle réduite.

### Thèmes de recherche

Mes travaux se situent à l’intersection de la commande non linéaire robuste, de la commande directe basée sur les données et de la commande par apprentissage pour les systèmes incertains, toujours avec des garanties formelles de stabilité. Je conçois des lois de commande directement à partir de données bruitées, sans identifier le système, ou à l’aide de réseaux de neurones entraînés en ligne, et je les valide sur des éoliennes flottantes sous OpenFAST, en _software-in-the-loop_ et lors d’essais à échelle réduite.

- **Commande non linéaire robuste :** modes glissants adaptatifs d’ordre supérieur, commandes par super-twisting et par modes glissants intégraux, lois à gain adaptatif pour des systèmes soumis à des incertitudes appariées et non appariées (_matched_ et _unmatched_)
- **Commande basée sur les données :** informativité des données et lemme fondamental de Willems, conditions nécessaires et suffisantes sur des données bruitées pour la commande par modes glissants, méthodes fondées sur l’opérateur de Koopman (DMDc, EDMD) et commande prédictive basée sur les données (DeePC)
- **Commande par apprentissage avec garanties :** apprentissage en ligne de réseaux de neurones intégré à la commande par modes glissants intégraux, avec des preuves de stabilité fondées sur la théorie de Lyapunov
- **Estimation non linéaire :** observateurs par modes glissants d’ordre 2 pour estimer l’état, les perturbations, la vitesse effective du vent au niveau de chaque pale (_blade-effective wind speed_) et les paramètres aérodynamiques
- **Commande basée sur l’optimisation :** commande prédictive, programmation quadratique fondée sur une fonction de Lyapunov contrôlée (CLF-QP) et formulations LMI et S-lemme pour l’analyse et la synthèse
- **Applications :** éoliennes flottantes en mer et systèmes énergétiques, y compris le fonctionnement en mode raccordé au réseau et les réseaux de distribution actifs

### Mobilité et collaborations internationales

Dans le cadre du réseau doctoral MSCA DENSE, j’ai effectué des séjours de recherche (_secondments_) :

- à la BTU Cottbus-Senftenberg, en Allemagne (accueil : [Pr Johannes Schiffer](https://scholar.google.com/citations?user=Zk26WrgAAAAJ&hl=fr)) : commande par super-twisting basée sur les données, article commun en préparation ;
- au Sustainable Power Systems Lab de la Cyprus University of Technology, à Chypre (accueil : [Pr Petros Aristidou](https://scholar.google.com/citations?user=JShsAdoAAAAJ&hl=fr)).

Je collabore également avec :

- la professeure [Antonella Ferrara](https://scholar.google.com/citations?user=r5JuMskAAAAJ&hl=fr) et son groupe, Université de Pavie (Italie) : commande des éoliennes flottantes par modes glissants intégraux à base de réseaux de neurones, manuscrit commun ;
- le Dr [Abolfazl Lavaei](https://scholar.google.com/citations?user=zBjcsNAAAAAJ&hl=fr) et son groupe, Université de Newcastle (Royaume-Uni) : commande par modes glissants basée sur les données, article commun en préparation.

### Évaluation scientifique

J’ai réalisé plus de 40 évaluations d’articles pour 14 revues et je suis également relecteur pour des conférences d’automatique (IFAC WC, ACC, ECC). Le détail figure sur la page [activités scientifiques]({{ '/fr/activites/' | relative_url }}).

Consultez mes [publications]({{ '/fr/publications/' | relative_url }}) et mon [profil ORCID](https://orcid.org/0000-0002-9936-5792). Les propositions de collaboration portant sur la commande non linéaire, les méthodes basées sur les données, l’énergie éolienne, la robotique et les systèmes autonomes sont les bienvenues.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://moeinsarbandi.github.io/fr/#profile",
  "url": "https://moeinsarbandi.github.io/fr/",
  "inLanguage": "fr",
  "name": "Moein Sarbandi, chercheur en automatique",
  "mainEntity": {
    "@type": "Person",
    "@id": "https://moeinsarbandi.github.io/#person",
    "name": "Moein Sarbandi",
    "url": "https://moeinsarbandi.github.io/",
    "image": "https://moeinsarbandi.github.io/assets/img/prof_pic.jpg",
    "jobTitle": "Doctorant Marie Skłodowska-Curie en automatique"
  }
}
</script>
