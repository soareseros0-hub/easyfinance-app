from playwright.sync_api import sync_playwright
import os


def test_pages():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1280, "height": 800})

        pages = [
            ("/", "LandingPage"),
            ("/login", "Login"),
            ("/features", "Features"),
            ("/pricing", "Pricing"),
            ("/security", "Security"),
        ]

        for path, name in pages:
            print(f"Testing: {path}")
            page.goto(f"http://localhost:5173{path}")
            page.wait_for_load_state("networkidle")
            page.screenshot(path=f"/tmp/{name}.png", full_page=True)
            print(f"  -> Screenshot saved: {name}.png")

        browser.close()
        print("Done!")


if __name__ == "__main__":
    test_pages()
