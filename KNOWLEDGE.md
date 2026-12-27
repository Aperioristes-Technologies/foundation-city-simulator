# Knowledge file: Foundation City Timeline Simulator

Give this file to an AI such as Claude, together with `index.html` or `model.js`, and it can go on from here.

## Where things stand, 27.12.2026

- Simulator: https://aperioristes-technologies.com/foundation. Project page: https://aperioristes-technologies.com/projects/foundation/. Code: https://github.com/Aperioristes-Technologies/foundation-city-simulator, licence AGPL-3.0.
- The page starts with Peter Joseph's Integral. The three buttons are Integral, Living Standard Tiers and Both together.
- **Careful in `model.js`:** `base0` alone still means both rules together, so that older setup codes keep their meaning. For Integral use `{...base0,...PRE.integral.r}`. For the tiers alone use `{...base0,credits:false}`. On the page, `RUS` holds the three rule sets and `ruOf(rules)` tells which one is on.
- The newest results are in "The three rule sets compared" near the end of this file. Where an older section disagrees, the newer one counts.
- On the page the calculation runs in its own loop, `calc`, apart from the pictures.

## The idea

- One city for 20,000 people, called Foundation, then many. It combines Peter Joseph's Integral (credits, decision system, federation), Jacque Fresco's round city and automation, and the Living Standard Tiers, a rule by the brothers Aleksejs and Romuald Gruntmanis.
- Living Standard Tiers (called two-tier rule in the older test rounds): everyone lives at the same level. A breakthrough or a life's work lifts a person one tier early, until the whole city is there. Nobody may take more than the written limit.
- Three rule sets since 27.12.2026. Integral is the start value: quanta that fade, 15% more for skilled and hard jobs, no step up. Both together: quanta that fade, the same pay for every hour, and the tiers. Living Standard Tiers alone: the tiers without any quanta. What the older rounds call the two-tier rule is mostly today's "both together".
- Living standards stop at level 2 until all of humanity is there. Then everyone votes on level 3 or a shared goal such as exploring space.
- Credits are called quanta. With the Living Standard Tiers every hour of work earns the same, whatever the job. With Integral alone, skilled and hard jobs earn 15% more. A normal week brings everyone the same number, and people who choose extra hours (up to five a week, at most a fifth on top) earn more. After about ten years of extra hours they can be put forward for level 2. One quantum stands for one hour of somebody's work in what you buy, and has 100 bits. Basics are free. Quanta fade by 30% a year and cannot be traded.
- Machines do the routine. Important questions go to people.

## How the model works

- `model.js` follows every person in weekly steps: age, family, job, skill, mood, health, home, quanta. Above 20,000 people the city is scaled up from the same people.
- `make(rules, seed, people)` builds a city, `step(S)` runs one week, `auto(S, 20)` settles open cases, `network(S)` runs once a quarter and holds building, new cities, towns and money.
- `base0` holds all start values. `PRE` holds ready-made versions, for example Integral.
- Setup before a long run: 24 weeks of `step`, then `assign`, `newFund`, `newX`, `opening`, `housing(S,1)`, `sizeUp`. The page does this in `start()`.
- Each danger has its own random numbers, so switching one on does not change the rest.
- `world.js` is a lighter model of all countries. Its growth rates come from city runs.
- Metal in the world model: `MD` holds mines and works by country for 2025 (US Geological Survey, World Steel Association). `CARS` and `STOCK` are cars and metal in use for each person. `mc` is the share of metal the network covers itself, and it changes the growth by plus or minus 8% (guess). 6 tonnes for each person in a new city and 2 in a converted town are guesses too.
- `roads` plans lines between station regions: corridors first (a web without crossings), then a line when 30 years of saved time and freight pay for it, then loops where the way round is 1.5 times as long. It is drawn after the run and does not change the growth.
- Around the first city, `site` keeps places for the next cities free in rings, a link starts from the nearest city that has one, and `ringOf` closes loops.

Main parts: `rehab1` (the rehabilitation centre), `grab` (a group that takes power), `young` (children who disagree), `panel` (50 people by lot), `youth` (young council members), `ruleVote` (votes on rules), `hostile` (the government turns), `getAhead` (people who take more), `threats` (disasters, AI failures), `leave`, `spend`, `housing`, `decide`.

## Integral as it is in the model

