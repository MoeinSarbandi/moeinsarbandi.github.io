---
layout: page
title: From Local Linearization to Koopman Models for Wind Turbines
description: Compare classical local linearization with DMDc and EDMD across operating conditions.
project_id: Project 03
assignment_project_id: Project 04
image: /assets/img/student-projects/koopman-modeling.webp
importance: 3
category: opportunity
status: Assigned
students:
  - Mritunjoy MOHANTA
  - Adrian Willian Frasson
topics: [Koopman operator, DMDc, EDMD, System identification]
---

**Supervisor:** Moein Sarbandi  
**Programme:** EU-CORE MSc  
**Status:** {{ page.status }}  
**Students:** {{ page.students | join: " and " }}

<figure class="student-project-hero" style="margin: 1.2rem 0 1.6rem;">
  <img src="{{ page.image | relative_url }}" alt="Local linearization versus Koopman wind turbine models" loading="lazy" style="display: block; width: 100%; height: auto; border-radius: 0.6rem;">
</figure>

## Project objective

This project compares classical local linearization with data-driven Koopman representations of nonlinear wind-turbine dynamics. The central question is whether Koopman-based models can retain useful linear structure over a wider operating range than a conventional model linearized at one operating point.

## Core formulation

Following Korda and Mezić (Automatica, 2018), the Koopman operator $$\mathcal{K}$$ of a nonlinear system $$x^+ = f(x)$$ acts linearly on observables $$\psi$$:

$$
(\mathcal{K}\psi)(x) = \psi(f(x)).
$$

For the controlled system, lifting the state with $$\psi$$ gives a linear predictor of the nonlinear dynamics:

$$
\underbrace{x^+ = f(x,u)}_{\text{nonlinear} }
\quad \xrightarrow{\ \ z_0 = \psi(x_0)\ \ } \quad
\underbrace{z^+ = A z + B u, \qquad \hat x = C z}_{\text{linear} }
$$

The matrices $$A$$ and $$B$$ are identified from data pairs $$y_i = f(x_i, u_i)$$ by extended dynamic mode decomposition (EDMD):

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

## Main steps

1. Select a simplified nonlinear wind-turbine model and derive its classical local linearization.
2. Generate data at several wind speeds and operating conditions.
3. Construct alternative linear predictors using Dynamic Mode Decomposition with control (DMDc) and Extended Dynamic Mode Decomposition (EDMD).
4. Compare prediction accuracy, model order, computational complexity, and validity away from the nominal operating point.
5. If time allows, validate the most promising method using OpenFAST data and use the resulting model for controller design.

More advanced Koopman approaches can be explored according to the student’s progress and interests.

## Selected references

- M. Korda and I. Mezić, “Linear Predictors for Nonlinear Dynamical Systems: Koopman Operator Meets Model Predictive Control,” _Automatica_, 2018.
- J. Liu et al., “Maximum Wind Energy Extraction of Floating Offshore Wind Turbine Using Model Predictive Control with Data-Driven Linear Predictors,” _Energy_, 2025.
