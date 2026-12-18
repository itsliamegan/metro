+++
title = "Field"
summary = "Fields accept user input."
order = 3
+++

<style>
	.sheet-section {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.sheet-heading {
		font-size: var(--type-5);
	}

	.sheet-examples {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-4);
		margin-block-start: var(--space-3);
		padding: var(--space-7);

		border: var(--rule-1) solid var(--color-rule);

		background-color: var(--color-raised);
	}
</style>

<section class="sheet-section">
	<h2 class="sheet-heading">Default</h2>
	<div class="sheet-examples">
		<input class="field" type="search" aria-label="Search entries" placeholder="Search">
		<input class="field" type="text" aria-label="Feed name" value="Stanford Encyclopedia of Philosophy">
		<select class="field" aria-label="Sort">
			<option>Newest first</option>
			<option>Oldest first</option>
			<option>Title</option>
		</select>
		<textarea class="field" aria-label="Notes">Read alongside the Sartre entry.</textarea>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Small</h2>
	<div class="sheet-examples">
		<input class="field field--small" type="search" aria-label="Search entries" placeholder="Search">
		<select class="field field--small" aria-label="Show">
			<option>All entries</option>
			<option>Unread</option>
			<option>Saved</option>
		</select>
		<button class="button button--small" type="button">Refresh</button>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Group</h2>
	<div class="sheet-examples">
		<div class="field-group">
			<input class="field field-group-item" type="url" aria-label="Feed address" placeholder="https://">
			<button class="button field-group-item" type="button">Add</button>
		</div>
		<div class="field-group">
			<select class="field field-group-item" aria-label="Search in">
				<option>All feeds</option>
				<option>This feed</option>
			</select>
			<input class="field field-group-item" type="search" aria-label="Search entries" placeholder="Search">
		</div>
		<div class="field-group">
			<input class="field field--small field-group-item" type="text" aria-label="Sign-in link" value="https://reader.example/join/k3x9" readonly>
			<button class="button button--small field-group-item" type="button">Copy</button>
		</div>
		<div class="field-group">
			<input class="field field-group-item" type="url" aria-label="Feed address" value="plato.stanford.edu/rss" aria-invalid="true">
			<button class="button field-group-item" type="button">Add</button>
		</div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Invalid</h2>
	<div class="sheet-examples">
		<input class="field" type="url" aria-label="Feed address" value="plato.stanford.edu/rss" aria-invalid="true">
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Disabled</h2>
	<div class="sheet-examples">
		<input class="field" type="search" aria-label="Search entries" placeholder="Search" disabled>
		<input class="field" type="text" aria-label="Feed name" value="Stanford Encyclopedia of Philosophy" disabled>
		<select class="field" aria-label="Sort" disabled>
			<option>Newest first</option>
			<option>Oldest first</option>
			<option>Title</option>
		</select>
		<textarea class="field" aria-label="Notes" disabled>Read alongside the Sartre entry.</textarea>
	</div>
</section>
