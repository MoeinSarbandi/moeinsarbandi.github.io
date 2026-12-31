---
layout: page
title: Amélioration de la commande adaptative par modes glissants intégraux à base de réseaux de neurones pour les éoliennes flottantes
permalink: /fr/projets/nn-ismc/
translation_of: /projects/opportunity_nn_ismc/
description: Améliorer une loi existante de commande robuste par apprentissage, à l’aide de données OpenFAST et d’un apprentissage hybride, hors ligne et en ligne.
project_id: Projet 02
status: Attribué
topics: [Commande par modes glissants, Réseaux de neurones, Commande adaptative, OpenFAST]
---

{% assign source = site.projects | where: "url", page.translation_of | first %}

**Encadrement :** Moein Sarbandi  
**Formation :** master EU-CORE  
**Statut :** {{ page.status | downcase }}  
**Étudiants :** {{ source.students | join: " et " }}

<figure class="student-project-hero" style="margin: 1.2rem 0 1.6rem;">
  <img src="{{ source.image | relative_url }}" alt="Commande d’une éolienne flottante en mer par réseaux de neurones" loading="lazy" style="display: block; width: 100%; height: auto; border-radius: 0.6rem;">
</figure>

## Objectif du projet

Ce projet s’appuie sur une commande adaptative par modes glissants intégraux dans laquelle des réseaux de neurones apprennent en ligne, sans entraînement préalable, la dynamique inconnue d’une éolienne flottante. L’objectif est de reproduire la loi de commande de référence, de l’évaluer de manière systématique et d’étudier des améliorations pratiques.

## Formulation principale

Pour $$\dot x = f(x) + B(x)\,u + h(t)$$, avec $$f$$, $$B$$ et $$h$$ inconnues, deux réseaux de neurones fournissent $$\hat f$$ et $$\hat B$$, et leurs poids $$\hat W$$ sont adaptés en ligne à partir de la variable de glissement intégrale $$\sigma$$ :

$$
\begin{aligned}
\sigma &= C(x - x^\ast) + z, \qquad \dot z = -C\big(\hat f(x) + \hat B(x)\,u_0\big),\\
u &= \underbrace{-\hat B^{+}\hat f - K(x - x^\ast)}_{u_0} - \rho(t)\,\frac{\sigma}{\lVert\sigma\rVert},\\
\dot{\hat W} &= \operatorname{Proj}\big(\Gamma\,\Lambda^\top(x)\,C^\top \sigma\big)
\end{aligned}
$$

## Étapes principales

1. Mettre en œuvre la loi de commande existante et la tester à différentes vitesses de vent et dans différentes conditions de fonctionnement.
2. Évaluer la qualité de la poursuite, la robustesse, l’effort de commande et les charges structurelles.
3. Introduire un démarrage à chaud (_warm start_), les poids des réseaux de neurones étant initialisés à partir de données OpenFAST déjà collectées.
4. Comparer l’apprentissage en ligne à partir d’une initialisation aléatoire, l’entraînement hors ligne, et l’entraînement hors ligne suivi d’une adaptation en ligne.
5. Explorer des extensions telles que l’ajout de neurones ou de couches, d’autres structures de réseau ou la commande par modes glissants d’ordre supérieur.

Des résultats solides pourront donner lieu à une publication scientifique.

## Bibliographie sélective

- Des documents sur la loi de commande existante (modes glissants intégraux adaptatifs à base de réseaux de neurones) sont disponibles sur demande auprès de l’encadrant.
- E. Vacchini et al., _IEEE Control Systems Letters_, 2023.
- N. Sacchi et al., _Journal of the Franklin Institute_, 2024.
