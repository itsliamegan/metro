+++
title = "List"
summary = "Lists display rows of items that have irregular data or are fairly self-contained."
order = 7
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

<svg width="0" height="0" style="position: absolute" aria-hidden="true">
	<symbol id="overflow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></symbol>
</svg>
<section class="sheet-section">
	<h2 class="sheet-heading">Default</h2>
	<div class="sheet-examples">
		<section class="frame">
			<header class="frame-header">
				<h3 class="frame-title">Entries</h3>
			</header>
			<ul class="list">
			<li class="list-item" aria-current="true">
				<div class="list-body"><span class="list-title">Existentialism</span></div>
				<span class="list-meta">Dec 15, 2026</span>
				<button class="button button--icon button--bare button--small list-action" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button>
			</li>
			<li class="list-item" data-unread>
				<div class="list-body"><span class="list-title">Jean-Paul Sartre</span></div>
				<span class="list-meta">Jul 10, 2026</span>
				<button class="button button--icon button--bare button--small list-action" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button>
			</li>
			<li class="list-item" data-unread>
				<div class="list-body"><span class="list-title">Friedrich Nietzsche</span></div>
				<span class="list-meta">Jun 25, 2026</span>
				<button class="button button--icon button--bare button--small list-action" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button>
			</li>
			<li class="list-item">
				<div class="list-body"><span class="list-title">Georg Wilhelm Friedrich Hegel</span></div>
				<span class="list-meta">Sep 19, 2025</span>
				<button class="button button--icon button--bare button--small list-action" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button>
			</li>
			<li class="list-item">
				<div class="list-body"><span class="list-title">Karl Marx</span></div>
				<span class="list-meta">Mar 27, 2025</span>
				<button class="button button--icon button--bare button--small list-action" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="#overflow" /></svg></button>
			</li>
			</ul>
		</section>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Selectable</h2>
	<div class="sheet-examples">
		<section class="frame">
			<header class="frame-header">
				<h3 class="frame-title">Entries</h3>
			</header>
			<div class="list" role="listbox" aria-label="Entries" aria-multiselectable="true" tabindex="0">
				<div class="list-item" role="option" tabindex="-1">
					<div class="list-body"><span class="list-title">Martin Heidegger</span></div>
					<span class="list-meta">Jan 31, 2025</span>
				</div>
				<div class="list-item" role="option" tabindex="-1" aria-selected="true">
					<div class="list-body"><span class="list-title">Hegel’s Aesthetics</span></div>
					<span class="list-meta">Apr 3, 2024</span>
				</div>
				<div class="list-item" role="option" tabindex="-1" aria-selected="true">
					<div class="list-body"><span class="list-title">Critical Theory (Frankfurt School)</span></div>
					<span class="list-meta">Dec 12, 2023</span>
				</div>
				<div class="list-item" role="option" tabindex="-1">
					<div class="list-body"><span class="list-title">Maurice Merleau-Ponty</span></div>
					<span class="list-meta">Sep 28, 2023</span>
				</div>
			</div>
		</section>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Detail</h2>
	<div class="sheet-examples">
		<section class="frame">
			<header class="frame-header">
				<h3 class="frame-title">Entries</h3>
			</header>
			<ul class="list">
			<li class="list-item" data-unread>
				<div class="list-body">
					<span class="list-title">Jean-Paul Sartre</span>
					<span class="list-detail">Jack Reynolds and Pierre-Jean Renaudie</span>
				</div>
				<span class="list-meta">Jul 10, 2026</span>
			</li>
			<li class="list-item">
				<div class="list-body">
					<span class="list-title">Simone de Beauvoir</span>
					<span class="list-detail">Debra Bergoffen and Megan Burke</span>
				</div>
				<span class="list-meta">Jan 11, 2023</span>
			</li>
			<li class="list-item">
				<div class="list-body">
					<span class="list-title">Albert Camus</span>
					<span class="list-detail">Ronald Aronson</span>
				</div>
				<span class="list-meta">Dec 13, 2021</span>
			</li>
			<li class="list-item">
				<div class="list-body">
					<span class="list-title">Maurice Merleau-Ponty</span>
					<span class="list-detail">Ted Toadvine</span>
				</div>
				<span class="list-meta">Sep 28, 2023</span>
			</li>
			</ul>
		</section>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Groups</h2>
	<div class="sheet-examples">
		<section class="frame">
			<header class="frame-header">
				<h3 class="frame-title">Entries</h3>
			</header>
			<h4 class="list-heading">This week</h4>
			<ul class="list">
			<li class="list-item" data-unread>
				<div class="list-body">
					<span class="list-title">Existentialism</span>
					<span class="list-detail">Kevin Aho</span>
				</div>
				<span class="list-meta">Dec 15, 2026</span>
			</li>
			</ul>
			<h4 class="list-heading">This year</h4>
			<ul class="list">
			<li class="list-item" data-unread>
				<div class="list-body">
					<span class="list-title">Jean-Paul Sartre</span>
					<span class="list-detail">Jack Reynolds and Pierre-Jean Renaudie</span>
				</div>
				<span class="list-meta">Jul 10, 2026</span>
			</li>
			<li class="list-item">
				<div class="list-body">
					<span class="list-title">Friedrich Nietzsche</span>
					<span class="list-detail">R. Lanier Anderson</span>
				</div>
				<span class="list-meta">Jun 25, 2026</span>
			</li>
			</ul>
			<h4 class="list-heading">2025</h4>
			<ul class="list">
			<li class="list-item">
				<div class="list-body">
					<span class="list-title">Georg Wilhelm Friedrich Hegel</span>
					<span class="list-detail">Paul Redding</span>
				</div>
				<span class="list-meta">Sep 19, 2025</span>
			</li>
			<li class="list-item">
				<div class="list-body">
					<span class="list-title">Karl Marx</span>
					<span class="list-detail">Jonathan Wolff and David Leopold</span>
				</div>
				<span class="list-meta">Mar 27, 2025</span>
			</li>
			<li class="list-item">
				<div class="list-body">
					<span class="list-title">Martin Heidegger</span>
					<span class="list-detail">Mark Wrathall</span>
				</div>
				<span class="list-meta">Jan 31, 2025</span>
			</li>
			</ul>
		</section>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Collapsible groups</h2>
	<div class="sheet-examples">
		<section class="frame">
			<details class="list-group" open>
				<summary class="list-heading">This year</summary>
				<ul class="list">
				<li class="list-item">
					<div class="list-body"><span class="list-title">Jean-Paul Sartre</span></div>
					<span class="list-meta">Jul 10, 2026</span>
				</li>
				<li class="list-item">
					<div class="list-body"><span class="list-title">Friedrich Nietzsche</span></div>
					<span class="list-meta">Jun 25, 2026</span>
				</li>
				</ul>
			</details>
			<details class="list-group">
				<summary class="list-heading">2025</summary>
				<ul class="list">
				<li class="list-item">
					<div class="list-body"><span class="list-title">Karl Marx</span></div>
					<span class="list-meta">Mar 27, 2025</span>
				</li>
				</ul>
			</details>
			<details class="list-group" open>
				<summary class="list-heading">2024<button class="button button--small" type="button">Mark as read</button></summary>
				<ul class="list">
				<li class="list-item">
					<div class="list-body"><span class="list-title">Hegel’s Aesthetics</span></div>
					<span class="list-meta">Apr 3, 2024</span>
				</li>
				</ul>
			</details>
		</section>
	</div>
</section>
