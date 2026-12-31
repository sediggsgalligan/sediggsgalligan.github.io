---
layout: default
title: Projects
permalink: /projects
---

<h2 class="projects-heading">My Projects</h2>

<div class="projects-grid">
  <!-- The sticker edge: grow each silhouette by 7px, smooth it, and fill it with the page colour -->
  <svg class="card-edge-filter" width="0" height="0" aria-hidden="true">
    <filter id="card-edge" x="-40%" y="-40%" width="180%" height="180%" color-interpolation-filters="sRGB">
      <feComponentTransfer in="SourceAlpha" result="solid"><feFuncA type="linear" slope="8" intercept="-0.4"/></feComponentTransfer>
      <feMorphology in="solid" operator="dilate" radius="7 2.8" result="wide"/>
      <feMorphology in="solid" operator="dilate" radius="2.8 7" result="tall"/>
      <feMorphology in="solid" operator="dilate" radius="5 5" result="round"/>
      <feMerge result="spread"><feMergeNode in="wide"/><feMergeNode in="tall"/><feMergeNode in="round"/><feMergeNode in="solid"/></feMerge>
      <feGaussianBlur in="spread" stdDeviation="1" result="soft"/>
      <feComponentTransfer in="soft" result="smooth"><feFuncA type="linear" slope="3" intercept="-1"/></feComponentTransfer>
      <feFlood flood-color="#f5f0e8"/>
      <feComposite operator="in" in2="smooth"/>
    </filter>
  </svg>

  {% assign all_projects = site.projects | where_exp: "item", "item.path contains '_projects'" %}
  
  {% comment %} Split projects into two groups {% endcomment %}
  {% assign with_priority = all_projects | where_exp: "item", "item.priority" | sort: "priority" %}
  {% assign no_priority = all_projects | where_exp: "item", "item.priority == nil" | sort: "relative_path" %}
  
  {% comment %} Combine them: Priority first, then the rest {% endcomment %}
  {% assign sorted_projects = with_priority | concat: no_priority %}

  {% for project in sorted_projects %}
    {% unless project.hidden %}
      {% comment %} Card images and shapes come from _scripts/make_project_cards.py {% endcomment %}
      {% assign key = project.image | split: '/' | last | split: '.' | first %}
      {% assign active_key = project.image_active | split: '/' | last | split: '.' | first %}
      {% assign shape = site.data.project_cards[key] %}
      {% if shape %}
        {% assign image = '/assets/images/project_cards/' | append: key | append: '.webp' %}
        {% assign image_active = '/assets/images/project_cards/' | append: active_key | append: '.webp' %}
      {% else %}
        {% assign image = project.image %}
        {% assign image_active = project.image_active %}
      {% endif %}
      <a id="{{ project.url | split: '/' | last }}" class="project-card" href="{{ project.url | relative_url }}">
        <div class="project-card-tile">
          <div class="project-card-media"{% if shape %} style="--ar: {{ shape.ratio }}; --root: {{ shape.root }}"{% endif %}>
            {% if shape %}
              <img loading="lazy" class="img-default" src="/assets/images/project_cards/{{ key }}_edge.png" alt="" style="filter: url(#card-edge)">
              <img loading="lazy" class="img-active" src="/assets/images/project_cards/{{ active_key }}_edge.png" alt="" style="filter: url(#card-edge)">
            {% endif %}
            <img loading="lazy" class="img-default {{ project.css_class }}" src="{{ image }}" alt="{{ project.title }}">
            <img loading="lazy" class="img-active {{ project.css_class }}" src="{{ image_active }}" alt="">
          </div>
        </div>
        <h2 class="project-title"><span><span class="project-title-mark">{{ project.title }}</span></span></h2>
      </a>
    {% endunless %}
  {% endfor %}
</div>
