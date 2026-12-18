+++
title = "Status"
summary = "Status indicators show the state of a page's objects."
order = 5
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
	<h2 class="sheet-heading">Page status</h2>
	<div class="sheet-examples"><header class="navigation-header"><div class="navigation-header-row"><h3 class="navigation-header-title">Unread</h3><div class="navigation-header-actions"><button class="button button--icon button--bare" type="button" aria-label="Refresh"><svg class="icon" aria-hidden="true"><use href="#refresh" /></svg></button><button class="button button--primary" type="button">Mark all read</button></div></div><div class="navigation-header-summary"><p>5 entries · Refreshed Dec 18, 2026</p></div></header></div>
		<div class="sheet-examples"><header class="navigation-header"><div class="navigation-header-row"><h3 class="navigation-header-title">Unread</h3><div class="navigation-header-actions"><button class="button button--icon button--bare" type="button" aria-label="Refresh" disabled><svg class="icon" aria-hidden="true"><use href="#refresh" /></svg></button><button class="button button--primary" type="button">Mark all read</button></div></div><div class="navigation-header-summary"><p>5 entries · Refreshing</p></div></header></div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Page failure</h2>
	<div class="sheet-examples"><header class="navigation-header"><div class="navigation-header-row"><h3 class="navigation-header-title">Unread</h3><div class="navigation-header-actions"><button class="button button--icon button--bare" type="button" aria-label="Refresh"><svg class="icon" aria-hidden="true"><use href="#refresh" /></svg></button><button class="button button--primary" type="button">Mark all read</button></div></div><div class="navigation-header-summary"><p>5 entries · Refreshed Dec 17, 2026</p></div></header><div class="panel-body"><div class="alert alert--danger" role="alert"><p class="alert-message">Couldn’t reach the server.</p></div></div></div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Item status</h2>
	<div class="sheet-examples"><section class="frame"><ul class="list"><li class="list-item" data-unread><div class="list-body"><span class="list-title">Existentialism</span><span class="list-detail">Kevin Aho</span></div><span class="list-meta">Dec 15, 2026</span></li><li class="list-item" data-unread><div class="list-body"><span class="list-title">Jean-Paul Sartre</span><span class="list-detail">Jack Reynolds, Pierre-Jean Renaudie</span></div><span class="list-meta">Jul 10, 2026</span></li><li class="list-item" data-unread><div class="list-body"><span class="list-title">Friedrich Nietzsche</span><span class="list-detail">R. Lanier Anderson</span></div><span class="list-meta">Jun 25, 2026</span></li><li class="list-item"><div class="list-body"><span class="list-title">Georg Wilhelm Friedrich Hegel</span><span class="list-detail">Paul Redding</span></div><span class="list-meta">Sep 19, 2025</span></li><li class="list-item"><div class="list-body"><span class="list-title">Karl Marx</span><span class="list-detail">Jonathan Wolff, David Leopold</span></div><span class="list-meta">Mar 27, 2025</span></li></ul></section></div>
	<div class="sheet-examples"><section class="frame"><ul class="list"><li class="list-item"><div class="list-body"><span class="list-title">Existentialism</span><span class="list-detail">Kevin Aho</span></div><span class="chip chip--success">Saved offline</span></li><li class="list-item"><div class="list-body"><span class="list-title">Jean-Paul Sartre</span><span class="list-detail">Jack Reynolds, Pierre-Jean Renaudie</span></div><span class="chip chip--info">Saving 64%</span></li><li class="list-item"><div class="list-body"><span class="list-title">Friedrich Nietzsche</span><span class="list-detail">R. Lanier Anderson</span></div><span class="chip">Waiting</span></li><li class="list-item"><div class="list-body"><span class="list-title">Georg Wilhelm Friedrich Hegel</span><span class="list-detail">Paul Redding</span></div><span class="chip chip--danger">Not saved</span></li></ul></section></div>
		<div class="sheet-examples"><header class="navigation-header navigation-header--detail"><div class="navigation-header-row"><button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="#back" /></svg></button><h3 class="navigation-header-title">Georg Wilhelm Friedrich Hegel</h3><span class="chip chip--danger">Not saved</span><div class="navigation-header-actions"><button class="button" type="button">Save offline</button></div></div><div class="navigation-header-summary"><div><p>Paul Redding</p><p>Revised Sep 19, 2025</p></div></div></header></div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">View status</h2>
	<div class="sheet-examples"><header class="navigation-header navigation-header--detail"><div class="navigation-header-row"><button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="#back" /></svg></button><h3 class="navigation-header-title">Stanford Encyclopedia of Philosophy</h3></div></header><div class="panel-body"><div class="alert" role="status"><p class="alert-message">Showing unread entries only.</p><button class="button button--small" type="button">Show all</button></div></div></div>
</section>
