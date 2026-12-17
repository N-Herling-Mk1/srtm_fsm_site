# srtm_fsm_site

[![Open the front end](assets/open-front-end.svg)](https://n-herling-mk1.github.io/srtm_fsm_site/)

**Front end:** <https://n-herling-mk1.github.io/srtm_fsm_site/>

Public front end for the SRTM finite-state-machine prototype: a JCOP FSM on WinCC OA for the SRTM boards on the
LAr signal processors, University of Arizona ATLAS group.

Open `index.html` (or the GitHub Pages site). It shows the planned software as a flowchart, each component's file,
the milestones and their status, and the progress log. Updated 16 Dec 2026.

**Images:** the CERN panel screenshots are in the private repository. `images.html` links to them; the links work only
when signed in to GitHub with access.

This repository holds only the generated page. The code, tests and records are in a private repository; this page is
rebuilt from it by `tools/build_public.py`, which removes internal details and refuses to publish if any remain.
