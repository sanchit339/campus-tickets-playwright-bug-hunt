// Your tests go in this file. Start each test name with the rule it checks, like "R2: ...".
// Copy the shape of tests/example.spec.js: go to the page, do what a user would do, then check the result.
const { test, expect } = require("@playwright/test");

test("R2: three tickets to Indie Night have $7.50 in service fees", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buy: Indie Night at The Commons" }).click();
  await page.getByLabel("Number of tickets").fill("3");
  await expect(page.getByTestId("fees")).toHaveText("$7.50");
});

test("R1: seven tickets shows the quantity limit error", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buy: Indie Night at The Commons" }).click();
  await page.getByLabel("Number of tickets").fill("7");
  await expect(page.getByTestId("quantity-error")).toHaveText("Choose between 1 and 6 tickets");
});

test("R1: seven tickets disables Checkout", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buy: Indie Night at The Commons" }).click();
  await page.getByLabel("Number of tickets").fill("7");
  await expect(page.getByRole("button", { name: "Checkout" })).toBeDisabled();
});

test("R1: six tickets is allowed and Checkout stays enabled", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buy: Indie Night at The Commons" }).click();
  await page.getByLabel("Number of tickets").fill("6");
  await expect(page.getByTestId("quantity-error")).toHaveText("");
  await expect(page.getByRole("button", { name: "Checkout" })).toBeEnabled();
});

test("R1: asking for more tickets than the seats left shows how many are left", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("seats-jazz")).toHaveText("5 seats left");
  await page.getByRole("button", { name: "Buy: Campus Jazz Ensemble" }).click();
  await page.getByLabel("Number of tickets").fill("6");
  await expect(page.getByTestId("quantity-error")).toHaveText("Only 5 seats left");
  await expect(page.getByRole("button", { name: "Checkout" })).toBeDisabled();
});

test("R3: STUDENT10 takes 10% off the ticket subtotal and not the fees", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buy: Indie Night at The Commons" }).click();
  await page.getByLabel("Number of tickets").fill("2");
  await page.getByLabel("Discount code").fill("STUDENT10");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByTestId("discount")).toHaveText("−$3.60");
});

test("R3: applying STUDENT10 a second time shows Code already applied and keeps the discount", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buy: Indie Night at The Commons" }).click();
  await page.getByLabel("Number of tickets").fill("2");
  await page.getByLabel("Discount code").fill("STUDENT10");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByTestId("discount")).toHaveText("−$3.60");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByTestId("code-message")).toHaveText("Code already applied");
  await expect(page.getByTestId("discount")).toHaveText("−$3.60");
});

test("R3: an unknown code shows Code not recognized", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buy: Indie Night at The Commons" }).click();
  await page.getByLabel("Discount code").fill("NOPE");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByTestId("code-message")).toHaveText("Code not recognized");
  await expect(page.getByTestId("discount")).toHaveText("$0.00");
});

test("R4: two Indie Night tickets with STUDENT10 total $37.40", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buy: Indie Night at The Commons" }).click();
  await page.getByLabel("Number of tickets").fill("2");
  await page.getByLabel("Discount code").fill("STUDENT10");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByTestId("subtotal")).toHaveText("$36.00");
  await expect(page.getByTestId("discount")).toHaveText("−$3.60");
  await expect(page.getByTestId("fees")).toHaveText("$5.00");
  await expect(page.getByTestId("total")).toHaveText("$37.40");
});

test("R5: a sold-out event shows Sold out and its Buy button is disabled", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("seats-fling")).toHaveText("Sold out");
  await expect(page.getByRole("button", { name: "Buy: Spring Fling Headliner" })).toBeDisabled();
});

test("R6: a valid email places the order", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buy: Indie Night at The Commons" }).click();
  await page.getByLabel("Email").fill("sam@campus.edu");
  await page.getByRole("button", { name: "Checkout" }).click();
  await expect(page.getByTestId("order-number")).toBeVisible();
});

test("R7: the confirmation shows the order number, event, quantity and total", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buy: Indie Night at The Commons" }).click();
  await page.getByLabel("Number of tickets").fill("2");
  await page.getByLabel("Email").fill("sam@campus.edu");
  await page.getByRole("button", { name: "Checkout" }).click();
  await expect(page.getByTestId("order-number")).toHaveText(/^TIX-/);
  await expect(page.getByTestId("confirmed-event")).toHaveText("Indie Night at The Commons");
  await expect(page.getByTestId("confirmed-quantity")).toHaveText("2");
  await expect(page.getByTestId("confirmed-total")).toHaveText("$41.00");
});

test("R7: seats left goes down by the quantity bought", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("seats-indie")).toHaveText("40 seats left");
  await page.getByRole("button", { name: "Buy: Indie Night at The Commons" }).click();
  await page.getByLabel("Number of tickets").fill("2");
  await page.getByLabel("Email").fill("sam@campus.edu");
  await page.getByRole("button", { name: "Checkout" }).click();
  await expect(page.getByTestId("order-number")).toHaveText(/^TIX-/);
  await page.getByRole("button", { name: "Back to events" }).click();
  await expect(page.getByTestId("seats-indie")).toHaveText("38 seats left");
});
