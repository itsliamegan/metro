+++
title = "Dialog"
summary = "Dialogs present a popup with actions."
order = 11
+++

<section class="example">
	<h2 class="example-title">Default</h2>
	<div class="example-preview example-preview--start">
		<dialog class="dialog" id="mark-read" aria-labelledby="mark-read-message" open>
			<p id="mark-read-message">Mark all entries as read?</p>
			<form class="dialog-actions" method="dialog">
				<button class="button" type="submit">Cancel</button>
				<button class="button button--primary" type="submit">Mark as read</button>
			</form>
		</dialog>
		<dialog class="dialog" id="unsubscribe" aria-labelledby="unsubscribe-message" open>
			<p id="unsubscribe-message">Unsubscribe from this feed?</p>
			<form class="dialog-actions" method="dialog">
				<button class="button" type="submit">Cancel</button>
				<button class="button button--danger" type="submit">Unsubscribe</button>
			</form>
		</dialog>
	</div>
</section>
<section class="example">
	<h2 class="example-title">Modal</h2>
	<div class="example-preview example-preview--start">
		<button class="button button--danger" type="button" commandfor="unsubscribe-modal" command="show-modal">Unsubscribe</button>
	</div>
	<dialog class="dialog" id="unsubscribe-modal" aria-labelledby="unsubscribe-modal-message">
		<p id="unsubscribe-modal-message">Unsubscribe from this feed?</p>
		<form class="dialog-actions" method="dialog">
			<button class="button" type="submit">Cancel</button>
			<button class="button button--danger" type="submit">Unsubscribe</button>
		</form>
	</dialog>
</section>
