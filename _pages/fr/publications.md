---
layout: page
title: publications
permalink: /fr/publications/
translation_of: /publications/
seo_title: Publications en automatique et énergie éolienne | Moein Sarbandi
description: Articles de revues, communications en conférence et manuscrits en cours d’évaluation, en automatique et en énergie éolienne.
nav_fr: true
nav_order: 2
---

Mes recherches portent sur la commande robuste et la commande basée sur les données, avec des applications aux [éoliennes flottantes en mer]({{ '/fr/projets/' | relative_url }}). Les exposés et présentations en conférence associés figurent sur la page [activités scientifiques]({{ '/fr/activites/' | relative_url }}).

{% if site.bib_search %}

  <script src="{{ '/assets/js/bibsearch.js' | relative_url | bust_file_cache }}" type="module"></script>
  <input type="text" id="bibsearch" spellcheck="false" autocomplete="off" class="search bibsearch-form-input" placeholder="Filtrer les publications" aria-label="Filtrer les publications">
{% endif %}

<h2 class="pub-section-heading">Articles en cours d’évaluation</h2>
<div class="publications publications-compact" data-pub-prefix="P">
{% bibliography --template bib_compact_fr --query @unpublished[website_status=under_review] --group_by none %}
</div>

<h2 class="pub-section-heading">Articles de revues internationales avec comité de lecture</h2>
<div class="publications publications-compact" data-pub-prefix="J">
{% bibliography --template bib_compact_fr --query @article --group_by none %}
</div>

<h2 class="pub-section-heading">Conférences internationales avec actes</h2>
<div class="publications publications-compact" data-pub-prefix="C">
{% bibliography --template bib_compact_fr --query @inproceedings[website_status=conference] --group_by none %}
</div>

<h2 class="pub-section-heading">Communications sans actes</h2>
<div class="publications publications-compact" data-pub-prefix="T">
{% bibliography --template bib_compact_fr --query @inproceedings[website_status=talk] --group_by none %}
</div>

<h2 class="pub-section-heading">Manuscrits en préparation</h2>
<div class="publications publications-compact" data-pub-prefix="P">
{% bibliography --template bib_compact_fr --query @unpublished[website_status=in_preparation] --group_by none %}
</div>

{% include publications_style.liquid %}
