+++
title = "Navigation"
summary = "Navigation bars and headers offer movement and predictably illustrate structure between groups and their items."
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
		flex-direction: column;
		margin-block-start: var(--space-3);
		overflow: hidden;

		border: var(--rule-1) solid var(--color-rule);

		background-color: var(--color-raised);
	}
</style>

<svg width="0" height="0" style="position: absolute" aria-hidden="true">
	<symbol id="back" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></symbol>
	<symbol id="refresh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /></symbol>
</svg>
<section class="sheet-section">
	<h2 class="sheet-heading">Tabs</h2>
	<div class="sheet-examples">
		<nav class="navigation-tabs">
			<a class="navigation-tabs-mark" href="#unread"><svg viewBox="0 0 20 20" role="img"><title>Unread</title><rect width="20" height="20" fill="var(--color-ink)" /><rect x="5" y="5" width="6" height="10" fill="var(--color-raised)" /></svg></a>
			<a class="navigation-tabs-tab" href="#unread" aria-current="page">Unread</a>
			<a class="navigation-tabs-tab" href="#all">All</a>
			<a class="navigation-tabs-tab" href="#saved">Saved</a>
			<div class="navigation-tabs-end">
				<span>Alice B.</span>
				<a href="#settings">Settings</a>
			</div>
		</nav>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Tabs at the bottom</h2>
	<div class="sheet-examples">
		<nav class="navigation-tabs navigation-tabs--bottom">
			<a class="navigation-tabs-tab" href="#unread" aria-current="page">Unread</a>
			<a class="navigation-tabs-tab" href="#all">All</a>
			<a class="navigation-tabs-tab" href="#saved">Saved</a>
		</nav>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Header</h2>
	<div class="sheet-examples">
		<header class="navigation-header">
			<div class="navigation-header-row">
				<h3 class="navigation-header-title">Unread</h3>
			</div>
		</header>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Header with actions and summary</h2>
	<div class="sheet-examples">
		<header class="navigation-header">
			<div class="navigation-header-row">
				<h3 class="navigation-header-title">Unread</h3>
				<div class="navigation-header-actions">
					<button class="button button--icon button--bare" type="button" aria-label="Refresh"><svg class="icon" aria-hidden="true"><use href="#refresh" /></svg></button>
					<button class="button button--primary" type="button">Mark all read</button>
				</div>
			</div>
			<div class="navigation-header-summary">
				<p>5 entries · Refreshed Dec 18, 2026</p>
			</div>
		</header>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Small header</h2>
	<div class="sheet-examples">
		<header class="navigation-header navigation-header--small">
			<div class="navigation-header-row">
				<h3 class="navigation-header-title">Related</h3>
			</div>
		</header>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Detail header</h2>
	<div class="sheet-examples">
		<header class="navigation-header navigation-header--detail">
			<div class="navigation-header-row">
				<button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="#back" /></svg></button>
				<h3 class="navigation-header-title">Existentialism</h3>
				<span class="chip">Revised</span>
				<div class="navigation-header-actions">
					<button class="button" type="button">Mark unread</button>
					<a class="button button--primary" href="https://plato.stanford.edu/entries/existentialism/">Open</a>
				</div>
			</div>
		</header>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Detail header with summary</h2>
	<div class="sheet-examples">
		<header class="navigation-header navigation-header--detail">
			<div class="navigation-header-row">
				<button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="#back" /></svg></button>
				<h3 class="navigation-header-title">Critical Theory (Frankfurt School)</h3>
				<span class="chip">New</span>
				<div class="navigation-header-actions">
					<button class="button" type="button">Save</button>
				</div>
			</div>
			<div class="navigation-header-summary">
				<div>
					<p>Robin Celikates, Jeffrey Flynn</p>
					<p>First published Dec 12, 2023</p>
				</div>
			</div>
		</header>
	</div>
</section>
