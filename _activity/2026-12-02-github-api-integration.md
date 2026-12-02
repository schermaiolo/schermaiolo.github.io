---
layout: activity
title: "GitHub API integration for project statistics"
date: 2026-12-02
activity_type: COMMIT
summary: "Integrated the GitHub REST API into schermaiolo.dev to display automatically updated repository stars and other available project statistics."
external_url: https://github.com/schermaiolo/schermaiolo.github.io
---

Integrated the GitHub REST API into this website to display repository statistics directly alongside my open-source projects.

The homepage, project archive and individual project pages now show GitHub star counts, with forks, the latest release version and its asset download counts displayed when available and relevant.

The integration uses unauthenticated public API requests, with a one-hour browser cache and a fallback to recently cached data if requests fail. No access tokens or additional dependencies are required.
