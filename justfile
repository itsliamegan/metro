build:
	npx esbuild metro.css --bundle --outfile=dist/metro.css

lint:
	npx biome check --write