- Credits for work, 15% more for skilled and hard jobs, no step up.
- Private deals are noticed and talked about. A talk is enough four times out of ten. Nothing is taken back. This is our reading of module 7 of the white paper v0.1 and may be wrong.

## What the tests showed

All results depend on the guesses in `ASSUMPTIONS.md`.

- Older result, both rules together against Integral, without human behaviour (this point and the next). If nobody tries to get ahead, both give the same result: all of humanity in year 160 (first city in Germany, open world, middle of 100 futures, 24.12.2026, after the fix of the world map described below).
- If some always want more, about 6% of adults do it with the written limit of the tiers and about 52% with Integral in year 25. All of humanity then comes in year 162 against 175, and if many towns stay away from an unfair city, in year 164 against 194.
- More first cities help most. In a world as it is today: year 196 with one, year 159 with ten. With only new cities and no towns that switch: year 256 with one, year 207 with ten. In this world 92 to 94 of 100 futures with one first city get there, with ten all of them.
- Recycled old cars and modernised old works change the middle year by about one year each. They cut what has to be bought outside much more than the time.
- A group that takes power runs the city 49 of 100 years with elections only, 45 with recall only, 12 with citizen panels only, 1 with both. If it is noticed half as often, both together give 8 years.
- Children: 34 of 100 disagree at 18 without protection, 11 with a choice at 18, youth council and panel. The choice at 18 helps most.
- Votes on rules: with a core limit of 20% of the votes and 30% turnout, the written limit fell in year 34 of one test run, and the share who take more rose to more than half of adults.
- Building costs about EUR 7.8 billion for 20,000 people in Germany, with private gardens, storerooms, water channels and the reloading yard, and 15% for the unexpected. A backup of about EUR 0.7 billion comes on top, so about EUR 8.5 billion to start safely: in simulated starts the city used 106 to 312 million under normal conditions (10 runs) and 457 to 817 million under hard ones (5 runs, first 12 years), and usually paid its own bills after six to nine years. The simulator starts with 700 million since 24.12.2026. An earlier version without the gardens, storerooms and channels gave 7.2 billion in Germany and 5.2 in Latvia. The range is wide.
- Cities can pay for the next ones after about 6 years of waiting at the start.

- Storerooms, channels and preparation on or off, 80 runs of 50 years: no measurable difference in normal years, because the food stores stay near 11 of 12 weeks. By the rules of the model, a storm, wildfire, failed harvest, blackout and flood in one year would cost 6.8 weeks of food with storerooms and 8.8 without, and 1.8 or 2.6 in a prepared city.

## Large test run, 23.12.2026

- 1,000 random mixes of settings on the world map, ten futures each: 862 reached the goal, 138 did not. All of them are in `TESTS.csv`, with a setup code for each. 135 of the 138 failures did not allow newcomers or built no new cities. In the other 3 only 1 or 2 people asked to join a year for every 100. The page shows them under "The test runs". Two mistakes were found later: only 315 of the 1,000 mixes were really different, because the random number maker for the list repeated itself, and the world map had the Fiji bug described below. So the years are about ten too late.
- About 740 city runs as well. One crash was found and fixed: a city with nobody aged 16 to 25 for the youth council. After that there were no crashes and no impossible numbers.
- One setting changed at a time (140 cases, 30 years, 1,000 people): 130 cities stay fine. Six cities do badly on a single change: at most 15 hours of work a week, no robots at all, a first city paid fully with a loan (partly a bug, see below), no trade with outside, retirement at 50 for everyone at once instead of step by step, and Integral with people who always want more.
- On the world map the strongest settings are: whether newcomers may join, help between towns, how many people ask to join, and open borders.

## Second large test run, 24.12.2026

