+++
title = "Table"
summary = "Tables display rows of items that have columnar data or are frequently compared."
order = 8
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

<section class="sheet-section">
	<h2 class="sheet-heading">Default</h2>
	<div class="sheet-examples">
		<section class="frame">
			<header class="frame-header">
				<h3 class="frame-title">Entries</h3>
			</header>
			<table class="table">
				<thead>
					<tr>
						<th scope="col">Title</th>
						<th scope="col">Authors</th>
						<th scope="col">Kind</th>
						<th class="table-end" scope="col">Date</th>
					</tr>
				</thead>
				<tbody>
					<tr aria-current="true">
						<td class="table-title">Existentialism</td>
						<td>Kevin Aho</td>
						<td><span class="chip">Revised</span></td>
						<td class="table-end">Dec 15, 2026</td>
					</tr>
					<tr data-unread>
						<td class="table-title">Jean-Paul Sartre</td>
						<td>Jack Reynolds and Pierre-Jean Renaudie</td>
						<td><span class="chip">Revised</span></td>
						<td class="table-end">Jul 10, 2026</td>
					</tr>
					<tr data-unread>
						<td class="table-title">Friedrich Nietzsche</td>
						<td>R. Lanier Anderson</td>
						<td><span class="chip">Revised</span></td>
						<td class="table-end">Jun 25, 2026</td>
					</tr>
					<tr>
						<td class="table-title">Georg Wilhelm Friedrich Hegel</td>
						<td>Paul Redding</td>
						<td><span class="chip">Revised</span></td>
						<td class="table-end">Sep 19, 2025</td>
					</tr>
					<tr>
						<td class="table-title">Karl Marx</td>
						<td>Jonathan Wolff and David Leopold</td>
						<td><span class="chip">Revised</span></td>
						<td class="table-end">Mar 27, 2025</td>
					</tr>
					<tr>
						<td class="table-title">Martin Heidegger</td>
						<td>Mark Wrathall</td>
						<td><span class="chip">New</span></td>
						<td class="table-end">Jan 31, 2025</td>
					</tr>
				</tbody>
			</table>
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
			<table class="table">
				<thead>
					<tr>
						<th class="table-select" scope="col"><input class="checkbox" type="checkbox" id="select-all" aria-label="Select all entries"></th>
						<th scope="col">Title</th>
						<th scope="col">Authors</th>
						<th scope="col">Kind</th>
						<th class="table-end" scope="col">Date</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td class="table-select"><input class="checkbox" type="checkbox" aria-label="Select Friedrich Nietzsche"></td>
						<td class="table-title">Friedrich Nietzsche</td>
						<td>R. Lanier Anderson</td>
						<td><span class="chip">Revised</span></td>
						<td class="table-end">Jun 25, 2026</td>
					</tr>
					<tr aria-selected="true">
						<td class="table-select"><input class="checkbox" type="checkbox" aria-label="Select Georg Wilhelm Friedrich Hegel" checked></td>
						<td class="table-title">Georg Wilhelm Friedrich Hegel</td>
						<td>Paul Redding</td>
						<td><span class="chip">Revised</span></td>
						<td class="table-end">Sep 19, 2025</td>
					</tr>
					<tr aria-selected="true">
						<td class="table-select"><input class="checkbox" type="checkbox" aria-label="Select Karl Marx" checked></td>
						<td class="table-title">Karl Marx</td>
						<td>Jonathan Wolff and David Leopold</td>
						<td><span class="chip">Revised</span></td>
						<td class="table-end">Mar 27, 2025</td>
					</tr>
					<tr>
						<td class="table-select"><input class="checkbox" type="checkbox" aria-label="Select Martin Heidegger"></td>
						<td class="table-title">Martin Heidegger</td>
						<td>Mark Wrathall</td>
						<td><span class="chip">New</span></td>
						<td class="table-end">Jan 31, 2025</td>
					</tr>
				</tbody>
			</table>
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
			<table class="table">
				<thead>
					<tr>
						<th scope="col">Title</th>
						<th scope="col">Authors</th>
						<th scope="col">Kind</th>
						<th class="table-end" scope="col">Date</th>
					</tr>
				</thead>
				<tbody>
					<tr class="table-heading">
						<th colspan="4" scope="colgroup">This week</th>
					</tr>
					<tr aria-current="true">
						<td class="table-title">Existentialism</td>
						<td>Kevin Aho</td>
						<td><span class="chip">Revised</span></td>
						<td class="table-end">Dec 15, 2026</td>
					</tr>
				</tbody>
				<tbody>
					<tr class="table-heading">
						<th colspan="4" scope="colgroup">This year</th>
					</tr>
					<tr data-unread>
						<td class="table-title">Jean-Paul Sartre</td>
						<td>Jack Reynolds and Pierre-Jean Renaudie</td>
						<td><span class="chip">Revised</span></td>
						<td class="table-end">Jul 10, 2026</td>
					</tr>
					<tr data-unread>
						<td class="table-title">Friedrich Nietzsche</td>
						<td>R. Lanier Anderson</td>
						<td><span class="chip">Revised</span></td>
						<td class="table-end">Jun 25, 2026</td>
					</tr>
				</tbody>
				<tbody>
					<tr class="table-heading">
						<th colspan="4" scope="colgroup">2025</th>
					</tr>
					<tr>
						<td class="table-title">Georg Wilhelm Friedrich Hegel</td>
						<td>Paul Redding</td>
						<td><span class="chip">Revised</span></td>
						<td class="table-end">Sep 19, 2025</td>
					</tr>
					<tr>
						<td class="table-title">Karl Marx</td>
						<td>Jonathan Wolff and David Leopold</td>
						<td><span class="chip">Revised</span></td>
						<td class="table-end">Mar 27, 2025</td>
					</tr>
					<tr>
						<td class="table-title">Martin Heidegger</td>
						<td>Mark Wrathall</td>
						<td><span class="chip">New</span></td>
						<td class="table-end">Jan 31, 2025</td>
					</tr>
				</tbody>
			</table>
		</section>
	</div>
</section>

<script>
	document.getElementById("select-all").indeterminate = true;
</script>
