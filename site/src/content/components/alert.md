+++
title = "Alert"
summary = "Alerts report changes in state or issues that need attention."
order = 6
+++

<section class="example">
	<h2 class="example-title">Variants</h2>
	<div class="example-preview example-preview--stack">
		<div class="alert" role="status">
			<p class="alert-message">Showing unread entries only.</p>
			<button class="button button--small" type="button">Show all</button>
		</div>
		<div class="alert alert--info" role="status">
			<p class="alert-message">Refreshing feeds.</p>
		</div>
		<div class="alert alert--success" role="status">
			<p class="alert-message">All entries are read.</p>
		</div>
		<div class="alert alert--warning" role="status">
			<p class="alert-message">This feed has moved.</p>
			<button class="button button--small" type="button">Update</button>
		</div>
		<div class="alert alert--danger" role="alert">
			<p class="alert-message">This feed couldn’t be refreshed.</p>
			<button class="button button--small" type="button">Try again</button>
		</div>
	</div>
</section>
