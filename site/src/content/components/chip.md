+++
title = "Chip"
summary = "Chips label items as members of a group or as having a particular state."
order = 5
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
	<h2 class="sheet-heading">Kind</h2>
	<div class="sheet-examples">
		<span class="chip">New</span>
		<span class="chip">Revised</span>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">State</h2>
	<div class="sheet-examples">
		<span class="chip chip--success">Up to date</span>
		<span class="chip chip--info">Refreshing</span>
		<span class="chip chip--warning">Moved</span>
		<span class="chip chip--danger">Unavailable</span>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Link</h2>
	<div class="sheet-examples">
		<a class="chip" href="#sartre">Jean-Paul Sartre</a>
		<a class="chip" href="#beauvoir">Simone de Beauvoir</a>
		<a class="chip" href="#camus">Albert Camus</a>
	</div>
</section>
