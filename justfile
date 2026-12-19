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

deploy: site
	cd site && npx wrangler deploy
