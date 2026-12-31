---
layout: page
title: Approximation du coefficient de puissance d’éoliennes flottantes à partir de données
permalink: /fr/projets/approximation-cp/
translation_of: /projects/supervised_cp_approximation/
description: Projet du master EU-CORE comparant des modèles de régression basés sur les données pour estimer le coefficient de puissance aérodynamique d’une éolienne flottante.
summary: Apprentissage de modèles du coefficient de puissance d’une éolienne à partir de données de simulation, par des techniques de régression.
topics: [Coefficient de puissance, Modélisation basée sur les données, Régression, OpenFAST]
---

{% assign source = site.projects | where: "url", page.translation_of | first %}

**Étudiants :** Akbar Zai Jalil, Alam Sameer et Adnan Nasir Isa<br>
**Encadrement :** Moein Sarbandi et Mohammad Mohammadi Shahir<br>
**Formation :** master européen EU-CORE, Centrale Nantes<br>
**Fin du projet :** 2025

<figure class="student-project-hero" style="margin: 1.2rem 0 1.6rem;">
  <img src="{{ source.image | relative_url }}" alt="Schéma de l’approximation du coefficient de puissance à partir de données" loading="lazy" style="display: block; width: 100%; height: auto; border-radius: 0.6rem;">
</figure>

## Objet du projet

Le coefficient de puissance aérodynamique, C<sub>p</sub>, est essentiel pour évaluer les performances d’une éolienne et pour le suivi du point de puissance maximale (MPPT). Ce projet a étudié une approche basée sur les données, alternative aux formules analytiques statiques et aux tables de correspondance, dans laquelle C<sub>p</sub> est appris directement à partir de données de simulation OpenFAST haute fidélité.

## Méthodes et résultats

Les étudiants ont entraîné et comparé trois approches de régression :

1. la **régression polynomiale**, pour une approximation globale lisse ;
2. la **régression par forêts aléatoires**, pour une prédiction non linéaire et tolérante au bruit ;
3. un **réseau de fonctions de base radiales (RBF)**, pour une interpolation locale précise.

Les trois méthodes ont montré un très bon accord avec les données de référence simulées. Le modèle RBF a obtenu la meilleure précision globale sur l’ensemble de test et a le mieux reproduit les variations rapides du coefficient de puissance.

<div class="row">
  <div class="col-sm-6 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/supervision/cp_approximation_models.jpg" title="Modèles d’approximation du coefficient de puissance" alt="Modèles candidats pour l’approximation du coefficient de puissance d’une éolienne" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm-6 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/supervision/cp_approximation_results.jpg" title="Résultats de l’approximation du coefficient de puissance" alt="Comparaison des résultats des modèles d’approximation du coefficient de puissance d’une éolienne" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">Familles de modèles comparées et exemples représentatifs de prédictions sur l’ensemble de test.</div>

**Travaux associés :** M. Sarbandi, M. M. Shahir, M. A. Hamida et F. Plestan, « Online Power Coefficient Estimation in Wind Turbines via Adaptive Sliding-Mode Observers », VSS 2026. [DOI](https://doi.org/10.1109/VSS69650.2026.11655822)

<a href="{{ '/assets/pdf/CpPDF.pdf' | relative_url }}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">Voir la présentation du projet (PDF, en anglais)</a>
