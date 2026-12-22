+++
title = "Navigation"
summary = "Navigation bars and headers offer movement and predictably illustrate structure between groups and their items."
order = 2
+++

<section class="example">
	<h2 class="example-title">Tabs</h2>
	<div class="example-preview example-preview--bleed">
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
<section class="example">
	<h2 class="example-title">Tabs at the bottom</h2>
	<div class="example-preview example-preview--bleed">
		<nav class="navigation-tabs navigation-tabs--bottom">
			<a class="navigation-tabs-tab" href="#unread" aria-current="page">Unread</a>
			<a class="navigation-tabs-tab" href="#all">All</a>
			<a class="navigation-tabs-tab" href="#saved">Saved</a>
		</nav>
	</div>
</section>
<section class="example">
	<h2 class="example-title">Header</h2>
	<div class="example-preview example-preview--bleed">
		<header class="navigation-header">
			<div class="navigation-header-row">
				<h3 class="navigation-header-title">Unread</h3>
			</div>
		</header>
	</div>
</section>
<section class="example">
	<h2 class="example-title">Header with actions and summary</h2>
	<div class="example-preview example-preview--bleed">
		<header class="navigation-header">
			<div class="navigation-header-row">
				<h3 class="navigation-header-title">Unread</h3>
				<div class="navigation-header-actions">
					<button class="button button--icon button--bare" type="button" aria-label="Refresh"><svg class="icon" aria-hidden="true"><use href="/icons/refresh.svg#icon" /></svg></button>
					<button class="button button--primary" type="button">Mark all read</button>
				</div>
			</div>
			<div class="navigation-header-summary">
				<p>5 entries · Refreshed Dec 18, 2026</p>
			</div>
		</header>
	</div>
</section>
<section class="example">
	<h2 class="example-title">Small header</h2>
	<div class="example-preview example-preview--bleed">
		<header class="navigation-header navigation-header--small">
			<div class="navigation-header-row">
				<h3 class="navigation-header-title">Related</h3>
			</div>
		</header>
	</div>
</section>
<section class="example">
	<h2 class="example-title">Detail header</h2>
	<div class="example-preview example-preview--bleed">
		<header class="navigation-header navigation-header--detail">
			<div class="navigation-header-row">
				<button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="/icons/back.svg#icon" /></svg></button>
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
<section class="example">
	<h2 class="example-title">Detail header with summary</h2>
	<div class="example-preview example-preview--bleed">
		<header class="navigation-header navigation-header--detail">
			<div class="navigation-header-row">
				<button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="/icons/back.svg#icon" /></svg></button>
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
