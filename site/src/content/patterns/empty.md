+++
title = "Empty states"
summary = "Empty and failure states are used when a page or list can't display its normal items."
order = 6
+++

<section class="example">
	<h2 class="example-title">Empty</h2>
	<div class="example-preview example-preview--bleed example-preview--canvas">
		<header class="navigation-header"><div class="navigation-header-row"><h3 class="navigation-header-title">Feeds</h3><div class="navigation-header-actions"><button class="button button--primary" type="button">Add feed</button></div></div></header><div class="panel-body panel-body--flush"><div class="empty"><h4 class="empty-title">No feeds yet</h4></div></div>
	</div>
</section>
<section class="example">
	<h2 class="example-title">Empty frame</h2>
	<div class="example-preview example-preview--bleed example-preview--canvas">
		<div class="panel-body"><section class="frame"><header class="frame-header"><h4 class="frame-title">Saved</h4></header><div class="empty"><h4 class="empty-title">Nothing saved</h4></div></section></div>
	</div>
</section>
<section class="example">
	<h2 class="example-title">No results</h2>
	<div class="example-preview example-preview--bleed example-preview--canvas">
		<header class="navigation-header navigation-header--detail"><div class="navigation-header-row"><button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="/icons/back.svg#icon" /></svg></button><h3 class="navigation-header-title">Stanford Encyclopedia of Philosophy</h3></div></header><div class="toolbar"><input class="field field--small" type="search" aria-label="Search entries" value="Kant"><div class="toolbar-end"><div class="button-group"><button class="button button--small button-group-item" type="button" aria-pressed="true">All</button><button class="button button--small button-group-item" type="button" aria-pressed="false">Unread</button></div></div></div><div class="panel-body panel-body--flush"><div class="empty"><h4 class="empty-title">No entries match “Kant”</h4></div></div>
	</div>
</section>
<section class="example">
	<h2 class="example-title">Filtered</h2>
	<div class="example-preview example-preview--bleed example-preview--canvas">
		<header class="navigation-header navigation-header--detail"><div class="navigation-header-row"><button class="button button--icon button--bare" type="button" aria-label="Back"><svg class="icon" aria-hidden="true"><use href="/icons/back.svg#icon" /></svg></button><h3 class="navigation-header-title">Stanford Encyclopedia of Philosophy</h3></div></header><div class="toolbar"><input class="field field--small" type="search" aria-label="Search entries" placeholder="Search"><div class="toolbar-end"><div class="button-group"><button class="button button--small button-group-item" type="button" aria-pressed="false">All</button><button class="button button--small button-group-item" type="button" aria-pressed="true">Unread</button></div></div></div><div class="panel-body panel-body--flush"><div class="empty"><h4 class="empty-title">No unread entries</h4></div></div>
	</div>
</section>
<section class="example">
	<h2 class="example-title">Failed</h2>
	<div class="example-preview example-preview--bleed example-preview--canvas">
		<header class="navigation-header"><div class="navigation-header-row"><h3 class="navigation-header-title">Unread</h3><div class="navigation-header-actions"><button class="button button--icon button--bare" type="button" aria-label="Refresh"><svg class="icon" aria-hidden="true"><use href="/icons/refresh.svg#icon" /></svg></button></div></div></header><div class="panel-body panel-body--flush"><div class="empty empty--failed"><h4 class="empty-title">Couldn’t reach the server</h4></div></div>
	</div>
</section>
