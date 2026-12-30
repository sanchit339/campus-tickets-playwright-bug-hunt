# Campus Tickets bug hunt: Playwright tests

My Playwright test suite for the Handshake Learn mission "Browser Testing: Write Playwright Tests That Catch Bugs".

Campus Tickets is a small ticket app with five hidden bugs. I wrote tests from the rules in [SPEC.md](SPEC.md), and the starter's bug bounty scored the suite at **5 of 5 bugs caught, 0 broken tests** (14 tests, including the starter's R6 example).

- `tests/my-tests.spec.js`: my tests
- `tests/example.spec.js`: the starter's R6 example
- `docs/`: the published bug bounty scoreboard (redesigned as a campus newspaper, "The Campus Bugle") with the full Playwright report, videos and traces inside `docs/report/`

## Run it

```
npm install
npx playwright install chromium
npm test          # run the suite against the buggy app
npm run bounty    # score the suite (this rebuilds share/, not docs/)
```

## Bugs caught

| Rule | Bug | Caught by |
|---|---|---|
| R1 | The quantity limit lets a 7th ticket through | R1: seven tickets shows the quantity limit error; R1: seven tickets disables Checkout |
| R2 | The service fee is charged once per order, not per ticket | R2: three tickets to Indie Night have $7.50 in service fees (also the R4 worked-example test and the R7 confirmation-total test) |
| R3 | STUDENT10 stacks to 20% off when applied twice | R3: applying STUDENT10 a second time shows Code already applied and keeps the discount |
| R5 | A sold-out show can still be bought | R5: a sold-out event shows Sold out and its Buy button is disabled |
| R7 | Seats left never goes down after a purchase | R7: seats left goes down by the quantity bought |
