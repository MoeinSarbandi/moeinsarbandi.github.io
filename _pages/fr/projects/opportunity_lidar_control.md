---
layout: page
title: Mesure anticipée du vent par LiDAR et commande des éoliennes
permalink: /fr/projets/lidar/
translation_of: /projects/opportunity_lidar_control/
description: Reconstruire un signal d’anticipation du vent à partir de données LiDAR réelles et en évaluer la qualité ; en option, explorer une commande anticipative (feedforward).
project_id: Projet 04
status: Attribué
topics: [LiDAR, Estimation du vent, Commande anticipative, Traitement du signal]
---

{% assign source = site.projects | where: "url", page.translation_of | first %}

**Encadrement :** Moein Sarbandi  
**Formation :** master EU-CORE  
**Statut :** {{ page.status | downcase }}  
**Étudiants :** {{ source.students | join: " et " }}

<figure class="student-project-hero" style="margin: 1.2rem 0 1.6rem;">
  <img src="{{ source.image | relative_url }}" alt="Estimation anticipée du vent par LiDAR et commande d’une éolienne flottante" loading="lazy" style="display: block; width: 100%; height: auto; border-radius: 0.6rem;">
</figure>

## Objectif du projet

Ce projet étudie le traitement des mesures d’un LiDAR monté sur la nacelle afin d’estimer le vent incident avant qu’il n’atteigne le rotor de l’éolienne. Notre **objectif principal est de reconstruire ce signal d’anticipation du vent (_wind preview_) et d’en évaluer la qualité à partir de données de mesure réelles**. En option, nous pourrons étudier si le signal reconstruit améliore la commande de l’éolienne.

