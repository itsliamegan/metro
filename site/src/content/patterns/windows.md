+++
title = "Windows"
summary = "Windows and panels divide a page into regions."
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
		flex-direction: column;
		block-size: 30rem;
		margin-block-start: var(--space-3);
		overflow: hidden;

		border: var(--rule-1) solid var(--color-rule);

		& > .window {
			block-size: 100%;
		}
	}

	.sheet-examples--phone {
		inline-size: 24rem;
		block-size: 40rem;
	}
</style>

<svg width="0" height="0" style="position: absolute" aria-hidden="true">
	<symbol id="back" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></symbol>
	<symbol id="refresh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /></symbol>
</svg>
<section class="sheet-section">
	<h2 class="sheet-heading">Window</h2>
	<div class="sheet-examples">
		<div class="window">
			<nav class="navigation-tabs">
				<a class="navigation-tabs-mark" href="#unread"><svg viewBox="0 0 20 20" role="img"><title>Unread</title><rect width="20" height="20" fill="var(--color-ink)" /><rect x="5" y="5" width="6" height="10" fill="var(--color-raised)" /></svg></a>
				<a class="navigation-tabs-tab" href="#unread" aria-current="page">Unread</a><a class="navigation-tabs-tab" href="#all">All</a><a class="navigation-tabs-tab" href="#saved">Saved</a>
				<div class="navigation-tabs-end"><span>Alice B.</span><a href="#settings">Settings</a></div>
			</nav>
			<div class="window-panels">
				<main class="panel">
					<header class="navigation-header"><div class="navigation-header-row"><h3 class="navigation-header-title">Unread</h3><div class="navigation-header-actions"><button class="button button--icon button--bare" type="button" aria-label="Refresh"><svg class="icon" aria-hidden="true"><use href="#refresh" /></svg></button><button class="button button--primary" type="button">Mark all read</button></div></div><div class="navigation-header-summary"><p>5 entries · Refreshed Dec 18, 2026</p></div></header>
					<div class="panel-body"><section class="frame"><div class="list-heading">This week</div><ul class="list"><li class="list-item" data-unread><div class="list-body"><span class="list-title">Existentialism</span><span class="list-detail">Kevin Aho</span></div><span class="list-meta">Dec 15, 2026</span></li><li class="list-item" data-unread><div class="list-body"><span class="list-title">Jean-Paul Sartre</span><span class="list-detail">Jack Reynolds, Pierre-Jean Renaudie</span></div><span class="list-meta">Jul 10, 2026</span></li><li class="list-item" data-unread><div class="list-body"><span class="list-title">Friedrich Nietzsche</span><span class="list-detail">R. Lanier Anderson</span></div><span class="list-meta">Jun 25, 2026</span></li><li class="list-item"><div class="list-body"><span class="list-title">Georg Wilhelm Friedrich Hegel</span><span class="list-detail">Paul Redding</span></div><span class="list-meta">Sep 19, 2025</span></li><li class="list-item"><div class="list-body"><span class="list-title">Karl Marx</span><span class="list-detail">Jonathan Wolff, David Leopold</span></div><span class="list-meta">Mar 27, 2025</span></li></ul></section></div>
				</main>
			</div>
		</div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Column</h2>
	<div class="sheet-examples">
		<div class="window window--column">
			<nav class="navigation-tabs">
				<a class="navigation-tabs-mark" href="#unread"><svg viewBox="0 0 20 20" role="img"><title>Unread</title><rect width="20" height="20" fill="var(--color-ink)" /><rect x="5" y="5" width="6" height="10" fill="var(--color-raised)" /></svg></a>
				<a class="navigation-tabs-tab" href="#unread">Unread</a><a class="navigation-tabs-tab" href="#all" aria-current="page">All</a><a class="navigation-tabs-tab" href="#saved">Saved</a>
				<div class="navigation-tabs-end"><span>Alice B.</span><a href="#settings">Settings</a></div>
			</nav>
			<div class="window-panels">
				<main class="panel">
					<header class="navigation-header navigation-header--detail"><div class="navigation-header-row"><button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="#back" /></svg></button><h3 class="navigation-header-title">Existentialism</h3><span class="chip">Revised</span><div class="navigation-header-actions"><button class="button" type="button">Mark unread</button><a class="button button--primary" href="https://plato.stanford.edu/entries/existentialism/">Open</a></div></div><div class="navigation-header-summary"><div><p>Kevin Aho</p><p>Revised Dec 15, 2026 · First published Jan 6, 2023</p></div></div></header>
					<div class="panel-body"><section class="frame"><header class="frame-header"><h4 class="frame-title">Notes</h4></header><div class="frame-body"><p>Read alongside the Sartre entry.</p></div></section><section class="frame"><header class="frame-header"><h4 class="frame-title">Related</h4></header><ul class="list"><li class="list-item"><div class="list-body"><span class="list-title">Jean-Paul Sartre</span></div><span class="list-meta">Jul 10, 2026</span></li><li class="list-item"><div class="list-body"><span class="list-title">Simone de Beauvoir</span></div><span class="list-meta">Jan 11, 2023</span></li><li class="list-item"><div class="list-body"><span class="list-title">Søren Kierkegaard</span></div><span class="list-meta">May 22, 2023</span></li></ul></section></div>
				</main>
			</div>
		</div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Two panels</h2>
	<div class="sheet-examples">
		<div class="window">
			<nav class="navigation-tabs">
				<a class="navigation-tabs-mark" href="#unread"><svg viewBox="0 0 20 20" role="img"><title>Unread</title><rect width="20" height="20" fill="var(--color-ink)" /><rect x="5" y="5" width="6" height="10" fill="var(--color-raised)" /></svg></a>
				<a class="navigation-tabs-tab" href="#unread" aria-current="page">Unread</a><a class="navigation-tabs-tab" href="#all">All</a><a class="navigation-tabs-tab" href="#saved">Saved</a>
				<div class="navigation-tabs-end"><span>Alice B.</span><a href="#settings">Settings</a></div>
			</nav>
			<div class="window-panels">
				<section class="panel" style="flex: 0 0 20rem">
					<header class="navigation-header navigation-header--small"><div class="navigation-header-row"><h3 class="navigation-header-title">Unread</h3><div class="navigation-header-actions"><button class="button button--icon button--bare" type="button" aria-label="Refresh"><svg class="icon" aria-hidden="true"><use href="#refresh" /></svg></button></div></div></header>
					<ul class="panel-body panel-body--flush list"><li class="list-item" data-unread aria-current="true"><div class="list-body"><span class="list-title">Existentialism</span><span class="list-detail">Kevin Aho</span></div></li><li class="list-item" data-unread><div class="list-body"><span class="list-title">Jean-Paul Sartre</span><span class="list-detail">Jack Reynolds, Pierre-Jean Renaudie</span></div></li><li class="list-item" data-unread><div class="list-body"><span class="list-title">Friedrich Nietzsche</span><span class="list-detail">R. Lanier Anderson</span></div></li><li class="list-item"><div class="list-body"><span class="list-title">Georg Wilhelm Friedrich Hegel</span><span class="list-detail">Paul Redding</span></div></li><li class="list-item"><div class="list-body"><span class="list-title">Karl Marx</span><span class="list-detail">Jonathan Wolff, David Leopold</span></div></li></ul>
				</section>
				<main class="panel">
					<header class="navigation-header navigation-header--detail"><div class="navigation-header-row"><button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="#back" /></svg></button><h3 class="navigation-header-title">Existentialism</h3><span class="chip">Revised</span><div class="navigation-header-actions"><button class="button" type="button">Mark unread</button><a class="button button--primary" href="https://plato.stanford.edu/entries/existentialism/">Open</a></div></div><div class="navigation-header-summary"><div><p>Kevin Aho</p><p>Revised Dec 15, 2026 · First published Jan 6, 2023</p></div></div></header>
					<div class="panel-body"><section class="frame"><header class="frame-header"><h4 class="frame-title">Notes</h4></header><div class="frame-body"><p>Read alongside the Sartre entry.</p></div></section></div>
				</main>
			</div>
		</div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Three panels</h2>
	<div class="sheet-examples">
		<div class="window">
			<nav class="navigation-tabs">
				<a class="navigation-tabs-mark" href="#unread"><svg viewBox="0 0 20 20" role="img"><title>Unread</title><rect width="20" height="20" fill="var(--color-ink)" /><rect x="5" y="5" width="6" height="10" fill="var(--color-raised)" /></svg></a>
				<a class="navigation-tabs-tab" href="#unread" aria-current="page">Unread</a><a class="navigation-tabs-tab" href="#all">All</a><a class="navigation-tabs-tab" href="#saved">Saved</a>
				<div class="navigation-tabs-end"><span>Alice B.</span><a href="#settings">Settings</a></div>
			</nav>
			<div class="window-panels">
				<nav class="panel" style="flex: 0 0 12rem">
					<header class="navigation-header navigation-header--small"><div class="navigation-header-row"><h3 class="navigation-header-title">Entries</h3></div></header>
					<ul class="panel-body panel-body--flush list"><li class="list-item"><div class="list-body"><span class="list-title">Today</span></div><span class="list-meta">1</span></li><li class="list-item" aria-current="true"><div class="list-body"><span class="list-title">This week</span></div><span class="list-meta">5</span></li><li class="list-item"><div class="list-body"><span class="list-title">Earlier</span></div><span class="list-meta">12</span></li></ul>
				</nav>
				<section class="panel" style="flex: 0 0 20rem">
					<header class="navigation-header navigation-header--small"><div class="navigation-header-row"><h3 class="navigation-header-title">Unread</h3><div class="navigation-header-actions"><button class="button button--icon button--bare" type="button" aria-label="Refresh"><svg class="icon" aria-hidden="true"><use href="#refresh" /></svg></button></div></div></header>
					<ul class="panel-body panel-body--flush list"><li class="list-item" data-unread aria-current="true"><div class="list-body"><span class="list-title">Existentialism</span><span class="list-detail">Kevin Aho</span></div></li><li class="list-item" data-unread><div class="list-body"><span class="list-title">Jean-Paul Sartre</span><span class="list-detail">Jack Reynolds, Pierre-Jean Renaudie</span></div></li><li class="list-item" data-unread><div class="list-body"><span class="list-title">Friedrich Nietzsche</span><span class="list-detail">R. Lanier Anderson</span></div></li><li class="list-item"><div class="list-body"><span class="list-title">Georg Wilhelm Friedrich Hegel</span><span class="list-detail">Paul Redding</span></div></li><li class="list-item"><div class="list-body"><span class="list-title">Karl Marx</span><span class="list-detail">Jonathan Wolff, David Leopold</span></div></li></ul>
				</section>
				<main class="panel">
					<header class="navigation-header navigation-header--detail"><div class="navigation-header-row"><button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="#back" /></svg></button><h3 class="navigation-header-title">Existentialism</h3><span class="chip">Revised</span><div class="navigation-header-actions"><button class="button" type="button">Mark unread</button><a class="button button--primary" href="https://plato.stanford.edu/entries/existentialism/">Open</a></div></div><div class="navigation-header-summary"><div><p>Kevin Aho</p><p>Revised Dec 15, 2026 · First published Jan 6, 2023</p></div></div></header>
					<div class="panel-body"><section class="frame"><header class="frame-header"><h4 class="frame-title">Notes</h4></header><div class="frame-body"><p>Read alongside the Sartre entry.</p></div></section></div>
				</main>
			</div>
		</div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Panel at the end</h2>
	<div class="sheet-examples">
		<div class="window">
			<nav class="navigation-tabs">
				<a class="navigation-tabs-mark" href="#unread"><svg viewBox="0 0 20 20" role="img"><title>Unread</title><rect width="20" height="20" fill="var(--color-ink)" /><rect x="5" y="5" width="6" height="10" fill="var(--color-raised)" /></svg></a>
				<a class="navigation-tabs-tab" href="#unread" aria-current="page">Unread</a><a class="navigation-tabs-tab" href="#all">All</a><a class="navigation-tabs-tab" href="#saved">Saved</a>
				<div class="navigation-tabs-end"><span>Alice B.</span><a href="#settings">Settings</a></div>
			</nav>
			<div class="window-panels">
				<main class="panel">
					<header class="navigation-header navigation-header--detail"><div class="navigation-header-row"><button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="#back" /></svg></button><h3 class="navigation-header-title">Existentialism</h3><span class="chip">Revised</span><div class="navigation-header-actions"><button class="button" type="button">Mark unread</button><a class="button button--primary" href="https://plato.stanford.edu/entries/existentialism/">Open</a></div></div><div class="navigation-header-summary"><div><p>Kevin Aho</p><p>Revised Dec 15, 2026 · First published Jan 6, 2023</p></div></div></header>
					<div class="panel-body"><section class="frame"><header class="frame-header"><h4 class="frame-title">Notes</h4></header><div class="frame-body"><p>Read alongside the Sartre entry.</p></div></section></div>
				</main>
				<aside class="panel" style="flex: 0 0 18rem">
					<header class="navigation-header navigation-header--small"><div class="navigation-header-row"><h3 class="navigation-header-title">Related</h3></div></header>
					<ul class="panel-body panel-body--flush list"><li class="list-item"><div class="list-body"><span class="list-title">Jean-Paul Sartre</span><span class="list-detail">Jul 10, 2026</span></div></li><li class="list-item"><div class="list-body"><span class="list-title">Simone de Beauvoir</span><span class="list-detail">Jan 11, 2023</span></div></li><li class="list-item"><div class="list-body"><span class="list-title">Søren Kierkegaard</span><span class="list-detail">May 22, 2023</span></div></li></ul>
				</aside>
			</div>
		</div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Phone</h2>
	<div class="sheet-examples sheet-examples--phone">
		<div class="window">
			<div class="window-panels">
				<main class="panel">
					<header class="navigation-header"><div class="navigation-header-row"><h3 class="navigation-header-title">Unread</h3></div></header>
					<div class="panel-body"><section class="frame"><div class="list-heading">This week</div><ul class="list"><li class="list-item" data-unread><div class="list-body"><span class="list-title">Existentialism</span><span class="list-detail">Kevin Aho</span></div><span class="list-meta">Dec 15, 2026</span></li><li class="list-item" data-unread><div class="list-body"><span class="list-title">Jean-Paul Sartre</span><span class="list-detail">Jack Reynolds, Pierre-Jean Renaudie</span></div><span class="list-meta">Jul 10, 2026</span></li><li class="list-item" data-unread><div class="list-body"><span class="list-title">Friedrich Nietzsche</span><span class="list-detail">R. Lanier Anderson</span></div><span class="list-meta">Jun 25, 2026</span></li><li class="list-item"><div class="list-body"><span class="list-title">Georg Wilhelm Friedrich Hegel</span><span class="list-detail">Paul Redding</span></div><span class="list-meta">Sep 19, 2025</span></li><li class="list-item"><div class="list-body"><span class="list-title">Karl Marx</span><span class="list-detail">Jonathan Wolff, David Leopold</span></div><span class="list-meta">Mar 27, 2025</span></li></ul></section></div>
				</main>
			</div>
			<nav class="navigation-tabs navigation-tabs--bottom"><a class="navigation-tabs-tab" href="#unread" aria-current="page">Unread</a><a class="navigation-tabs-tab" href="#all">All</a><a class="navigation-tabs-tab" href="#saved">Saved</a></nav>
		</div>
	</div>
</section>
