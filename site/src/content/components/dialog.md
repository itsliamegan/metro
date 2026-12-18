+++
title = "Dialog"
summary = "Dialogs present a popup with actions."
order = 11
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

	.sheet-examples > .dialog {
		position: static;
		margin: 0;
	}
</style>

<section class="sheet-section">
	<h2 class="sheet-heading">Default</h2>
	<div class="sheet-examples">
		<dialog class="dialog" id="mark-read" aria-labelledby="mark-read-message" open>
			<p id="mark-read-message">Mark all entries as read?</p>
			<form class="dialog-actions" method="dialog">
				<button class="button" type="submit">Cancel</button>
				<button class="button button--primary" type="submit">Mark as read</button>
			</form>
		</dialog>
		<dialog class="dialog" id="unsubscribe" aria-labelledby="unsubscribe-message" open>
			<p id="unsubscribe-message">Unsubscribe from this feed?</p>
			<form class="dialog-actions" method="dialog">
				<button class="button" type="submit">Cancel</button>
				<button class="button button--danger" type="submit">Unsubscribe</button>
			</form>
		</dialog>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Modal</h2>
	<div class="sheet-examples">
		<button class="button button--danger" type="button" commandfor="unsubscribe-modal" command="show-modal">Unsubscribe</button>
	</div>
	<dialog class="dialog" id="unsubscribe-modal" aria-labelledby="unsubscribe-modal-message">
		<p id="unsubscribe-modal-message">Unsubscribe from this feed?</p>
		<form class="dialog-actions" method="dialog">
			<button class="button" type="submit">Cancel</button>
			<button class="button button--danger" type="submit">Unsubscribe</button>
		</form>
	</dialog>
</section>
