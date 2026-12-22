+++
title = "Button"
summary = "Buttons perform an action."
order = 2
+++

<section class="example">
	<h2 class="example-title">Variants</h2>
	<div class="example-preview">
		<button class="button" type="button">Mark as read</button>
		<button class="button" type="button"><svg class="icon" aria-hidden="true"><use href="/icons/refresh.svg#icon" /></svg>Refresh</button>
		<button class="button button--primary" type="button">New</button>
		<button class="button button--action" type="button">Save</button>
		<button class="button button--danger" type="button">Unsubscribe</button>
	</div>
</section>
<section class="example">
	<h2 class="example-title">Small</h2>
	<div class="example-preview">
		<button class="button button--small" type="button">Edit</button>
		<button class="button button--small" type="button"><svg class="icon" aria-hidden="true"><use href="/icons/refresh.svg#icon" /></svg>Refresh</button>
		<button class="button button--small button--primary" type="button">Subscribe</button>
	</div>
</section>
<section class="example">
	<h2 class="example-title">Disabled</h2>
	<div class="example-preview">
		<button class="button" type="button" disabled>Mark as read</button>
		<button class="button" type="button" disabled><svg class="icon" aria-hidden="true"><use href="/icons/refresh.svg#icon" /></svg>Refresh</button>
		<button class="button button--primary" type="button" disabled>New</button>
		<button class="button button--action" type="button" disabled>Save</button>
		<button class="button button--danger" type="button" disabled>Unsubscribe</button>
	</div>
</section>
<section class="example">
	<h2 class="example-title">Group</h2>
	<div class="example-preview">
		<div class="button-group">
			<button class="button button-group-item" type="button">Newer</button>
			<button class="button button-group-item" type="button">Older</button>
		</div>
		<div class="button-group">
			<button class="button button--small button-group-item" type="button" aria-pressed="true">All</button>
			<button class="button button--small button-group-item" type="button" aria-pressed="false">Unread</button>
		</div>
	</div>
</section>
<section class="example">
	<h2 class="example-title">Icon</h2>
	<div class="example-preview">
		<button class="button button--icon" type="button" aria-label="Refresh"><svg class="icon" aria-hidden="true"><use href="/icons/refresh.svg#icon" /></svg></button>
		<button class="button button--icon button--primary" type="button" aria-label="Save offline"><svg class="icon" aria-hidden="true"><use href="/icons/download.svg#icon" /></svg></button>
		<button class="button button--icon" type="button" aria-label="Archive"><svg class="icon" aria-hidden="true"><use href="/icons/archive.svg#icon" /></svg></button>
		<button class="button button--icon button--small" type="button" aria-label="Remove from Saved"><svg class="icon" aria-hidden="true"><use href="/icons/remove.svg#icon" /></svg></button>
		<button class="button button--icon" type="button" aria-label="Save offline" disabled><svg class="icon" aria-hidden="true"><use href="/icons/download.svg#icon" /></svg></button>
	</div>
	<div class="example-preview">
		<button class="button button--icon button--bare" type="button" aria-label="Back to Entries"><svg class="icon" aria-hidden="true"><use href="/icons/back.svg#icon" /></svg></button>
		<button class="button button--icon button--bare" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="/icons/overflow.svg#icon" /></svg></button>
		<button class="button button--icon button--bare button--small" type="button" aria-label="Entry actions"><svg class="icon" aria-hidden="true"><use href="/icons/overflow.svg#icon" /></svg></button>
	</div>
</section>
