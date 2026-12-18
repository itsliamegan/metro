+++
title = "Actions"
summary = "Actions appear next to the objects whose state they transform."
order = 3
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
		block-size: 26rem;
		margin-block-start: var(--space-3);
		overflow: hidden;

		border: var(--rule-1) solid var(--color-rule);

		& > .window {
			block-size: 100%;
		}
	}

	.sheet-menu {
		position: absolute;
		inset-block-start: calc(100% - var(--space-3));
		inset-inline-end: var(--space-3);
		z-index: 1;
	}

	.list-item:has(.sheet-menu) .list-action {
		visibility: visible;
	}

	.list-item:has(.sheet-menu) .list-meta {
		visibility: hidden;
	}
</style>

<svg width="0" height="0" style="position: absolute" aria-hidden="true">
	<symbol id="back" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></symbol>
	<symbol id="grip" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="6" r="1" /><circle cx="9" cy="12" r="1" /><circle cx="9" cy="18" r="1" /><circle cx="15" cy="6" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="15" cy="18" r="1" /></symbol>
	<symbol id="overflow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></symbol>
	<symbol id="refresh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /></symbol>
	<symbol id="remove" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></symbol>
</svg>
<section class="sheet-section">
	<h2 class="sheet-heading">Header actions</h2>
	<div class="sheet-examples">
		<div class="window">
			<div class="window-panels">
				<main class="panel">
					<header class="navigation-header"><div class="navigation-header-row"><h3 class="navigation-header-title">Unread</h3><div class="navigation-header-actions"><button class="button button--icon button--bare" type="button" aria-label="Refresh"><svg class="icon" aria-hidden="true"><use href="#refresh" /></svg></button><button class="button button--primary" type="button">Mark all read</button></div></div><div class="navigation-header-summary"><p>5 entries · Refreshed Dec 18, 2026</p></div></header>
					<div class="panel-body panel-body--flush"><ul class="list"><li class="list-item" data-unread><div class="list-body"><span class="list-title">Existentialism</span><span class="list-detail">Kevin Aho</span></div><span class="list-meta">Dec 15, 2026</span></li><li class="list-item" data-unread><div class="list-body"><span class="list-title">Jean-Paul Sartre</span><span class="list-detail">Jack Reynolds, Pierre-Jean Renaudie</span></div><span class="list-meta">Jul 10, 2026</span></li><li class="list-item" data-unread><div class="list-body"><span class="list-title">Friedrich Nietzsche</span><span class="list-detail">R. Lanier Anderson</span></div><span class="list-meta">Jun 25, 2026</span></li><li class="list-item"><div class="list-body"><span class="list-title">Georg Wilhelm Friedrich Hegel</span><span class="list-detail">Paul Redding</span></div><span class="list-meta">Sep 19, 2025</span></li><li class="list-item"><div class="list-body"><span class="list-title">Karl Marx</span><span class="list-detail">Jonathan Wolff, David Leopold</span></div><span class="list-meta">Mar 27, 2025</span></li></ul></div>
				</main>
			</div>
		</div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Detail header actions</h2>
	<div class="sheet-examples">
		<div class="window">
			<div class="window-panels">
				<main class="panel">
					<header class="navigation-header navigation-header--detail"><div class="navigation-header-row"><button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="#back" /></svg></button><h3 class="navigation-header-title">Existentialism</h3><span class="chip">Revised</span><div class="navigation-header-actions"><button class="button" type="button">Mark as unread</button><button class="button button--primary" type="button">Open original</button></div></div><div class="navigation-header-summary"><div><p>Kevin Aho</p><p>Revised Dec 15, 2026 · First published Jan 6, 2023</p></div></div></header>
					<div class="panel-body"><p>Existentialism is a philosophical movement that takes the concrete, lived experience of the individual as its starting point.</p></div>
				</main>
			</div>
		</div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Toolbar</h2>
	<div class="sheet-examples">
		<div class="window">
			<div class="window-panels">
				<main class="panel">
					<header class="navigation-header navigation-header--detail"><div class="navigation-header-row"><button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="#back" /></svg></button><h3 class="navigation-header-title">Stanford Encyclopedia of Philosophy</h3></div></header><div class="toolbar"><input class="field field--small" type="search" aria-label="Search entries" placeholder="Search"><div class="toolbar-end"><select class="field field--small" aria-label="Sort"><option>Newest first</option><option>Oldest first</option></select><div class="button-group"><button class="button button--small button-group-item" type="button" aria-pressed="true">All</button><button class="button button--small button-group-item" type="button" aria-pressed="false">Unread</button></div></div></div>
					<div class="panel-body panel-body--flush"><ul class="list"><li class="list-item" data-unread><div class="list-body"><span class="list-title">Existentialism</span><span class="list-detail">Kevin Aho</span></div><span class="list-meta">Dec 15, 2026</span><button class="button button--icon button--bare button--small list-action" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button></li><li class="list-item" data-unread><div class="list-body"><span class="list-title">Jean-Paul Sartre</span><span class="list-detail">Jack Reynolds, Pierre-Jean Renaudie</span></div><span class="list-meta">Jul 10, 2026</span><button class="button button--icon button--bare button--small list-action" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button></li><li class="list-item" data-unread><div class="list-body"><span class="list-title">Friedrich Nietzsche</span><span class="list-detail">R. Lanier Anderson</span></div><span class="list-meta">Jun 25, 2026</span><button class="button button--icon button--bare button--small list-action" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button></li><li class="list-item"><div class="list-body"><span class="list-title">Georg Wilhelm Friedrich Hegel</span><span class="list-detail">Paul Redding</span></div><span class="list-meta">Sep 19, 2025</span><button class="button button--icon button--bare button--small list-action" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button></li><li class="list-item"><div class="list-body"><span class="list-title">Karl Marx</span><span class="list-detail">Jonathan Wolff, David Leopold</span></div><span class="list-meta">Mar 27, 2025</span><button class="button button--icon button--bare button--small list-action" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button></li></ul></div>
				</main>
			</div>
		</div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Selection</h2>
	<div class="sheet-examples">
		<div class="window">
			<div class="window-panels">
				<main class="panel">
					<header class="navigation-header navigation-header--detail"><div class="navigation-header-row"><button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="#back" /></svg></button><h3 class="navigation-header-title">Stanford Encyclopedia of Philosophy</h3></div></header><div class="toolbar toolbar--selection"><span>2 selected</span><div class="toolbar-end"><button class="button button--small" type="button">Mark as read</button><button class="button button--small" type="button">Save for later</button><button class="button button--small" type="button">Delete</button></div></div>
					<div class="panel-body panel-body--flush"><table class="table"><thead><tr><th class="table-select" scope="col"><input class="checkbox" type="checkbox" aria-label="Select all entries"></th><th scope="col">Title</th><th scope="col">Authors</th><th class="table-end" scope="col">Date</th></tr></thead><tbody><tr><td class="table-select"><input class="checkbox" type="checkbox" aria-label="Select Existentialism"></td><td class="table-title">Existentialism</td><td>Kevin Aho</td><td class="table-end">Dec 15, 2026</td></tr><tr aria-selected="true"><td class="table-select"><input class="checkbox" type="checkbox" aria-label="Select Jean-Paul Sartre" checked></td><td class="table-title">Jean-Paul Sartre</td><td>Jack Reynolds, Pierre-Jean Renaudie</td><td class="table-end">Jul 10, 2026</td></tr><tr aria-selected="true"><td class="table-select"><input class="checkbox" type="checkbox" aria-label="Select Friedrich Nietzsche" checked></td><td class="table-title">Friedrich Nietzsche</td><td>R. Lanier Anderson</td><td class="table-end">Jun 25, 2026</td></tr><tr><td class="table-select"><input class="checkbox" type="checkbox" aria-label="Select Georg Wilhelm Friedrich Hegel"></td><td class="table-title">Georg Wilhelm Friedrich Hegel</td><td>Paul Redding</td><td class="table-end">Sep 19, 2025</td></tr><tr><td class="table-select"><input class="checkbox" type="checkbox" aria-label="Select Karl Marx"></td><td class="table-title">Karl Marx</td><td>Jonathan Wolff, David Leopold</td><td class="table-end">Mar 27, 2025</td></tr></tbody></table></div>
				</main>
			</div>
		</div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Row actions</h2>
	<div class="sheet-examples">
		<div class="window">
			<div class="window-panels">
				<main class="panel">
					<header class="navigation-header"><div class="navigation-header-row"><h3 class="navigation-header-title">Unread</h3></div></header>
					<div class="panel-body panel-body--flush"><ul class="list"><li class="list-item" data-unread><div class="list-body"><span class="list-title">Existentialism</span><span class="list-detail">Kevin Aho</span></div><span class="list-meta">Dec 15, 2026</span><button class="button button--icon button--bare button--small list-action" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button></li><li class="list-item" data-unread><div class="list-body"><span class="list-title">Jean-Paul Sartre</span><span class="list-detail">Jack Reynolds, Pierre-Jean Renaudie</span></div><span class="list-meta">Jul 10, 2026</span><button class="button button--icon button--bare button--small list-action" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button><div class="menu sheet-menu" role="menu" aria-label="Entry actions"><button class="menu-item" type="button" role="menuitem">Mark as read</button><button class="menu-item" type="button" role="menuitem">Save for later</button><button class="menu-item" type="button" role="menuitem">Copy link</button><hr class="menu-separator"><button class="menu-item menu-item--danger" type="button" role="menuitem">Delete entry</button></div></li><li class="list-item" data-unread><div class="list-body"><span class="list-title">Friedrich Nietzsche</span><span class="list-detail">R. Lanier Anderson</span></div><span class="list-meta">Jun 25, 2026</span><button class="button button--icon button--bare button--small list-action" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button></li><li class="list-item"><div class="list-body"><span class="list-title">Georg Wilhelm Friedrich Hegel</span><span class="list-detail">Paul Redding</span></div><span class="list-meta">Sep 19, 2025</span><button class="button button--icon button--bare button--small list-action" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button></li><li class="list-item"><div class="list-body"><span class="list-title">Karl Marx</span><span class="list-detail">Jonathan Wolff, David Leopold</span></div><span class="list-meta">Mar 27, 2025</span><button class="button button--icon button--bare button--small list-action" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button></li></ul></div>
				</main>
			</div>
		</div>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Editing</h2>
	<div class="sheet-examples">
		<div class="window">
			<div class="window-panels">
				<main class="panel">
					<header class="navigation-header"><div class="navigation-header-row"><h3 class="navigation-header-title">Feeds</h3><div class="navigation-header-actions"><button class="button button--primary" type="button">Done</button></div></div></header>
					<div class="panel-body panel-body--flush"><ul class="list"><li class="list-item"><button class="button button--icon button--bare button--small" type="button" aria-label="Move Stanford Encyclopedia of Philosophy"><svg class="icon" aria-hidden="true"><use href="#grip" /></svg></button><div class="list-body"><span class="list-title">Stanford Encyclopedia of Philosophy</span><span class="list-detail">412 entries</span></div><button class="button button--icon button--bare button--small" type="button" aria-label="Remove Stanford Encyclopedia of Philosophy"><svg class="icon" aria-hidden="true"><use href="#remove" /></svg></button></li><li class="list-item"><button class="button button--icon button--bare button--small" type="button" aria-label="Move Aeon Essays"><svg class="icon" aria-hidden="true"><use href="#grip" /></svg></button><div class="list-body"><span class="list-title">Aeon Essays</span><span class="list-detail">88 entries</span></div><button class="button button--icon button--bare button--small" type="button" aria-label="Remove Aeon Essays"><svg class="icon" aria-hidden="true"><use href="#remove" /></svg></button></li><li class="list-item"><button class="button button--icon button--bare button--small" type="button" aria-label="Move The Point"><svg class="icon" aria-hidden="true"><use href="#grip" /></svg></button><div class="list-body"><span class="list-title">The Point</span><span class="list-detail">35 entries</span></div><button class="button button--icon button--bare button--small" type="button" aria-label="Remove The Point"><svg class="icon" aria-hidden="true"><use href="#remove" /></svg></button></li><li class="list-item"><button class="button button--icon button--bare button--small" type="button" aria-label="Move Notre Dame Philosophical Reviews"><svg class="icon" aria-hidden="true"><use href="#grip" /></svg></button><div class="list-body"><span class="list-title">Notre Dame Philosophical Reviews</span><span class="list-detail">1,204 entries</span></div><button class="button button--icon button--bare button--small" type="button" aria-label="Remove Notre Dame Philosophical Reviews"><svg class="icon" aria-hidden="true"><use href="#remove" /></svg></button></li><li class="list-item"><button class="button button--icon button--bare button--small" type="button" aria-label="Move Daily Nous"><svg class="icon" aria-hidden="true"><use href="#grip" /></svg></button><div class="list-body"><span class="list-title">Daily Nous</span><span class="list-detail">96 entries</span></div><button class="button button--icon button--bare button--small" type="button" aria-label="Remove Daily Nous"><svg class="icon" aria-hidden="true"><use href="#remove" /></svg></button></li></ul></div>
				</main>
			</div>
		</div>
	</div>
</section>
