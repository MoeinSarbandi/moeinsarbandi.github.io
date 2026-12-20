---
layout: page
title: Blade-Effective Wind-Speed Estimation for Wind Turbines
description: Extend rotor-effective wind-speed estimation to the wind experienced by individual blades.
project_id: Project 05
assignment_project_id: Project 06
image: /assets/img/student-projects/blade-wind-estimation.webp
importance: 5
category: opportunity
status: Assigned
students:
  - Mohd Abddullah Khan
  - Mohammed Al-Hadi
topics: [Wind estimation, Observers, Individual pitch control, OpenFAST]
---

**Supervisor:** Moein Sarbandi  
**Programme:** EU-CORE MSc  
**Status:** {{ page.status }}  
**Students:** {{ page.students | join: " and " }}

<figure class="student-project-hero" style="margin: 1.2rem 0 1.6rem;">
  <img src="{{ page.image | relative_url }}" alt="Blade-effective wind speed estimation diagram for a floating turbine" loading="lazy" style="display: block; width: 100%; height: auto; border-radius: 0.6rem;">
</figure>

## Project objective

Our previous work estimated rotor-effective wind speed, an equivalent wind speed over the full rotor. This project goes one step further by estimating the wind experienced by each individual blade, with potential applications in load reduction and individual pitch control.

## Core formulation

The wind speed $$U_i$$ seen by blade $$i$$ is estimated from its out-of-plane root moment $$M_i$$, using a cone coefficient $$C_m$$ and a super-twisting observer:

$$
\begin{aligned}
\varepsilon_i &= M_i - \tfrac12 \rho A R\,\hat U_i^{2}\,
  C_m\Big(\tfrac{\omega R}{\hat U_i},\,\beta,\,\psi_i\Big),\\
\dot{\hat U}_i &= k_1 \lvert\varepsilon_i\rvert^{1/2}\operatorname{sign}(\varepsilon_i) + \nu_i,
\qquad \dot\nu_i = k_2 \operatorname{sign}(\varepsilon_i)
\end{aligned}
$$

## Main steps

1. Review blade-effective wind-speed estimators based on blade-root loads, pitch angle, rotor azimuth, and other turbine measurements.
2. Implement and validate an estimator on a wind-turbine simulation model.
3. Compare candidate approaches under wind shear, turbulence, measurement noise, and partial-wake conditions.
4. If time allows, validate the estimator in OpenFAST and investigate its integration with individual pitch control.

## Selected references

- M. Sarbandi, M. Viozelange, M. A. Hamida, and F. Plestan, “Wind Speed Estimation Using Second-Order Sliding-Mode Observers: Simulation and Experimental Validation on a Floating Offshore Wind Turbine,” _Wind Energy Science_, 2026. [DOI](https://doi.org/10.5194/wes-11-2405-2026)
- Y. Liu, A. K. Pamososuryo, R. Ferrari, T. G. Hovgaard, and J.-W. van Wingerden, “Blade Effective Wind Speed Estimation: A Subspace Predictive Repetitive Estimator Approach,” _European Control Conference_, 2021.

The [wind-speed estimation paper](https://wes.copernicus.org/articles/11/2405/2026/) develops observers for rotor-effective wind speed. This project asks how to estimate the wind experienced by each individual blade.
