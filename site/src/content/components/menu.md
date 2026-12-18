+++
title = "Menu"
summary = "Menus present an overlay of options for one item."
order = 10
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
		align-items: start;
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
		<div class="menu" role="menu" aria-label="Entry actions">
			<button class="menu-item" type="button" role="menuitem">Mark as unread</button>
			<button class="menu-item" type="button" role="menuitem">Save for later</button>
			<button class="menu-item" type="button" role="menuitem">Copy link</button>
			<hr class="menu-separator">
			<button class="menu-item" type="button" role="menuitem">Open original</button>
			<button class="menu-item" type="button" role="menuitem" disabled>Compare with previous version</button>
			<hr class="menu-separator">
			<button class="menu-item menu-item--danger" type="button" role="menuitem">Delete entry</button>
		</div>
	</div>
</section>