- 1,000 mixes, all different. Runs 1 to 315 use the 315 different mixes of the first round, runs 316 to 1,000 are new. All are in `TESTS_2.csv`, with a setup code for each. Runs on the world map: ten futures each. Runs of the first city: 15 years, 2,000 people, money scaled down to that size, backup EUR 700 million for 20,000 people unless the mix sets another amount.
- "Works" means a comfort of at least 70% at the end and at most 8 weeks of shortages in years 11 to 15. "Collapsed" means under 40%, or at least 130 weeks of shortages in these five years. The rest "struggles".
- First city: 429 work, 28 struggle, 543 collapse. World map: 910 reach the goal, middle case year 181. City works and goal reached: 418.
- Of the 90 that miss the goal, 83 take in no newcomers or build no new cities.
- 355 mixes keep seven things: people move in step by step, newcomers may join, no loan, at most 40 hours, 95% automation, quanta, trade. 89% of these cities work. Of the other 645 it is 18%.
- Loan for the first city: none 55% work, a quarter 24%, half 12%, three quarters 5%, all 2%.
- Backup: where a mix needed more than EUR 325 million, the city was played again with 500 instead of 700. Seven cities were saved by the 700, one did a little worse. Working cities use 137 million in the middle case, nine in ten less than 400.
- 22 mixes were played again with 20,000 people: 21 ended the same way, one did better at full size.
- Standard city at full size with 700 million and a loan for half the cost: no shortages in 50 years, 596 million of the backup used. With a loan for all of it: 1,248 weeks of shortages, then it recovers.
- No crashes and no impossible numbers.
- Bug found and fixed, world map: a place with no people in the data (Falkland Islands) broke the draw for new cities "anywhere in the world". All of them, about 4 in 10, landed in the first country of the list, Fiji, and were lost. After the fix the standard case comes about 8 years earlier.
- Bug found and fixed, loan: a first city smaller than 20,000 people had to pay back the loan of a city of 20,000.

## Robots on the first day

- The model uses one average robot, not brands: 35% of a trained person's speed at hands-on work, 40 useful hours a week, so 0.4 people. Price EUR 35,000 on average.
- 35% is the middle of the 20 to 50% that human-shaped robots reach in factory trials today. Robots built for one job are often faster.
- In one run with 20,000 people one robot replaced about 0.65 people in year 3. The growth is a guess.
- The page shows a counter with year, month and day. One model week is a 52nd of a year.

## Decisions so far

These are the choices of Aleksejs and Romuald Gruntmanis. Anyone who works on the model should know them before changing something.

- Quality of life: level 1 is comfortable for everyone from the start. Level 2 means more living space and a higher allowance. A person can reach it early through a contribution to society. Nobody goes higher until all of humanity is at level 2. Then everyone chooses together: level 3 or a shared goal such as space.
- Quanta: with our own rule every hour of work earns the same. Up to five extra hours a week, paid the same per hour. People who cannot work get the full amount, people who choose not to work get half. Hard jobs are rewarded with time: more holiday and earlier retirement.
- New cities of people who agree to the terms come first. Existing towns may follow by vote. This can be switched off, because old hierarchies could come along.
- A city starts with 5,000 to 100,000 people. Food, homes, health care, school and transport are free.
- Decisions: every vote counts the same. 24 council members, 24 young members, a panel of 50 people by lot, recall at any time. Two independent AIs check each other. Important questions go to people.
- No weapons. After a serious crime the person chooses: leave the city, or treatment in a rehabilitation centre and a way back once experts and a citizen panel agree. When all of humanity lives this way, only the centre remains. A first robbery means paying back and getting help. Everyone may leave and come back.
- Marijuana for adults only from the pharmacy, with a counsellor for regular users.
- Faith is free. No ritual or group practice may harm, threaten, pressure, control or isolate anyone. No belief is named, because the rule is about what people do.
- Everything runs on electricity: sun, wind, geothermal heat. Goods move in tunnels.
- Old cars and things are recycled, old factories are modernised, roads between the cities are planned as a network with loops. Cities go near resources.
- The money for the first city is meant as a gift, not as a loan. The tests support this: a first city paid fully with a loan does badly.
- The page shows the map first, then the options, then everything else.
- Storerooms under the central dome: two levels, each kind of goods in a room with its own climate, up to twelve weeks of food, four of them as emergency reserve. All tunnels start there and link to the distribution centres. Batteries, gas and strong chemicals are kept at the outer ring.
- Outside lorries stop at a reloading yard before the east gate. The city's own carts take the goods through a tunnel to the storerooms. A second yard opens above 40,000 people.
- Houses stand about 15 metres apart, on plots of about 690 square metres, for privacy. The rule `yard` holds the plot width (1, 1.6 or 2.2).
- Footpaths and cycle roads lead to every wood and lake, so nobody walks through the fields.
- The city map opens with everything in view, forests, lakes and camps included, in both shapes. `V.home` keeps that view until someone zooms or moves the map (`FULLV`).
- Measure on the city map shows a grid in round steps, counted from the central dome, and a distance between two points that you drag or tap. `grid1`, `gridM`, `measT`. Until 26.12.2026 the name of the project had no "City" in it.
- Since 26.12.2026 the water is open on both city maps: small streams and ponds between the houses, a stream round each house circle, brooks between the circles, wide channels in the fields. Functions `chC`, `chP`, `chCkm`, `chDraw`.
- Since the evening of 26.12.2026: new runs start with house circles. The main tunnels and lines (goods, transport, water, electricity, heat, data, security) grow district by district: each new district brings its own piece of the outer ring and longer avenues beside it, and the ring closes when all eight sides are built. A second counter shows the total people of all cities once the first city has reached the size it was started for. Both maps show one shared run: same clock, buttons, counters and goals. On the world map the projection is shown at the point where as many people live this way as in the run, and "Look ahead quickly" plays the projection alone. Random timeline draws new settings, place and chances. Ultra fast uses all the computing time of the device. The city map has six ground colours to choose from under "Map background", deep sea is the start value in dark mode and green in light mode.
- Lined water channels follow the borders between the fields, each with its own gate, fed from three sources. Beside four of the eight avenues there are natural fish ponds, beside the other four orchards.
- Fruit trees in gardens, along paths and in orchards are counted as food: about 33,000 trees, 1,300 tonnes a year when grown, about 90% of the fruit 20,000 people need.
- Two goals: first everyone in the city at level 2, then all of humanity living equally. The second goal follows the number of people on Earth.
- Shortages should fade as cities join: shared sources, recycling and planning together. See `coord` and `recyR`. Both are guesses.
- The side view shows how full every storeroom is, in percent. The model keeps food as one number; the fill level of each room through the year is an estimate around it (`LVL`, `SEA`). The main AI sits straight under the central dome, below the storerooms, with a shaft of its own.
- The pictures of the big city show it built upwards, with terraces of 15 to 20 floors. The simulator is more careful: flats have five floors up to 20,000 people and one more for each further 20,000 (nine at 100,000), schools two to four, and houses one to three, depending on the family. Rule `tall`, functions `flF`, `scF`, `hoF`, `ddN`. The extra cost, 2% of a flat for each floor above five, is a guess.
- 28 pictures of the city were made with an image AI on 23., 24. and 26.12.2026, the last eight of rivers and ponds, in the style the founders like best: warm evening light, sand coloured printed houses, big gardens. They are impressions, not plans, and they open with the button "How it could look" on the page, not in this package. Lamps shine only downwards. Lighting is not in the model yet.

