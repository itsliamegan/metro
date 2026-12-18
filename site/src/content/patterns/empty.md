+++
title = "Empty states"
summary = "Empty and failure states are used when a page or list can't display its normal items."
order = 6
+++

<style>
	.sheet-section {
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
	}

	.sheet-heading {
		font-size: var(--type-5);
	}

	.sheet-examples {
		--inset: var(--space-7);

		display: flex;
		flex-direction: column;
		margin-block-start: var(--space-3);
		overflow: hidden;

		border: var(--rule-1) solid var(--color-rule);

		background-color: var(--color-canvas);
	}
</style>

<svg width="0" height="0" style="position: absolute" aria-hidden="true">
	<symbol id="back" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></symbol>
	<symbol id="refresh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /></symbol>
</svg>
<section class="sheet-section">
	<h2 class="sheet-heading">Empty</h2>
	<div class="sheet-examples">
		<header class="navigation-header"><div class="navigation-header-row"><h3 class="navigation-header-title">Feeds</h3><div class="navigation-header-actions"><button class="button button--primary" type="button">Add feed</button></div></div></header><div class="panel-body panel-body--flush"><div class="empty"><h4 class="empty-title">No feeds yet</h4></div></div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Empty frame</h2>
	<div class="sheet-examples">
		<div class="panel-body"><section class="frame"><header class="frame-header"><h4 class="frame-title">Saved</h4></header><div class="empty"><h4 class="empty-title">Nothing saved</h4></div></section></div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">No results</h2>
	<div class="sheet-examples">
		<header class="navigation-header navigation-header--detail"><div class="navigation-header-row"><button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="#back" /></svg></button><h3 class="navigation-header-title">Stanford Encyclopedia of Philosophy</h3></div></header><div class="toolbar"><input class="field field--small" type="search" aria-label="Search entries" value="Kant"><div class="toolbar-end"><div class="button-group"><button class="button button--small button-group-item" type="button" aria-pressed="true">All</button><button class="button button--small button-group-item" type="button" aria-pressed="false">Unread</button></div></div></div><div class="panel-body panel-body--flush"><div class="empty"><h4 class="empty-title">No entries match “Kant”</h4></div></div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Filtered</h2>
	<div class="sheet-examples">
		<header class="navigation-header navigation-header--detail"><div class="navigation-header-row"><button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="#back" /></svg></button><h3 class="navigation-header-title">Stanford Encyclopedia of Philosophy</h3></div></header><div class="toolbar"><input class="field field--small" type="search" aria-label="Search entries" placeholder="Search"><div class="toolbar-end"><div class="button-group"><button class="button button--small button-group-item" type="button" aria-pressed="false">All</button><button class="button button--small button-group-item" type="button" aria-pressed="true">Unread</button></div></div></div><div class="panel-body panel-body--flush"><div class="empty"><h4 class="empty-title">No unread entries</h4></div></div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Failed</h2>
	<div class="sheet-examples">
		<header class="navigation-header"><div class="navigation-header-row"><h3 class="navigation-header-title">Unread</h3><div class="navigation-header-actions"><button class="button button--icon button--bare" type="button" aria-label="Refresh"><svg class="icon" aria-hidden="true"><use href="#refresh" /></svg></button></div></div></header><div class="panel-body panel-body--flush"><div class="empty empty--failed"><h4 class="empty-title">Couldn’t reach the server</h4></div></div>
	</div>
</section>