Le projet s’inspire des [Lidar-Assisted Control (LAC) Summer Games 2026 de l’IEA Wind Task 52](https://zenodo.org/records/21728616), en particulier de l’épreuve _6.2M Ultramarathon / Wind Preview Quality_. Nous utilisons les documents publiés comme référence pour nos recherches ; **la participation à la compétition n’est pas exigée**.

## Formulation principale

Le signal d’anticipation $$\hat v$$ fusionne, pour tous les faisceaux $$i$$ et toutes les portes de distance $$j$$, les mesures $$v_{ij}$$ le long de la ligne de visée, chacune étant décalée de son retard de transport $$\tau_{ij}$$. Sa qualité est mesurée par le carré du module de la cohérence (_magnitude-squared coherence_) avec la vitesse effective du vent au niveau du rotor $$v_0$$ ; la plus petite taille de tourbillon détectable (_smallest detectable eddy size_, SDES) est l’échelle de longueur à laquelle cette cohérence tombe à 0,5 :

$$
\begin{aligned}
\hat v(t) &= \sum_{i,j} w_{ij}\, v_{ij}(t - \tau_{ij}), \qquad w_{ij} \ge 0,\quad \sum_{i,j} w_{ij} = 1,\\
\gamma^2(k) &= \frac{\lvert S_{\hat v v_0}(k)\rvert^2}{S_{\hat v\hat v}(k)\,S_{v_0 v_0}(k)},
\qquad \mathrm{SDES} = \frac{2\pi}{k_{0{,}5} }, \quad \gamma^2(k_{0{,}5}) = 0{,}5
\end{aligned}
$$

## Phase 1 : reconstruction du signal d’anticipation et évaluation de sa qualité (cœur du projet)

1. Charger et explorer le jeu de données LiDAR réel : horodatages, vitesses du vent le long de la ligne de visée, identifiants des faisceaux et indicateurs de validité des mesures.
2. Reproduire l’algorithme de reconstruction de référence fourni, `LDP_v3`, puis comparer quelques méthodes de filtrage ou de reconstruction.
3. Évaluer la qualité de l’anticipation à l’aide de la **cohérence** et de la **plus petite taille de tourbillon détectable (SDES)**, ainsi que d’indicateurs utiles tels que la racine de l’erreur quadratique moyenne (RMSE), le biais, l’alignement temporel et la robustesse aux mesures invalides.
4. Expliquer les compromis entre la précision de la reconstruction, le filtrage et le temps d’anticipation utile ; documenter le travail par un code reproductible et un rapport commun.

**La phase 1 suffit à elle seule pour ce projet de master**, à condition que la mise en œuvre, l’évaluation et la discussion soient approfondies. **Nous nous attacherons d’abord à mener cette phase à bien.**

La phase 1 ne nécessite **ni OpenFAST, ni ROSCO, ni Fortran, ni modèle d’éolienne de 15 MW**. Le jeu de données de terrain publié et des outils Python ou MATLAB suffisent. La reconstruction du vent ne doit utiliser que des signaux LiDAR _présents ou passés_ ; le signal de vent de référence fourni sert **uniquement à l’évaluation**, et non à la construction de l’estimation en ligne.

## Phase 2 : commande assistée par LiDAR (extension facultative)

**Si la phase 1 est menée à bien et si le temps le permet**, nous pourrons tester le signal d’anticipation estimé comme entrée d’une commande anticipative (_feedforward_), en complément d’une commande par rétroaction classique. Le code d’exemple de 2026 comprend un simulateur d’éolienne simplifié (`SLOW`), qui permet une première comparaison entre la rétroaction seule et la commande avec anticipation, sans nécessiter OpenFAST.

Les critères de comparaison possibles sont les variations de la vitesse du rotor, les fluctuations de puissance, l’effort de commande (calage des pales) et les indicateurs de charges fournis par le modèle simplifié. Cette extension est **encouragée si elle est réalisable, mais pas exigée**. Les simulations aéroélastiques avancées dépassent le cadre initial du projet.

## Pour commencer : ressources officielles (en anglais)

**Utiliser la branche `SummerGames2026`**, et non la branche par défaut du dépôt.

1. [Summer Games 2026 : description et instructions officielles (Zenodo)](https://zenodo.org/records/21728616). Commencer par l’épreuve _6.2M Ultramarathon / Wind Preview Quality_.
2. [Branche GitHub officielle SummerGames2026](https://github.com/IEAWindTask52/LidarAssistedControl/tree/SummerGames2026) et [README / instructions de démarrage](https://github.com/IEAWindTask52/LidarAssistedControl/blob/SummerGames2026/README.md).
3. [Jeu de données LiDAR réel : `DataSummerGames2026.mat`](https://github.com/IEAWindTask52/LidarAssistedControl/blob/SummerGames2026/UltraMarathon/data/DataSummerGames2026.mat).
4. [Code Python de référence : `RunUltraMarathon.py`](https://github.com/IEAWindTask52/LidarAssistedControl/blob/SummerGames2026/UltraMarathon/python/RunUltraMarathon.py) et [algorithme de reconstruction LiDAR : `LDP_v3.py`](https://github.com/IEAWindTask52/LidarAssistedControl/blob/SummerGames2026/UltraMarathon/python/functions/LDP_v3.py).
5. [Configuration de l’environnement Python](https://github.com/IEAWindTask52/LidarAssistedControl/blob/SummerGames2026/UltraMarathon/python/setup/setup_python.py) et [dépendances](https://github.com/IEAWindTask52/LidarAssistedControl/blob/SummerGames2026/UltraMarathon/python/setup/requirements.txt). Une [version MATLAB](https://github.com/IEAWindTask52/LidarAssistedControl/blob/SummerGames2026/UltraMarathon/matlab/RunUltraMarathon.m) est également disponible.

**Premier jalon suggéré :** télécharger et examiner les données, reproduire l’algorithme de référence fourni et développer un petit script _limité à l’anticipation du vent_ pour la phase 1. À noter : le script d’exemple complet exécute aussi la simulation d’éolienne `SLOW` pour évaluer la commande ; cette simulation n’est pas nécessaire pour analyser la qualité de l’anticipation.

Pour toute question sur le logiciel d’origine, les organisateurs animent un [espace de discussion sur GitHub](https://github.com/IEAWindTask52/LidarAssistedControl/discussions).

## Bibliographie sélective

- D. Schlipf et al., _IEA Wind Task 52 LAC Summer Games 2026_, Zenodo, 2026. [Cas de référence (_benchmark_) et documentation](https://doi.org/10.5281/zenodo.21728616).
- F. Guo, D. Schlipf et P. W. Cheng, « Evaluation of LiDAR-Assisted Wind Turbine Control under Various Turbulence Characteristics », _Wind Energy Science_, 2023. [DOI](https://doi.org/10.5194/wes-8-149-2023).
- A. J. Russell et al., « LiDAR-Assisted Feedforward Individual Pitch Control of a 15 MW Floating Offshore Wind Turbine », _Wind Energy_, 2024. [DOI](https://doi.org/10.1002/we.2891). _Lecture complémentaire pour les extensions avancées ; le modèle de 15 MW n’est pas nécessaire pour la phase 1._

Pour une approche complémentaire, qui estime la vitesse effective du vent au niveau du rotor à partir des mesures de l’éolienne, voir l’[article sur les observateurs par modes glissants](https://wes.copernicus.org/articles/11/2405/2026/).
