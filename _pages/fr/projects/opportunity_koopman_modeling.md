---
layout: page
title: De la linéarisation locale aux modèles de Koopman pour les éoliennes
permalink: /fr/projets/koopman/
translation_of: /projects/opportunity_koopman_modeling/
description: Comparer la linéarisation locale classique à la DMDc et à l’EDMD dans différentes conditions de fonctionnement.
project_id: Projet 03
status: Attribué
topics: [Opérateur de Koopman, DMDc, EDMD, Identification des systèmes]
---

{% assign source = site.projects | where: "url", page.translation_of | first %}

**Encadrement :** Moein Sarbandi  
**Formation :** master EU-CORE  
**Statut :** {{ page.status | downcase }}  
**Étudiants :** {{ source.students | join: " et " }}

<figure class="student-project-hero" style="margin: 1.2rem 0 1.6rem;">
  <img src="{{ source.image | relative_url }}" alt="Comparaison entre linéarisation locale et modèles de Koopman pour une éolienne" loading="lazy" style="display: block; width: 100%; height: auto; border-radius: 0.6rem;">
</figure>

## Objectif du projet

Ce projet compare la linéarisation locale classique à des représentations de Koopman, construites à partir de données, de la dynamique non linéaire d’une éolienne. La question centrale est de savoir si des modèles fondés sur l’opérateur de Koopman peuvent conserver une structure linéaire exploitable sur une plage de fonctionnement plus large qu’un modèle classique linéarisé autour d’un seul point de fonctionnement.

## Formulation principale

Dans la formulation de Korda et Mezić (Automatica, 2018), l’opérateur de Koopman $$\mathcal{K}$$ d’un système non linéaire $$x^+ = f(x)$$ agit linéairement sur les observables $$\psi$$ :

$$
(\mathcal{K}\psi)(x) = \psi(f(x)).
$$

Pour le système commandé, l’extension de l’état (_lifting_) au moyen de $$\psi$$ fournit un prédicteur linéaire de la dynamique non linéaire :

$$
\underbrace{x^+ = f(x,u)}_{\text{non linéaire} }
\quad \xrightarrow{\ \ z_0 = \psi(x_0)\ \ } \quad
\underbrace{z^+ = A z + B u, \qquad \hat x = C z}_{\text{linéaire} }
$$

Les matrices $$A$$ et $$B$$ sont identifiées à partir de paires de données $$y_i = f(x_i, u_i)$$ par décomposition en modes dynamiques étendue (EDMD) :

$$
\min_{A,B}\ \lVert Y_{\mathrm{lift} } - A X_{\mathrm{lift} } - B U \rVert_F,
\qquad
[A,\ B] = Y_{\mathrm{lift} } \begin{bmatrix} X_{\mathrm{lift} }\\ U \end{bmatrix}^{\dagger},
$$

$$
X_{\mathrm{lift} } = \begin{bmatrix} \psi(x_1) & \cdots & \psi(x_K) \end{bmatrix},
\qquad
Y_{\mathrm{lift} } = \begin{bmatrix} \psi(y_1) & \cdots & \psi(y_K) \end{bmatrix}.
$$

## Étapes principales

1. Choisir un modèle non linéaire simplifié d’éolienne et en établir la linéarisation locale classique.
2. Générer des données pour plusieurs vitesses de vent et conditions de fonctionnement.
3. Construire d’autres prédicteurs linéaires à l’aide de la décomposition en modes dynamiques avec commande (_Dynamic Mode Decomposition with control_, DMDc) et de la décomposition en modes dynamiques étendue (_Extended Dynamic Mode Decomposition_, EDMD).
4. Comparer la précision de prédiction, l’ordre du modèle, la complexité de calcul et la validité loin du point de fonctionnement nominal.
5. Si le temps le permet, valider la méthode la plus prometteuse sur des données OpenFAST et utiliser le modèle obtenu pour la synthèse d’une loi de commande.

Des approches de Koopman plus avancées pourront être explorées selon les progrès et les centres d’intérêt des étudiants.

## Bibliographie sélective

- M. Korda et I. Mezić, « Linear Predictors for Nonlinear Dynamical Systems: Koopman Operator Meets Model Predictive Control », _Automatica_, 2018.
- J. Liu et al., « Maximum Wind Energy Extraction of Floating Offshore Wind Turbine Using Model Predictive Control with Data-Driven Linear Predictors », _Energy_, 2025.
