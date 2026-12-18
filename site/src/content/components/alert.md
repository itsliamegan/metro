+++
title = "Alert"
summary = "Alerts report changes in state or issues that need attention."
order = 6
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
		flex-direction: column;
		gap: var(--space-4);
		margin-block-start: var(--space-3);
		padding: var(--space-7);

		border: var(--rule-1) solid var(--color-rule);

		background-color: var(--color-raised);
	}
</style>

<section class="sheet-section">
	<h2 class="sheet-heading">Variants</h2>
	<div class="sheet-examples">
		<div class="alert" role="status">
			<p class="alert-message">Showing unread entries only.</p>
			<button class="button button--small" type="button">Show all</button>
		</div>
		<div class="alert alert--info" role="status">
			<p class="alert-message">Refreshing feeds.</p>
		</div>
		<div class="alert alert--success" role="status">
			<p class="alert-message">All entries are read.</p>
		</div>
		<div class="alert alert--warning" role="status">
			<p class="alert-message">This feed has moved.</p>
			<button class="button button--small" type="button">Update</button>
		</div>
		<div class="alert alert--danger" role="alert">
			<p class="alert-message">This feed couldn’t be refreshed.</p>
			<button class="button button--small" type="button">Try again</button>
		</div>
	</div>
</section>
