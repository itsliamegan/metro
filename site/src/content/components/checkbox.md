+++
title = "Checkbox"
summary = "Checkboxes toggle options on and off."
order = 4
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

	.sheet-option {
		display: inline-flex;
		align-items: center;
		gap: var(--space-3);

		font-size: var(--type-3);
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
		<label class="sheet-option"><input class="checkbox" type="checkbox" checked>Mark as read when opened</label>
		<label class="sheet-option"><input class="checkbox" type="checkbox">Hide read entries</label>
		<label class="sheet-option"><input class="checkbox" type="checkbox" checked>Open originals in a new tab</label>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Disabled</h2>
	<div class="sheet-examples">
		<label class="sheet-option"><input class="checkbox" type="checkbox" checked disabled>Mark as read when opened</label>
		<label class="sheet-option"><input class="checkbox" type="checkbox" disabled>Hide read entries</label>
		<label class="sheet-option"><input class="checkbox" type="checkbox" checked disabled>Open originals in a new tab</label>
	</div>
</section>
