@echo off
.\node_modules\.bin\esbuild ^
	LinkSizingsChart=tni-docs/link-sizings-chart.ts ^
	DeviceCalc=tools/DeviceCalc/src/index.ts ^
	SeedFinder=tools/SeedFinder/src/index.ts ^
	vendor/webawesome=assets\js\webawesome-vendor.js ^
	--bundle --minify --splitting --sourcemap --format=esm ^
	--outdir=assets/js/ ^
	--chunk-names=chunks/[name]-[hash] ^
	--tsconfig=tsconfig.json %*
