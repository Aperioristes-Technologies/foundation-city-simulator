# Foundation City Timeline Simulator

A browser simulator of a moneyless city for 20,000 people, and of how the idea could spread to other countries. It combines Peter Joseph's Integral, the city design of Jacque Fresco and the Living Standard Tiers, a rule by the brothers Aleksejs and Romuald Gruntmanis. It starts with Integral. You can also run the Living Standard Tiers alone, or both together. The code was written with Claude, an AI by Anthropic.

It is a rough model built on guesses. It shows how the parts affect each other. It does not predict the future.

## Run it

Open `index.html` in a browser. Nothing has to be installed. The font comes from Google Fonts, and without internet a normal font is used.

## What is where

- `index.html`: the whole simulator in one file.
- `model.js`: the city model alone, taken from the page. It runs in Node, so you can do many runs without the page.
- `world.js`: the world model, which shows how cities and towns spread. The country shapes are filled in only in `index.html`.
- `worldui.js`: the world map on screen.
- `RULEBOOK.md`: all rules of the city.
- `ASSUMPTIONS.md`: the guesses behind the results.
- `TESTS.csv`: the 1,000 test runs of 23.12.2026, one line for each, with setup code. Only 315 of the mixes are different, see `KNOWLEDGE.md`.
- `TESTS_2.csv`: the 1,000 test runs of 24.12.2026, with the result of the first city as well.
- `TESTS_3.csv`: the same 1,000 mixes on 26.12.2026 with human behaviour, first city only, after 40 and after 500 years.
- `TESTS_4.csv`: the same 1,000 mixes on 27.12.2026 with each of the three rule sets, 3,000 runs in all.
- `KNOWLEDGE.md`: how the model works, what the tests showed and what is only a guess. Give it to an AI such as Claude to go on from here.

## Change it

- **Assumptions** on the page has a slider for each main guess.
- **Rule book** has a tick box for each rule that the model can work out.
- **Share or save** makes a link or a short code with all settings and the random seed, and saves the results as CSV.
- In `model.js`, `base0` holds every start value, `step(S)` runs one week and `network(S)` runs once a quarter.

## Known limits

- How people copy each other, how towns vote and how often dangers strike are guesses.
- Integral is included as we read its white paper v0.1. Corrections are welcome.
- Prices are rough estimates for Germany and Latvia in 2026, with 15% for the unexpected.

## Licence

GNU Affero General Public License, version 3 (AGPL-3.0). See `LICENSE`.

In short: everyone may use, copy and change it, also for a public website. Whoever passes on a changed version, or runs one for others over a network, has to make its code available under the same licence. There is no warranty.

Copyright (C) 2026 Aleksejs Gruntmanis and Romuald Gruntmanis