## Human behaviour (26 December 2026)

Function `human(S)`, every four weeks, with its own random numbers. With all nine switches off a run is exactly the same as before. State in `S.hu`, people carry `pu` (purpose), `be` (belonging), `cc` (care as a child), `jw` (when they moved in), `fd` (founder), and the sums `uM` (motivation), `uD` (mood), `uL` (wish to leave), `uZ` (risk of death).

- Shared purpose (`hP`): founders start high. Children take 60% from their parents and 40% from the city. Culture, schools, accepted votes and belonging keep it up.
- Tipping point (`hT`): when more than a quarter of adults do not live by the rules for three months, others follow. It can turn back the same way.
- Respect and status (`hS`): the difference between levels causes envy, and joy about a new level fades after about four years.
- Childhood (`hC`): care from parents, school and city shapes mood, honesty and skill at 18.
- Belonging (`hB`, group size `v_g`): grows slowly, newcomers start low. Lonely people are low more often, die earlier and leave.
- Trust and rumours (`hR`): false stories spread from person to person and slow the council. Open records and information centres stop them sooner.
- Skilled people (`hE`): leave when they get no recognition. Their knowledge is missing for a few years.
- Newcomers (`hN`): tension grows when many arrive at once or founders hold the council.
- Forgetting the goal (`hD`): the council drifts. Citizen panels, recall, open records and young members pull it back.
- They act in the first city and in its own network, not on the world map.
- Setup codes made from now on end with `zy~1`. Codes without it switch the nine settings off, so old test runs stay the same.
- Sources: Sosis (communes), Centola (tipping point), Veblen, Gilligan, Sapolsky, CDC 2019, Holt-Lunstad 2015, Dunbar and Sosis 2018, Twin Oaks, Kropotkin, Fresco (Designing the Future).

## Third large test run, 26.12.2026

