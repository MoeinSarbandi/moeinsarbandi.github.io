---
layout: page
title: Estimation de la vitesse effective du vent au niveau de chaque pale d’une éolienne
permalink: /fr/projets/bews/
translation_of: /projects/opportunity_bews/
description: Étendre l’estimation de la vitesse effective du vent, du rotor à chacune des pales.
project_id: Projet 05
status: Attribué
topics: [Estimation du vent, Observateurs, Commande individuelle du calage des pales, OpenFAST]
---

{% assign source = site.projects | where: "url", page.translation_of | first %}

**Encadrement :** Moein Sarbandi  
**Formation :** master EU-CORE  
**Statut :** {{ page.status | downcase }}  
**Étudiants :** {{ source.students | join: " et " }}

<figure class="student-project-hero" style="margin: 1.2rem 0 1.6rem;">
  <img src="{{ source.image | relative_url }}" alt="Schéma de l’estimation de la vitesse effective du vent au niveau des pales d’une éolienne flottante" loading="lazy" style="display: block; width: 100%; height: auto; border-radius: 0.6rem;">
</figure>

## Objectif du projet

Nos travaux précédents portaient sur l’estimation de la vitesse effective du vent au niveau du rotor (_rotor-effective wind speed_, REWS), c’est-à-dire une vitesse de vent équivalente sur l’ensemble du rotor. Ce projet va plus loin : il vise à estimer le vent perçu par chaque pale (_blade-effective wind speed_, BEWS), avec des applications potentielles à la réduction des charges et à la commande individuelle du calage des pales (_individual pitch control_, IPC).

## Formulation principale

La vitesse du vent $$U_i$$ vue par la pale $$i$$ est estimée à partir du moment de flexion hors plan $$M_i$$ en pied de pale, à l’aide d’un coefficient de moment $$C_m$$ (_cone coefficient_) et d’un observateur de type super-twisting :

$$
\begin{aligned}
\varepsilon_i &= M_i - \tfrac12 \rho A R\,\hat U_i^{2}\,
  C_m\Big(\tfrac{\omega R}{\hat U_i},\,\beta,\,\psi_i\Big),\\
\dot{\hat U}_i &= k_1 \lvert\varepsilon_i\rvert^{1/2}\operatorname{sign}(\varepsilon_i) + \nu_i,
\qquad \dot\nu_i = k_2 \operatorname{sign}(\varepsilon_i)
\end{aligned}
$$

## Étapes principales

1. Passer en revue les estimateurs de la vitesse effective du vent au niveau des pales fondés sur les charges en pied de pale, l’angle de calage, l’azimut du rotor et d’autres mesures de l’éolienne.
2. Mettre en œuvre et valider un estimateur sur un modèle de simulation d’éolienne.
3. Comparer les approches envisagées en présence de cisaillement du vent, de turbulence, de bruit de mesure et de sillage partiel.
4. Si le temps le permet, valider l’estimateur sous OpenFAST et étudier son intégration à la commande individuelle du calage des pales.

## Bibliographie sélective

- M. Sarbandi, M. Viozelange, M. A. Hamida et F. Plestan, « Wind Speed Estimation Using Second-Order Sliding-Mode Observers: Simulation and Experimental Validation on a Floating Offshore Wind Turbine », _Wind Energy Science_, 2026. [DOI](https://doi.org/10.5194/wes-11-2405-2026)
- Y. Liu, A. K. Pamososuryo, R. Ferrari, T. G. Hovgaard et J.-W. van Wingerden, « Blade Effective Wind Speed Estimation: A Subspace Predictive Repetitive Estimator Approach », _European Control Conference_, 2021.

L’[article sur l’estimation de la vitesse du vent](https://wes.copernicus.org/articles/11/2405/2026/) développe des observateurs de la vitesse effective du vent au niveau du rotor. Ce projet cherche à estimer le vent perçu par chacune des pales.
