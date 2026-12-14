---
title: Raw Data
nav_order: 90
permalink: /raw/
---

# Raw Data - Information

Included are files for;  

- `.json`, formatted as `data-GAMEVER.VER.VER-REVISION.json`, as well as `data-latest.json`  
- `.ts`, formatted as `data-formatXXX-spec.ts`  

Any changes to the json format (additions or removals) will incur a format version increase.  
The fields `"game_version"`, `"revision"` and `"format"` will always be present and never change type.  

Any change to the game version may bring unexpected breaking changes, as the game's internals may have changed, please [make an issue on the github](https://github.com/Avril112113/tni-unofficial-docs/issues) if the format number was not incremented.  

# File Listings

<ul>
	{% for file in site.static_files %}
		{% if file.path contains '/raw/' %}
			<li>
				<a href="{{ site.baseurl }}{{ file.path }}">{{ file.name }}</a>
			</li>
		{% endif %}
	{% endfor %}
</ul>

# Notes
Any device ids beginning with `units/` are deprecated by the devs and are only for backwards compatibility. Same with `fixtures/statics/racks/`, however this isn't included in the raw data export as of `0.13.4`.

# Format History
1. Initial format...
2. Added theme configs. *(non-breaking)*
3. Added device ports & plug types. *(non-breaking)*
4. Added use_config field `constraint_descript`. *(non-breaking)*
5. Added section `BalanceCalc`. *(non-breaking)*
6. Added section `merchants`. *(non-breaking)*
7. Added link sizings. *(non-breaking)*
8. Added sections `device_outlets`, `locations` and `location_pieces`. *(non-breaking)*
9. Added proposal `unlock_description`. *(non-breaking)*
10. Added program field `pkt_processing_priority`. *(non-breaking)*
11. Added plug fields `InstallerUSB` and `LiveUSB`. *(non-breaking)*
12. Removed location fields `surge_immunity` and `outage_immunity`, Added `power_immunity`. Added program field `original_id` *(BREAKING)*
13. Fixed typo of `porposal_packs` to `proposal_packs`, Added program fields `TraversalCountUses` and `PanopMouthpiece` *(BREAKING)*
14. Added device `WifiAccessPoint` and `WifiConfigurator`. *(non-breaking)*
15. Added device `WifiInterfloorAccessPoint` and `WirelessWallInterfloorAccessPoint`. *(non-breaking)*
16. Added device `visual_bounds`, `physical_bounds` and `mounting_areas`. Added socket `position` and `corners`. *(non-breaking)*
