---
layout: page
title: Commande basée sur les données pour une éolienne, à partir d’un modèle linéaire
permalink: /fr/projets/commande-basee-donnees/
translation_of: /projects/opportunity_data_driven_control/
description: Comparer, sur un cas test réaliste d’éolienne, des lois de commande modernes basées sur les données.
project_id: Projet 01
status: Attribué
topics: [Commande basée sur les données, DeePC, Commande robuste, OpenFAST]
---

{% assign source = site.projects | where: "url", page.translation_of | first %}

**Encadrement :** Moein Sarbandi  
**Formation :** master EU-CORE  
**Statut :** {{ page.status | downcase }}  
**Étudiants :** {{ source.students | join: " et " }}

<figure class="student-project-hero" style="margin: 1.2rem 0 1.6rem;">
  <img src="{{ source.image | relative_url }}" alt="Synthèse d’une commande basée sur les données et éolienne flottante en mer" loading="lazy" style="display: block; width: 100%; height: auto; border-radius: 0.6rem;">
</figure>

## Objectif du projet

Ce projet consiste à développer et à comparer des lois de commande à temps discret basées sur les données pour l’éolienne NREL 5 MW. On part d’un modèle linéaire simplifié en un point de fonctionnement, puis on considère ce modèle comme inconnu et on synthétise les lois de commande directement à partir de données simulées entrée-état ou entrée-sortie.

## Formulation principale

En suivant l’approche de De Persis et Tesi (IEEE Transactions on Automatic Control, 2020), on range dans des matrices les données d’une seule expérience de longueur $$T$$ menée sur le système $$x(k+1) = A x(k) + B u(k)$$ :

$$
\begin{aligned}
U_{0,1,T} &:= \begin{bmatrix} u_d(0) & u_d(1) & \cdots & u_d(T-1) \end{bmatrix},\\
X_{0,T} &:= \begin{bmatrix} x_d(0) & x_d(1) & \cdots & x_d(T-1) \end{bmatrix},\\
X_{1,T} &:= \begin{bmatrix} x_d(1) & x_d(2) & \cdots & x_d(T) \end{bmatrix},
\end{aligned}
$$

qui vérifient

$$
X_{1,T} = \begin{bmatrix} B & A \end{bmatrix} \begin{bmatrix} U_{0,1,T}\\ X_{0,T} \end{bmatrix},
\qquad
\operatorname{rank} \begin{bmatrix} U_{0,1,T}\\ X_{0,T} \end{bmatrix} = n + m.
$$

Le gain LQR est alors obtenu à partir des seules données, sans identifier $$A$$ et $$B$$, en résolvant le programme semi-défini

$$
\begin{aligned}
\min_{Q,\,X}\ & \operatorname{trace}\big(Q_x X_{0,T} Q\big) + \operatorname{trace}(X)\\
\text{s.c.}\ &
\begin{bmatrix} X & R^{1/2} U_{0,1,T} Q\\ Q^\top U_{0,1,T}^\top R^{1/2} & X_{0,T} Q \end{bmatrix} \succeq 0,\quad
\begin{bmatrix} X_{0,T} Q - I_n & X_{1,T} Q\\ Q^\top X_{1,T}^\top & X_{0,T} Q \end{bmatrix} \succeq 0,\\
& K = U_{0,1,T}\, Q\, (X_{0,T} Q)^{-1}.
\end{aligned}
$$

## Étapes principales

1. Obtenir un modèle linéaire d’éolienne à partir d’OpenFAST ou d’un modèle de référence validé.
2. Générer des données de simulation informatives autour d’un point de fonctionnement choisi.
3. Mettre en œuvre une commande par retour d’état basée sur les données, la commande prédictive basée sur les données (_Data-enabled Predictive Control_, DeePC) à l’aide de matrices de Hankel, et une commande robuste H<sub>∞</sub>.
4. Comparer le suivi de consigne, le rejet de perturbations, l’effort de commande, la robustesse aux données bruitées et la sensibilité aux incertitudes de modèle.
5. Tester les lois de commande à différentes vitesses de vent et étudier le séquencement de gains, la commande adaptative ou la commande en ligne basée sur les données afin de couvrir une plage de fonctionnement plus large.
6. Si le temps le permet, valider la loi de commande la plus prometteuse sur le modèle OpenFAST haute fidélité.

## Prérequis

Bases de la commande dans l’espace d’état, MATLAB/Simulink et intérêt pour la commande basée sur les données. Une expérience préalable d’OpenFAST est utile, mais pas indispensable.

## Bibliographie sélective

- C. De Persis et P. Tesi, « Formulas for Data-Driven Control: Stabilization, Optimality, and Robustness », _IEEE Transactions on Automatic Control_, 2020.
- J. Coulson, J. Lygeros et F. Dörfler, « Data-Enabled Predictive Control », _European Control Conference_, 2019.
- H. J. van Waarde et al., « From Noisy Data to Feedback Controllers », _IEEE Transactions on Automatic Control_, 2022.
- J. Jonkman et al., _Definition of a 5-MW Reference Wind Turbine for Offshore System Development_, NREL, 2009.
