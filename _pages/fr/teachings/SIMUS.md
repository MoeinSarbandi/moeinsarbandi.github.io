---
layout: course_fr
title: "SIMUS : introduction à MATLAB et Simulink"
permalink: /fr/enseignement/simus/
translation_of: /teachings/SIMUS/
description: Introduction pratique à MATLAB et Simulink pour la simulation et la commande de systèmes dynamiques, des modèles d’état linéaires à la commande non linéaire et à la synthèse d’observateurs.
instructor: Moein Sarbandi
term: Automne
location: Centrale Nantes
time: À préciser
schedule:
  - week: 1
    date: 17 sept. 2025
    topic: Introduction à MATLAB et Simulink
    description: Construction et exécution de modèles simples, options de solveur et d’échantillonnage, exploitation des résultats de simulation dans MATLAB. Illustration par un exemple de chaîne de simulation OpenFAST + Simulink + SIL.
    materials:
      - name: Diapositives du cours (en anglais)
        url: /assets/pdf/teaching/simus/lecture_intro_matlab_simulink.pdf

  - week: 2
    date: 19 sept. 2025
    topic: "Séance de TD : simulation d’un système linéaire"
    description: "TD en français : construction d’un simulateur Simulink pour un système linéaire du second ordre, comparaison d’algorithmes d’intégration, mise en œuvre d’une commande proportionnelle et d’une commande par retour d’état."
    materials:
      - name: Support de TD (en français)
        url: /assets/pdf/teaching/simus/td_session_fr.pdf

  - week: 3
    date: À préciser
    topic: "Projet : commande non linéaire et synthèse d’observateurs"
    description: "Projet complet : linéarisation par bouclage, synthèse de retours d’état et d’observateurs, commande dynamique non linéaire d’un robot mobile et comparaison de régulateurs PID, par placement de pôles et LQR."
    materials:
      - name: Sujet du projet (en anglais)
        url: /assets/pdf/teaching/simus/project_statement.pdf
      - name: Exercices d’entraînement (en anglais)
        url: /assets/pdf/teaching/simus/exercises.pdf
---

## Présentation

Ce cours de 16 heures, suivi par 15 étudiants, présente MATLAB et Simulink comme outils de simulation et de commande des systèmes dynamiques.

À l’issue du cours, les étudiants seront capables de :

- construire, configurer et exécuter des modèles Simulink de systèmes linéaires et non linéaires ;
- représenter des systèmes sous forme d’état et passer de la fonction de transfert à la représentation d’état, et inversement ;
- concevoir et régler des commandes classiques : commande proportionnelle, placement de pôles et LQR ;
- concevoir des observateurs de Luenberger et comprendre la dualité entre observateur et commande ;
- appliquer la linéarisation par bouclage à des systèmes non linéaires simples ;
- comparer des régulateurs PID, par retour d’état et LQR sur un même cas test.

## Prérequis

- Bases d’algèbre linéaire et équations différentielles ordinaires
- Notions de base en automatique
- Aucune expérience préalable de MATLAB/Simulink n’est requise

## Supports

Les diapositives du cours, le support de TD et le sujet du projet sont joints aux séances du programme ci-dessous.
