+++
title = "Forms"
summary = "Forms are composed of fields and actions that change objects' state."
order = 4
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
		display: flex;
		flex-direction: column;
		margin-block-start: var(--space-3);
		overflow: hidden;

		padding: var(--space-7);

		border: var(--rule-1) solid var(--color-rule);

		background-color: var(--color-canvas);

		& > .frame {
			max-inline-size: 40rem;
		}
	}

	.sheet-examples--phone {
		inline-size: 24rem;
	}
</style>

<section class="sheet-section">
	<h2 class="sheet-heading">Form</h2>
	<div class="sheet-examples">
		<form class="frame">
			<header class="frame-header"><h3 class="frame-title">Feed</h3></header>
			<div>
				<div class="form-row"><label class="form-label" for="form-name">Name</label><div class="form-body"><input class="field" id="form-name" type="text" value="Stanford Encyclopedia of Philosophy"></div></div>
				<div class="form-row"><label class="form-label" for="form-address">Address</label><div class="form-body"><input class="field" id="form-address" type="url" value="https://plato.stanford.edu/rss/sep.xml" aria-describedby="form-address-note"><p class="form-note" id="form-address-note">Refreshed Dec 18, 2026</p></div></div>
				<div class="form-row"><label class="form-label" for="form-folder">Folder</label><div class="form-body"><select class="field" id="form-folder"><option>Philosophy</option><option>Essays</option><option>Reviews</option></select></div></div>
				<div class="form-row"><span class="form-label">Entries</span><div class="form-body"><label class="form-option"><input class="checkbox" type="checkbox" checked>Mark as read when opened</label><label class="form-option"><input class="checkbox" type="checkbox">Hide read entries</label></div></div>
			</div>
			<header class="frame-header"><h3 class="frame-title">Notes</h3></header>
			<div class="frame-body"><textarea class="field" aria-label="Notes">Read alongside the Sartre entry.</textarea></div>
			<footer class="frame-footer"><button class="button" type="button">Cancel</button><button class="button button--primary" type="submit">Save</button></footer>
		</form>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Error</h2>
	<div class="sheet-examples">
		<form class="frame">
			<header class="frame-header"><h3 class="frame-title">Feed</h3></header>
			<div>
				<div class="form-row"><label class="form-label" for="error-name">Name</label><div class="form-body"><input class="field" id="error-name" type="text" value="Stanford Encyclopedia of Philosophy"></div></div>
				<div class="form-row"><label class="form-label" for="error-address">Address</label><div class="form-body"><input class="field" id="error-address" type="url" value="plato.stanford.edu/rss" aria-invalid="true" aria-describedby="error-address-error"><p class="form-error" id="error-address-error">Enter a full address starting with https://</p></div></div>
				<div class="form-row"><label class="form-label" for="error-folder">Folder</label><div class="form-body"><select class="field" id="error-folder"><option>Philosophy</option><option>Essays</option><option>Reviews</option></select></div></div>
				<div class="form-row"><span class="form-label">Entries</span><div class="form-body"><label class="form-option"><input class="checkbox" type="checkbox" checked>Mark as read when opened</label><label class="form-option"><input class="checkbox" type="checkbox">Hide read entries</label></div></div>
			</div>
			<header class="frame-header"><h3 class="frame-title">Notes</h3></header>
			<div class="frame-body"><textarea class="field" aria-label="Notes">Read alongside the Sartre entry.</textarea></div>
			<footer class="frame-footer"><button class="button" type="button">Cancel</button><button class="button button--primary" type="submit">Save</button></footer>
		</form>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Narrow form</h2>
	<div class="sheet-examples sheet-examples--phone">
		<form class="frame">
			<header class="frame-header"><h3 class="frame-title">Feed</h3></header>
			<div>
				<div class="form-row"><label class="form-label" for="narrow-name">Name</label><div class="form-body"><input class="field" id="narrow-name" type="text" value="Stanford Encyclopedia of Philosophy"></div></div>
				<div class="form-row"><label class="form-label" for="narrow-address">Address</label><div class="form-body"><input class="field" id="narrow-address" type="url" value="https://plato.stanford.edu/rss/sep.xml" aria-describedby="narrow-address-note"><p class="form-note" id="narrow-address-note">Refreshed Dec 18, 2026</p></div></div>
				<div class="form-row"><label class="form-label" for="narrow-folder">Folder</label><div class="form-body"><select class="field" id="narrow-folder"><option>Philosophy</option><option>Essays</option><option>Reviews</option></select></div></div>
				<div class="form-row"><span class="form-label">Entries</span><div class="form-body"><label class="form-option"><input class="checkbox" type="checkbox" checked>Mark as read when opened</label><label class="form-option"><input class="checkbox" type="checkbox">Hide read entries</label></div></div>
			</div>
			<header class="frame-header"><h3 class="frame-title">Notes</h3></header>
			<div class="frame-body"><textarea class="field" aria-label="Notes">Read alongside the Sartre entry.</textarea></div>
			<footer class="frame-footer"><button class="button" type="button">Cancel</button><button class="button button--primary" type="submit">Save</button></footer>
		</form>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Immediate actions</h2>
	<div class="sheet-examples">
		<form class="frame">
			<header class="frame-header"><h3 class="frame-title">Account</h3></header>
			<div><div class="form-row"><span class="form-label">Signed in as</span><div class="form-body"><p>Alice B.</p></div></div></div>
			<header class="frame-header"><h3 class="frame-title">Access</h3></header>
			<div><div class="form-row"><span class="form-label">Another device</span><div class="form-body"><p>Sign in as Alice B.</p><p class="form-note">Expires in 24 hours</p></div><button class="button button--small" type="button">Create link</button></div><div class="form-row"><span class="form-label">Recovery code</span><div class="form-body"><p>Created Dec 8, 2026</p></div><button class="button button--small" type="button">Replace</button></div></div>
			<header class="frame-header"><h3 class="frame-title">Session</h3></header>
			<div><div class="form-row"><span class="form-label">This browser</span><div class="form-body"><p>Active</p></div><button class="button button--small" type="button">Sign out</button></div></div>
			<header class="frame-header"><h3 class="frame-title">Reading</h3></header>
			<div><div class="form-row"><span class="form-label">Refresh</span><div class="form-body"><p>Every hour</p></div><button class="button button--small" type="button">Change</button></div><div class="form-row"><span class="form-label">Links</span><div class="form-body"><label class="form-option"><input class="checkbox" type="checkbox" checked><span>Open originals in a new tab</span><span class="form-note">Otherwise entries open here.</span></label></div></div></div>
			<footer class="frame-footer"><button class="button button--primary" type="submit">Save</button></footer>
		</form>
	</div>
</section>
<section class="sheet-section">
	<h2 class="sheet-heading">Editing a value</h2>
	<div class="sheet-examples">
		<form class="frame">
			<header class="frame-header"><h3 class="frame-title">Reading</h3></header>
			<div><div class="form-row form-row--stacked"><label class="form-label" for="edit-refresh">Refresh</label><div class="form-body"><select class="field" id="edit-refresh"><option>Every 15 minutes</option><option selected>Every hour</option><option>Every day</option></select></div></div></div>
			<footer class="frame-footer"><button class="button" type="button">Cancel</button><button class="button button--primary" type="submit">Save</button></footer>
		</form>
	</div>
</section>
