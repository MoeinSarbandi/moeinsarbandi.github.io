---
layout: about
title: about
permalink: /
seo_title: Moein Sarbandi | Automatic Control, Centrale Nantes
subtitle: >
  Marie Skłodowska-Curie PhD Fellow in Automatic Control ·
  <a href="https://www.ec-nantes.fr" target="_blank">Centrale Nantes</a> ·
  <a href="https://dense-dn.eu/" target="_blank">DENSE Doctoral Network</a> ·
  <a href="https://www.ls2n.fr" target="_blank">LS2N Research Laboratory</a>

profile:
  align: right
  image: prof_pic.jpg
  image_alt: Portrait of Moein Sarbandi
  image_circular: true
  more_info: >
    <p>École Centrale Nantes</p>
    <p>Nantes, France</p>
    <p>Email: <a href="mailto:moein.sarbandi@ec-nantes.fr">moein.sarbandi@ec-nantes.fr</a></p>

selected_papers: true
social: true

announcements:
  enabled: true
  scrollable: true
  limit: 50

latest_posts:
  enabled: false
  scrollable: true
  limit: 3
---

I am an MSCA doctoral researcher in Automatic Control at the [Laboratory of Digital Sciences of Nantes (LS2N)](https://www.ls2n.fr/) (CODEx group), [École Centrale Nantes](https://www.ec-nantes.fr), funded by the [DENSE Doctoral Network](https://dense-dn.eu/) under Horizon Europe. My PhD research is supervised by [Prof. Franck Plestan](https://scholar.google.fr/citations?user=fJNH7aQAAAAJ&hl=en) and [Prof. Mohamed Assaad Hamida](https://scholar.google.com/citations?user=Bx-jJ64AAAAJ&hl=en).

My research focuses on robust nonlinear control, data-driven control, and learning-enhanced control of uncertain dynamical systems, with applications to floating offshore wind turbine (FOWT) control. In particular, I study data-driven sliding-mode control, data informativity for control, super-twisting algorithms, adaptive integral sliding-mode control, and nonlinear observers, including wind-speed estimation. I use MATLAB/Simulink and OpenFAST for simulation and software-in-the-loop validation. In [Wind Energy Science](https://wes.copernicus.org/articles/11/2405/2026/), my co-authors and I validated a sliding-mode approach to wind-speed estimation in OpenFAST and in a scaled experiment.

### Research interests

My work sits at the intersection of robust nonlinear control, direct data-driven control, and learning-based control for uncertain systems, always with formal stability guarantees. I design controllers directly from noisy data, without identifying the plant, or with neural networks trained online, and validate them on floating offshore wind turbines in OpenFAST, in software-in-the-loop, and in scaled experiments.

- **Robust nonlinear control:** adaptive higher-order sliding modes, super-twisting and integral sliding-mode control, and adaptive-gain laws for systems with matched and unmatched uncertainties
- **Data-driven control:** data informativity and Willems' Fundamental Lemma, necessary and sufficient conditions on noisy data for sliding-mode control, Koopman-operator methods (DMDc, EDMD), and data-enabled predictive control (DeePC)
- **Learning-based control with guarantees:** online neural-network learning integrated with integral sliding-mode designs, keeping Lyapunov-based stability certificates
- **Nonlinear estimation:** second-order sliding-mode observers for state, disturbance, blade-effective wind-speed, and aerodynamic-parameter estimation
- **Optimization-based control:** model predictive control, control Lyapunov function-based quadratic programming (CLF-QP), and LMI/S-lemma formulations for analysis and synthesis
- **Applications:** floating offshore wind turbines and energy systems, including grid-connected operation and active distribution networks

### Research mobility and international collaboration

As a doctoral candidate in the MSCA DENSE network, I have carried out research secondments at:

- BTU Cottbus-Senftenberg, Germany (host: [Prof. Johannes Schiffer](https://scholar.google.com/citations?user=Zk26WrgAAAAJ&hl=en)): data-driven super-twisting control; joint paper in preparation.
- Sustainable Power Systems Lab, Cyprus University of Technology, Cyprus (host: [Prof. Petros Aristidou](https://scholar.google.com/citations?user=JShsAdoAAAAJ&hl=en)).

I also collaborate with:

- [Prof. Antonella Ferrara](https://scholar.google.com/citations?user=r5JuMskAAAAJ&hl=en)'s group, University of Pavia, Italy: neural-network-based integral sliding mode control of floating wind turbines; joint manuscript.
- [Dr. Abolfazl Lavaei](https://scholar.google.com/citations?user=zBjcsNAAAAAJ&hl=en)'s group, Newcastle University, UK: data-driven sliding mode control; joint paper in preparation.

### Academic service

I have completed 40+ peer reviews across 14 journals and review for control conferences (IFAC WC, ACC, ECC), as detailed under [academic activities]({{ '/activities/' | relative_url }}).

See my [publications]({{ '/publications/' | relative_url }}) and [ORCID record](https://orcid.org/0000-0002-9936-5792). I welcome research collaborations in nonlinear control, data-driven methods, wind energy, robotics, and autonomous systems.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://moeinsarbandi.github.io/#profile",
  "url": "https://moeinsarbandi.github.io/",
  "name": "Moein Sarbandi, Automatic Control Researcher",
  "mainEntity": {
    "@type": "Person",
    "@id": "https://moeinsarbandi.github.io/#person",
    "name": "Moein Sarbandi",
    "url": "https://moeinsarbandi.github.io/",
    "image": "https://moeinsarbandi.github.io/assets/img/prof_pic.jpg",
    "jobTitle": "Marie Skłodowska-Curie PhD Fellow in Automatic Control",
    "description": "Researcher in data-driven control, robust nonlinear control, sliding-mode control, super-twisting algorithms and floating offshore wind turbine control.",
    "affiliation": [
      {
        "@type": "Organization",
        "name": "École Centrale Nantes",
        "url": "https://www.ec-nantes.fr/"
      },
      {
        "@type": "Organization",
        "name": "Laboratory of Digital Sciences of Nantes (LS2N)",
        "url": "https://www.ls2n.fr/"
      },
      {
        "@type": "Organization",
        "name": "DENSE Doctoral Network",
        "url": "https://dense-dn.eu/"
      }
    ],
    "alumniOf": {
      "@type": "CollegeOrUniversity",
      "name": "K. N. Toosi University of Technology"
    },
    "sameAs": [
      "https://orcid.org/0000-0002-9936-5792",
      "https://scholar.google.com/citations?user=gKYz7bcAAAAJ",
      "https://www.linkedin.com/in/moein-sarbandi-2a3310252/",
      "https://github.com/MoeinSarbandi",
      "https://www.ls2n.fr/membres/sarbandi-m/",
      {{ site.data.socials.dblp_url | jsonify }}
    ],
    "knowsAbout": [
      "Automatic control",
      "Robust nonlinear control",
      "Data-driven control",
      "Data-driven sliding-mode control",
      "Data informativity for control",
      "Willems' Fundamental Lemma",
      "Super-twisting control",
      "Adaptive integral sliding-mode control",
      "Nonlinear observers",
      "Koopman operator methods",
      "Data-enabled predictive control (DeePC)",
      "Floating offshore wind turbine control",
      "Wind speed estimation",
      "OpenFAST"
    ]
  }
}
</script>
