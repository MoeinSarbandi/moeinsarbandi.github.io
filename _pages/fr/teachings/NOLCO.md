---
layout: course_fr
title: "NOLCO 2025 : travaux pratiques de commande non linéaire des éoliennes"
permalink: /fr/enseignement/nolco-2025/
translation_of: /teachings/NOLCO/
description: "Travaux pratiques en deux parties sur la synthèse de lois de commande non linéaires pour les éoliennes à vitesse variable : commande aérodynamique (couple et calage des pales) et commande électrique de la génératrice synchrone à aimants permanents (PMSG), de la linéarisation par bouclage aux modes glissants et aux algorithmes de super-twisting."
instructor: Moein Sarbandi, Pr Franck Plestan
instructor_label: Enseignants
term: Automne
location: Centrale Nantes, master EU-CORE
time: À préciser
schedule:
  - week: 1
    date: À préciser
    topic: "Partie I : commande aérodynamique"
    description: Modèle non linéaire du sous-système aérodynamique, régulation de la puissance en région III, linéarisation entrée-sortie et robustesse face aux perturbations. Le TP aborde ensuite la commande par modes glissants d’ordre 1 avec un terme de commande équivalente, une variante à gain dynamique et un algorithme de super-twisting pour réduire la réticence (_chattering_).
    materials:
      - name: Sujet de TP (parties I et II, en anglais)
        url: /assets/pdf/teaching/nolco/lab_subject.pdf

  - week: 2
    date: À préciser
    topic: "Partie II : commande de la partie électrique (PMSG)"
    description: Présentation du modèle de la génératrice synchrone à aimants permanents et couplage avec le sous-système aérodynamique. Linéarisation entrée-sortie pour la commande électromécanique complète, robustesse aux incertitudes paramétriques et commande par super-twisting adaptatif avec réglage de la loi d’adaptation.
    materials:
      - name: Sujet de TP (parties I et II, en anglais)
        url: /assets/pdf/teaching/nolco/lab_subject.pdf
---

## Présentation

NOLCO est un module de travaux pratiques de 16 heures, suivi par 17 étudiants du master EU-CORE (_European Master on Control of Renewable Energy Systems_). Il porte sur la synthèse de lois de commande non linéaires pour des éoliennes à vitesse variable fonctionnant en région III (régulation à la puissance nominale). À l’issue de ces TP, les étudiants seront capables de :

- établir et linéariser le modèle aérodynamique non linéaire du rotor d’une éolienne ;
- concevoir une commande par linéarisation entrée-sortie pour réguler la vitesse du rotor ;
- analyser la robustesse en boucle fermée face aux perturbations de la vitesse du vent et aux incertitudes de modèle ;
- concevoir et régler des commandes par modes glissants d’ordre 1 et par super-twisting, y compris des variantes à gain dynamique ;
- modéliser une génératrice synchrone à aimants permanents (PMSG) dans le repère dq ;
- concevoir un schéma de commande électromécanique couplé, intégrant les commandes aérodynamique et électrique ;
- concevoir et analyser une commande par super-twisting adaptatif en présence d’incertitudes paramétriques.

## Prérequis

- Théorie de la commande non linéaire (linéarisation par bouclage, stabilité au sens de Lyapunov)
- Principes de base de la commande par modes glissants
- Connaissances de base de Simulink

## Supports

Télécharger le [sujet de TP en deux parties (PDF, en anglais)]({{ '/assets/pdf/teaching/nolco/lab_subject.pdf' | relative_url }}), consacré à la commande aérodynamique et à la commande électrique de la PMSG. Voir le [cours et les TP 2026]({{ '/fr/enseignement/nolco-2026/' | relative_url }}) pour la version étendue.
