+++
title = "Icon"
summary = "Icons label controls and states."
order = 1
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

	.sheet-icon {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-3);
		inline-size: 6.5rem;

		font-family: var(--font-mono);
		font-size: var(--type-1);
		white-space: nowrap;
		color: var(--color-muted);

		& .icon {
			color: var(--color-ink);
		}
	}
</style>

<svg width="0" height="0" style="position: absolute" aria-hidden="true">
	<symbol id="archive" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="5" x="2" y="3" rx="1" /><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" /><path d="M10 12h4" /></symbol>
	<symbol id="back" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></symbol>
	<symbol id="collapse" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6" /></symbol>
	<symbol id="download" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 20h14" /></symbol>
	<symbol id="download-broken" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 20h4" /><path d="M15 20h4" /></symbol>
	<symbol id="expand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></symbol>
	<symbol id="grip" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="6" r="1" /><circle cx="9" cy="12" r="1" /><circle cx="9" cy="18" r="1" /><circle cx="15" cy="6" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="15" cy="18" r="1" /></symbol>
	<symbol id="next" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5v14l10.5-7z" fill="currentColor" /><path d="M19 5v14" /></symbol>
	<symbol id="overflow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></symbol>
	<symbol id="pause" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="0.5" /><rect x="14" y="4.5" width="4" height="15" rx="0.5" /></symbol>
	<symbol id="play" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z" /></symbol>
	<symbol id="previous" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5v14L8.5 12z" fill="currentColor" /><path d="M5 5v14" /></symbol>
	<symbol id="refresh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /></symbol>
	<symbol id="remove" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></symbol>
</svg>
<section class="sheet-section">
	<h2 class="sheet-heading">Set</h2>
	<div class="sheet-examples">
		<div class="sheet-icon"><svg class="icon" aria-hidden="true"><use href="#archive" /></svg>archive</div>
		<div class="sheet-icon"><svg class="icon" aria-hidden="true"><use href="#back" /></svg>back</div>
		<div class="sheet-icon"><svg class="icon" aria-hidden="true"><use href="#collapse" /></svg>collapse</div>
		<div class="sheet-icon"><svg class="icon" aria-hidden="true"><use href="#download" /></svg>download</div>
		<div class="sheet-icon"><svg class="icon" aria-hidden="true"><use href="#download-broken" /></svg>download-broken</div>
		<div class="sheet-icon"><svg class="icon" aria-hidden="true"><use href="#expand" /></svg>expand</div>
		<div class="sheet-icon"><svg class="icon" aria-hidden="true"><use href="#grip" /></svg>grip</div>
		<div class="sheet-icon"><svg class="icon" aria-hidden="true"><use href="#next" /></svg>next</div>
		<div class="sheet-icon"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg>overflow</div>
		<div class="sheet-icon"><svg class="icon" aria-hidden="true"><use href="#pause" /></svg>pause</div>
		<div class="sheet-icon"><svg class="icon" aria-hidden="true"><use href="#play" /></svg>play</div>
		<div class="sheet-icon"><svg class="icon" aria-hidden="true"><use href="#previous" /></svg>previous</div>
		<div class="sheet-icon"><svg class="icon" aria-hidden="true"><use href="#refresh" /></svg>refresh</div>
		<div class="sheet-icon"><svg class="icon" aria-hidden="true"><use href="#remove" /></svg>remove</div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">In controls</h2>
	<div class="sheet-examples">
		<button class="button" type="button"><svg class="icon" aria-hidden="true"><use href="#refresh" /></svg>Refresh</button>
		<button class="button button--small" type="button"><svg class="icon" aria-hidden="true"><use href="#download" /></svg>Save offline</button>
		<button class="button button--icon button--primary" type="button" aria-label="Play"><svg class="icon" aria-hidden="true"><use href="#play" /></svg></button>
		<button class="button button--icon button--small" type="button" aria-label="Remove"><svg class="icon" aria-hidden="true"><use href="#remove" /></svg></button>
		<button class="button button--icon button--bare" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button>
	</div>
</section>
