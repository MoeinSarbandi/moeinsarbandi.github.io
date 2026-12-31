---
layout: page
title: Lois à gain adaptatif pour l’estimation de la vitesse effective du vent au niveau du rotor
permalink: /fr/projets/estimation-rews/
translation_of: /projects/supervised_rews_gain_laws/
description: Projet du master EU-CORE comparant des observateurs par modes glissants à gain adaptatif pour estimer la vitesse effective du vent au niveau du rotor d’une éolienne flottante.
summary: Comparaison d’observateurs par modes glissants à gain adaptatif pour l’estimation de la vitesse effective du vent au niveau du rotor.
topics: [Gain adaptatif, Observateurs par modes glissants, Estimation du vent, OpenFAST]
---

{% assign source = site.projects | where: "url", page.translation_of | first %}

**Étudiants :** Adham Ahmed et Reza Azizollahi<br>
**Encadrement :** Moein Sarbandi<br>
**Formation :** master européen EU-CORE, Centrale Nantes<br>
**Fin du projet :** 2025

<figure class="student-project-hero" style="margin: 1.2rem 0 1.6rem;">
  <img src="{{ source.image | relative_url }}" alt="Schéma de l’estimation à gain adaptatif de la vitesse effective du vent au niveau du rotor" loading="lazy" style="display: block; width: 100%; height: auto; border-radius: 0.6rem;">
</figure>

## Objet du projet

La vitesse effective du vent au niveau du rotor (_rotor-effective wind speed_, REWS) ne peut pas être mesurée directement sur une éolienne flottante en mer. C’est pourtant une entrée importante, aussi bien pour la commande du couple, en dessous de la vitesse nominale du vent, que pour la commande du calage des pales, au-dessus de celle-ci. Ce projet a comparé des stratégies à gain adaptatif pour un observateur par modes glissants d’ordre 2 qui estime la REWS à partir des mesures de la vitesse du rotor.

Les étudiants ont mis en œuvre trois lois adaptatives issues de la littérature et une version de référence à gain constant, dans des conditions de simulation OpenFAST identiques. La comparaison a porté sur la précision de l’estimation, la robustesse, l’évolution des gains et la sensibilité au vent turbulent et aux mouvements de la plateforme.

## Méthodes et résultats

- Modèle d’éolienne flottante NREL 5 MW sous OpenFAST
- Observation adaptative par modes glissants d’ordre 2
- Scénarios de vent et de houle identiques pour toutes les stratégies de gain
- Comparaison quantitative au moyen de la racine de l’erreur quadratique moyenne (RMSE), de la variance de l’erreur et de mesures d’erreur normalisées

<div class="row">
  <div class="col-sm-6 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/supervision/rews_estimator_model.jpg" title="Projet d’estimateur de la REWS" alt="Modèle utilisé pour comparer les estimateurs de la vitesse effective du vent au niveau du rotor" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm-6 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/supervision/rews_estimator_results.jpg" title="Résultats de l’estimation de la REWS" alt="Comparaison des résultats d’estimation de la vitesse effective du vent au niveau du rotor" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">Formulation du projet et comparaison des stratégies de gain de l’estimateur.</div>

**Publication associée :** [Wind speed estimation using second-order sliding-mode observers](https://wes.copernicus.org/articles/11/2405/2026/), parue dans _Wind Energy Science_ (2026).

<a href="{{ '/assets/pdf/WindPDF.pdf' | relative_url }}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">Voir la présentation du projet (PDF, en anglais)</a>
