document.addEventListener("click", (event) => {
	let button = event.target.closest(".demo .button-group-item")

	if (button !== null) {
		let demo = button.closest(".demo")
		let iframe = demo.querySelector(".demo-window")

		for (let sibling of demo.querySelectorAll(".button-group-item")) {
			sibling.setAttribute("aria-pressed", String(sibling === button))
		}
		iframe.classList.toggle("demo-window--phone", button.value === "phone")
	}
})
