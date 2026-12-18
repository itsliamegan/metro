+++
title = "Frame"
summary = "Frames contain the main and secondary content of a page."
order = 9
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
				<h3 class="frame-title">Notes</h3>
			</header>
			<div class="frame-body">
				<p>Read alongside the Sartre entry.</p>
			</div>
		</section>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Header actions</h2>
	<div class="sheet-examples">
		<section class="frame">
			<header class="frame-header">
				<h3 class="frame-title">Notes</h3>
				<button class="button button--small" type="button">Edit</button>
			</header>
			<div class="frame-body">
				<p>Read alongside the Sartre entry.</p>
			</div>
		</section>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Sections</h2>
	<div class="sheet-examples">
		<section class="frame">
			<header class="frame-header">
				<h3 class="frame-title">Notes</h3>
			</header>
			<div class="frame-body">
				<p>Read alongside the Sartre entry.</p>
			</div>
			<header class="frame-header">
				<h3 class="frame-title">Feed</h3>
				<button class="button button--small" type="button">Edit</button>
			</header>
			<div class="frame-body">
				<p>Stanford Encyclopedia of Philosophy</p>
			</div>
		</section>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Footer</h2>
	<div class="sheet-examples">
		<section class="frame">
			<header class="frame-header">
				<h3 class="frame-title">Notes</h3>
			</header>
			<div class="frame-body">
				<textarea class="field" aria-label="Notes">Read alongside the Sartre entry.</textarea>
			</div>
			<footer class="frame-footer">
				<button class="button" type="button">Cancel</button>
				<button class="button button--primary" type="button">Save</button>
			</footer>
		</section>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Collapsible</h2>
	<div class="sheet-examples">
		<details class="frame">
			<summary class="frame-header">
				<h3 class="frame-title">Read</h3>
			</summary>
			<div class="frame-body">
				<p>Phenomenology</p>
			</div>
		</details>
		<details class="frame" open>
			<summary class="frame-header">
				<h3 class="frame-title">Read</h3>
			</summary>
			<div class="frame-body">
				<p>Phenomenology</p>
			</div>
		</details>
		<details class="frame" open>
			<summary class="frame-header">
				<h3 class="frame-title">Notes</h3>
				<button class="button button--small" type="button">Edit</button>
			</summary>
			<div class="frame-body">
				<p>Read alongside the Sartre entry.</p>
			</div>
		</details>
	</div>
</section>