- The same 1,000 mixes as in `TESTS_2.csv`, with human behaviour: each of the nine switches on in 80% of the mixes, strengths and group size random. First city only, 2,000 people. All are in `TESTS_3.csv`.
- After 40 years: 323 work, 40 struggle, 637 collapse. The same mixes without human behaviour: 464, 21 and 515.
- The 363 cities that had not collapsed were played on to year 500: 220 work, 31 struggle, 112 collapse or empty. Of the 323 that worked after 40 years 216 still work.
- Rule for "works": comfort at least 70%, at most 8 weeks of shortages in the last five years, at least half of the people still there. Under a quarter of the people counts as collapsed. 12 cities that grew to three times their size were stopped and judged there.
- 63 of the 323 shrink to less than half, and in 62 of them the people who stay live well. More people leave than are born or move in.
- Standard city, all nine at normal strength, 500 years, seeds 5, 77, 123 and 2024: always full, comfort about 94%, no shortages, level 2 after 22 to 24 years.
- What matters over 500 years, share of the 323 that last: very high outside offers for experts 33% (without 75%), 2.4 wished children 89% (one child 57%), groups of 150 78% (no fixed size 52%), all four protections 71% (one or more missing 51%), broken rules became the habit 19% (else 73%), purpose at strength 1.5 or more 39% (else 73%).
- These are differences between random mixes, not proofs of a cause.
- `step(S)` now runs its two big loops over people as the small functions `ppA` and `ppB`. The results are exactly the same, and in the first decades it runs several times faster in the browser.

## Guesses that matter most

How people copy each other, how often towns vote yes, how fast a group gathers power, how often it is noticed, how many young people disagree, how fast AI and robots improve.

## Not done yet

- The world map does not know whether the first city survives, and it does not look at the backup money. The runs of 24.12.2026 test both side by side, but they are not joined in one model.
- Real income tax and social insurance. The model pays the host country EUR 1,000 a person each year.
- Checks by a lawyer, a tax adviser, a city planner and an economist.
- Results in older tables on the page come from earlier versions. The text beside each table says so.

## Tips for the next AI

- Test every change with several seeds. One run says little.
- Change one thing at a time and keep the seed.
- Say clearly which numbers are guesses.

## Power and water in numbers (24 December 2026)

Function `useOf` adds up what the city uses: about 10,000 kWh a person a year, all electric (Germany today: 526 TWh in 2025, about 6,300 a person, plus oil and gas), and 121 litres of drinking water a person a day (BDEW, 2023), of which 45 hot is a guess. The split between users is an estimate. Production comes from the same weekly balance that fills the batteries (`S.pm`, `S.pq`), and `S.eh` keeps yearly averages. The first fleet of robots (`fleet`, per 20,000 people) can be chosen next to the options. Each costs EUR 35,000. The side view shows both AIs and what each is doing (`AIS`).

## The three rule sets compared, 27.12.2026 (TESTS_4.csv)

The same 1,000 random mixes were played with Integral, with both together and with the Living Standard Tiers alone. Same place, people, human behaviour, dangers and dice. City of 2,000 people for 40 years, and ten futures of the world map for each. `mix` in the file is the run number in `TESTS_2.csv`, where the setup code of each mix is. The human behaviour settings came on top of that code.

- Work well after 40 years: Integral 236, both together 401, tiers alone 234. Struggle: 27, 51, 30. Collapsed: 737, 548, 736. 169 mixes work with all three, 591 with none.
- Pairs: 172 mixes work with both together but not with Integral alone, 7 the other way. 169 work with both together but not with the tiers alone, 2 the other way.
- Working cities out of 100 when nobody tries to get ahead: 36, 40, 24. When some try and the wish fades: 18, 39, 23. When the wish stays: 4, 43, 23.
- Integral's weak spot rests on the guess that a talk helps four times out of ten (a_talk). With nine out of ten, 100 of these mixes went from 8 to 37 working cities with Integral alone. Both together had 53 of the same 100.
- Standard city, 20 runs each: 20, 20 and 19 work.
- In the 169 good cities everyone reaches level 2 in year 29, 22 and 30 (middle values). Work a week: 15.9, 14.7 and 16.5 hours.
- All of humanity, middle year: 192, 189, 189. On the world map the rules only matter through how unfair a city looks to others.
- Guesses that favour one side: a step up motivates people (helps the tiers), and without quanta more people do little (hurts the tiers alone).
