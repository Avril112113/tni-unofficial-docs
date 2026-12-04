---
nav_order: 7
parent: Data
permalink: /data/link-sizings
---

# Link Sizings
{: .no_toc }
GENERATED FOR TNI VERSION 0.14.3

- TOC
{:toc}


---  
## **copper**  
### cat1 copper  
**BW/t:** 15  
**Setup:** $50 + (floors × $5) OR (dist_px × $0.3)  
**Daily:** $20 + (floors × $7) OR (dist_px × $0.01)  
  
### cat5 copper  
**BW/t:** 30  
**Setup:** $150 + (floors × $10) OR (dist_px × $0.3)  
**Daily:** $45 + (floors × $17) OR (dist_px × $0.01)  
  
### cat5e copper  
**BW/t:** 45  
**Setup:** $200 + (floors × $15) OR (dist_px × $0.3)  
**Daily:** $70 + (floors × $27) OR (dist_px × $0.01)  
  
---  
## **fiber**  
### single mode fiber  
**BW/t:** 20  
**Setup:** $200 + (floors × $10) OR (dist_px × $0.3)  
**Daily:** $35 + (floors × $3) OR (dist_px × $0.01)  
  
### multimode OM2 fiber  
**BW/t:** 40  
**Setup:** $450 + (floors × $25) OR (dist_px × $0.3)  
**Daily:** $80 + (floors × $10) OR (dist_px × $0.01)  
  
### laser OM4 fiber  
**BW/t:** 80  
**Setup:** $900 + (floors × $50) OR (dist_px × $0.3)  
**Daily:** $150 + (floors × $13) OR (dist_px × $0.01)  
  
### wideband OM5 fiber  
**BW/t:** 140  
**Setup:** $1750 + (floors × $80) OR (dist_px × $0.3)  
**Daily:** $250 + (floors × $23) OR (dist_px × $0.01)  
  
---  
<div>  
	<canvas id="link-sizings-chart"></canvas>  
	<script>window.LinkSizingsData = [  
		{"title":"cat1 copper","link_installed_bw":15,"costing":{"setup_fixed":50,"setup_per_floor":5,"setup_per_distance_samefloor":0.3,"daily_fixed":20,"daily_per_floor":7,"daily_per_distance_samefloor":0.01}},  
		{"title":"cat5 copper","link_installed_bw":30,"costing":{"setup_fixed":150,"setup_per_floor":10,"setup_per_distance_samefloor":0.3,"daily_fixed":45,"daily_per_floor":17,"daily_per_distance_samefloor":0.01}},  
		{"title":"cat5e copper","link_installed_bw":45,"costing":{"setup_fixed":200,"setup_per_floor":15,"setup_per_distance_samefloor":0.3,"daily_fixed":70,"daily_per_floor":27,"daily_per_distance_samefloor":0.01}},  
		{"title":"single mode fiber","link_installed_bw":20,"costing":{"setup_fixed":200,"setup_per_floor":10,"setup_per_distance_samefloor":0.3,"daily_fixed":35,"daily_per_floor":3,"daily_per_distance_samefloor":0.01}},  
		{"title":"multimode OM2 fiber","link_installed_bw":40,"costing":{"setup_fixed":450,"setup_per_floor":25,"setup_per_distance_samefloor":0.3,"daily_fixed":80,"daily_per_floor":10,"daily_per_distance_samefloor":0.01}},  
		{"title":"laser OM4 fiber","link_installed_bw":80,"costing":{"setup_fixed":900,"setup_per_floor":50,"setup_per_distance_samefloor":0.3,"daily_fixed":150,"daily_per_floor":13,"daily_per_distance_samefloor":0.01}},  
		{"title":"wideband OM5 fiber","link_installed_bw":140,"costing":{"setup_fixed":1750,"setup_per_floor":80,"setup_per_distance_samefloor":0.3,"daily_fixed":250,"daily_per_floor":23,"daily_per_distance_samefloor":0.01}},  
	];</script>  
	<script type="module" src="{{ site.baseurl }}/assets/js/LinkSizingsChart.js"></script>  
</div>  
