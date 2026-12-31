---
layout: page
permalink: /publications/
seo_title: Control and Wind Energy Papers | Moein Sarbandi
title: publications
description: Research papers, conference contributions, and manuscripts under review in automatic control and wind energy.
nav: true
nav_order: 2
---

My research covers robust and data-driven control, with applications to [floating offshore wind turbines]({{ '/projects/' | relative_url }}). See [academic activities]({{ '/activities/' | relative_url }}) for related talks and conference presentations.

{% include bib_search.liquid %}

<h2 class="pub-section-heading">Under Review</h2>
<div class="publications publications-compact" data-pub-prefix="P">
{% bibliography --template bib_compact --query @unpublished[website_status=under_review] --group_by none %}
</div>

<h2 class="pub-section-heading">Journal Papers</h2>
<div class="publications publications-compact" data-pub-prefix="J">
{% bibliography --template bib_compact --query @article --group_by none %}
</div>

<h2 class="pub-section-heading">Conference Papers</h2>
<div class="publications publications-compact" data-pub-prefix="C">
{% bibliography --template bib_compact --query @inproceedings[website_status=conference] --group_by none %}
</div>

<h2 class="pub-section-heading">Conference Talks without Proceedings</h2>
<div class="publications publications-compact" data-pub-prefix="T">
{% bibliography --template bib_compact --query @inproceedings[website_status=talk] --group_by none %}
</div>

<h2 class="pub-section-heading">Manuscripts in Preparation</h2>
<div class="publications publications-compact" data-pub-prefix="P">
{% bibliography --template bib_compact --query @unpublished[website_status=in_preparation] --group_by none %}
</div>

{% include publications_style.liquid %}
