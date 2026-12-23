install:
	npm ci
	npm ci --prefix site
	uv sync --locked --project site

build:
	npm run build

lint:
	npx biome check --write

site: build
	uv run --project site eden build site

serve: build
	uv run --project site eden serve site

preview:
	cd site && npx playwright install firefox && node social/render.js

deploy: site
	cd site && npx wrangler deploy
