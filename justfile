install:
	npm ci
	npm ci --prefix site
	uv sync --locked --project site

build:
	npm run build

lint:
	npx biome check --write

[working-directory: "site"]
site: build
	uv run eden build

[working-directory: "site"]
serve: build
	uv run eden serve
