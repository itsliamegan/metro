import { join } from "node:path"
import { pathToFileURL } from "node:url"
import { firefox } from "playwright"

const SOURCE = join(import.meta.dirname, "preview.html")
const IMAGE = join(import.meta.dirname, "../src/static/preview.png")

let browser = await firefox.launch()

try {
	let page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
	await page.goto(pathToFileURL(SOURCE).href)
	await page.evaluate(() => document.fonts.ready)
	await page.screenshot({ path: IMAGE })
} finally {
	await browser.close()
}
