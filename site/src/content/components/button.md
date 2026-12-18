+++
title = "Button"
summary = "Buttons perform an action."
order = 2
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

<svg width="0" height="0" style="position: absolute" aria-hidden="true">
	<symbol id="archive" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="5" x="2" y="3" rx="1" /><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" /><path d="M10 12h4" /></symbol>
	<symbol id="back" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></symbol>
	<symbol id="download" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 20h14" /></symbol>
	<symbol id="overflow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></symbol>
	<symbol id="refresh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /></symbol>
	<symbol id="remove" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></symbol>
</svg>
<section class="sheet-section">
	<h2 class="sheet-heading">Variants</h2>
	<div class="sheet-examples">
		<button class="button" type="button">Mark as read</button>
		<button class="button" type="button"><svg class="icon" aria-hidden="true"><use href="#refresh" /></svg>Refresh</button>
		<button class="button button--primary" type="button">New</button>
		<button class="button button--action" type="button">Save</button>
		<button class="button button--danger" type="button">Unsubscribe</button>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Small</h2>
	<div class="sheet-examples">
		<button class="button button--small" type="button">Edit</button>
		<button class="button button--small" type="button"><svg class="icon" aria-hidden="true"><use href="#refresh" /></svg>Refresh</button>
		<button class="button button--small button--primary" type="button">Subscribe</button>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Disabled</h2>
	<div class="sheet-examples">
		<button class="button" type="button" disabled>Mark as read</button>
		<button class="button" type="button" disabled><svg class="icon" aria-hidden="true"><use href="#refresh" /></svg>Refresh</button>
		<button class="button button--primary" type="button" disabled>New</button>
		<button class="button button--action" type="button" disabled>Save</button>
		<button class="button button--danger" type="button" disabled>Unsubscribe</button>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Group</h2>
	<div class="sheet-examples">
		<div class="button-group">
			<button class="button button-group-item" type="button">Newer</button>
			<button class="button button-group-item" type="button">Older</button>
		</div>
		<div class="button-group">
			<button class="button button--small button-group-item" type="button" aria-pressed="true">All</button>
			<button class="button button--small button-group-item" type="button" aria-pressed="false">Unread</button>
		</div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Icon</h2>
	<div class="sheet-examples">
		<button class="button button--icon" type="button" aria-label="Refresh"><svg class="icon" aria-hidden="true"><use href="#refresh" /></svg></button>
		<button class="button button--icon button--primary" type="button" aria-label="Save offline"><svg class="icon" aria-hidden="true"><use href="#download" /></svg></button>
		<button class="button button--icon" type="button" aria-label="Archive"><svg class="icon" aria-hidden="true"><use href="#archive" /></svg></button>
		<button class="button button--icon button--small" type="button" aria-label="Remove from Saved"><svg class="icon" aria-hidden="true"><use href="#remove" /></svg></button>
		<button class="button button--icon" type="button" aria-label="Save offline" disabled><svg class="icon" aria-hidden="true"><use href="#download" /></svg></button>
	</div>
	<div class="sheet-examples">
		<button class="button button--icon button--bare" type="button" aria-label="Back to Entries"><svg class="icon" aria-hidden="true"><use href="#back" /></svg></button>
		<button class="button button--icon button--bare" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button>
		<button class="button button--icon button--bare button--small" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button>
	</div>
</section>
