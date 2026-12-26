---
title: VRL Logistics Tracking Automation
description: A Tampermonkey utility for checking multiple shipment references together and organizing their returned status.
status: Personal logistics workflow
stage: practical
technologies: [Tampermonkey, JavaScript, browser interface]
features: [Accepts multiple LR numbers in one working view, Groups returned shipment statuses, Checked more than 20 records in about five seconds in one working session]
relatedSkills: [browser-automation, business-automation, business-operations]
---
## Overview
I built a browser utility for the VRL Logistics tracking website. It accepts several LR numbers together and organizes the shipment statuses returned for those references.

## Business need
When several consignments need checking, looking up each reference separately makes the task slower to scan. The helper puts multiple tracking requests into one working view.

## My contribution
I created a Tampermonkey userscript that adds a small control to the browser page. I can enter multiple tracking references, process them together and review the resulting statuses in an organized format.

## Use in my workflow
I used the helper for multi shipment checks and customer dispatch updates. In one working session, I checked more than twenty references in about five seconds.

## Related skills
- [Browser automation](../../skills/browser-automation/)
- [Business process automation](../../skills/business-automation/)
- [Logistics and business operations](../../skills/business-operations/)
