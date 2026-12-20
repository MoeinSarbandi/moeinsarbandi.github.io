---
layout: page
title: Data-Driven Control of a Wind Turbine Using a Linear Model
description: Compare modern data-driven controllers on a realistic wind-turbine benchmark.
project_id: Project 01
assignment_project_id: Project 01
image: /assets/img/student-projects/data-driven-control.webp
importance: 1
category: opportunity
status: Assigned
students:
  - Shabir Ahmad Niazi
  - Sahil Nesar
topics: [Data-driven control, DeePC, Robust control, OpenFAST]
---

**Supervisor:** Moein Sarbandi  
**Programme:** EU-CORE MSc  
**Status:** {{ page.status }}  
**Students:** {{ page.students | join: " and " }}

<figure class="student-project-hero" style="margin: 1.2rem 0 1.6rem;">
  <img src="{{ page.image | relative_url }}" alt="Data-driven controller design and floating offshore wind turbine" loading="lazy" style="display: block; width: 100%; height: auto; border-radius: 0.6rem;">
</figure>

## Project objective

This project develops and compares discrete-time data-driven controllers for the NREL 5 MW wind turbine. It starts from a simplified linear model at one operating point, then treats the model as unknown and designs controllers directly from simulated input-state or input-output data.

## Core formulation

Following De Persis and Tesi (IEEE Transactions on Automatic Control, 2020), a single experiment of length $$T$$ on the system $$x(k+1) = A x(k) + B u(k)$$ is stored in the data matrices

$$
\begin{aligned}
U_{0,1,T} &:= \begin{bmatrix} u_d(0) & u_d(1) & \cdots & u_d(T-1) \end{bmatrix},\\
X_{0,T} &:= \begin{bmatrix} x_d(0) & x_d(1) & \cdots & x_d(T-1) \end{bmatrix},\\
X_{1,T} &:= \begin{bmatrix} x_d(1) & x_d(2) & \cdots & x_d(T) \end{bmatrix},
\end{aligned}
$$

which satisfy

$$
X_{1,T} = \begin{bmatrix} B & A \end{bmatrix} \begin{bmatrix} U_{0,1,T}\\ X_{0,T} \end{bmatrix},
\qquad
\operatorname{rank} \begin{bmatrix} U_{0,1,T}\\ X_{0,T} \end{bmatrix} = n + m.
$$

The LQR gain is then obtained from data alone, without identifying $$A$$ and $$B$$, by solving the semidefinite program

$$
\begin{aligned}
\min_{Q,\,X}\ & \operatorname{trace}\big(Q_x X_{0,T} Q\big) + \operatorname{trace}(X)\\
\text{s.t.}\ &
\begin{bmatrix} X & R^{1/2} U_{0,1,T} Q\\ Q^\top U_{0,1,T}^\top R^{1/2} & X_{0,T} Q \end{bmatrix} \succeq 0,\quad
\begin{bmatrix} X_{0,T} Q - I_n & X_{1,T} Q\\ Q^\top X_{1,T}^\top & X_{0,T} Q \end{bmatrix} \succeq 0,\\
& K = U_{0,1,T}\, Q\, (X_{0,T} Q)^{-1}.
\end{aligned}
$$

## Main steps

1. Obtain a linear wind-turbine model from OpenFAST or a validated reference model.
2. Generate informative simulation data around a selected operating point.
3. Implement data-driven state-feedback control, Data-enabled Predictive Control (DeePC) using Hankel matrices, and robust H<sub>∞</sub> control.
4. Compare reference tracking, disturbance rejection, control effort, robustness to noisy data, and sensitivity to model uncertainty.
5. Test the controllers at different wind speeds and study gain scheduling, adaptive control, or online data-driven control for a wider operating range.
6. If time allows, validate the most promising controller on the high-fidelity OpenFAST model.

## Expected background

Basic state-space control, MATLAB/Simulink, and an interest in data-driven control. Prior OpenFAST experience is useful but not required.

## Selected references

- C. De Persis and P. Tesi, “Formulas for Data-Driven Control: Stabilization, Optimality, and Robustness,” _IEEE Transactions on Automatic Control_, 2020.
- J. Coulson, J. Lygeros, and F. Dörfler, “Data-Enabled Predictive Control,” _European Control Conference_, 2019.
- H. J. van Waarde et al., “From Noisy Data to Feedback Controllers,” _IEEE Transactions on Automatic Control_, 2022.
- J. Jonkman et al., _Definition of a 5-MW Reference Wind Turbine for Offshore System Development_, NREL, 2009.
