# Assumptions

These numbers are guesses. Each has a slider under "Assumptions" on the page.

| Key | Meaning | Start value | Range |
|---|---|---|---|
| `a_unf` | Unexpected costs when building. Added to every building price | 0.15 | 0 to .4 |
| `a_join` | Money that each newcomer brings. Euros, once, when someone moves in | 10000 | 0 to 50000 |
| `a_ask` | People who ask to join. Each year, for every 100 who live there | 9 | 0 to 30 |
| `a_idle` | Adults who stop working. Each year, of every 100 adults who work | 1.5 | 0 to 8 |
| `a_help` | Counselling brings people back faster by. 1 means it changes nothing | 2 | 1 to 5 |
| `a_half` | More people stop when everyone gets full quanta. 1 means it changes nothing | 1.25 | 1 to 3 |
| `a_xh` | Adults who want to work extra hours. Out of all who work | 0.2 | 0 to 1 |
| `a_talk` | A talk is enough to stop someone who takes more. Only with Integral, which does not take anything back | 0.4 | 0 to 1 |
| `a_copy` | How easily people copy those who take more. 1 is the start guess | 1 | 0 to 3 |
| `a_kid` | Young people who disagree with the rules at 18. Before any protection | 0.35 | 0 to 1 |
| `a_pow` | How fast a group gathers power. 1 is the start guess | 1 | .25 to 3 |
| `a_eye` | How often such a group is noticed. 1 is the start guess | 1 | .25 to 3 |
| `a_host` | A friendly country turns hostile. Chance each year | 0.03 | 0 to .2 |
| `a_aix` | AI failures, compared with normal. Only when that What if is on | 6 | 1 to 20 |
| `a_exp` | Experts who leave, compared with normal. Only when that What if is on | 12 | 1 to 30 |
| `a_y0` | Towns that say yes when there is little proof. Of 100 towns that vote | 0.4 | 0 to 1 |
| `a_y1` | Towns that say yes when there is a lot of proof. Of 100 towns that vote | 0.9 | 0 to 1 |

## Human behaviour (26 December 2026)

Nine settings, each with a switch and a strength. The effects are described in books and studies, the strengths are guesses. 1 is the start guess, 0 means no effect.

| Switch | Strength | What it means | Start | Range |
|---|---|---|---|---|
| `hP` | `v_p` | Shared purpose. The founders believe in the idea. Their children and grandchildren may believe in it less. | 1 | 0 to 3 |
| `hT` | `v_t` | Tipping point. When enough people live by other habits, good or bad, the rest follow quickly. | 0.25 | 0.1 to 0.45 |
| `hS` | `v_s` | Respect and status. People compare themselves with those just above them, and get used to every improvement. | 1 | 0 to 3 |
| `hC` | `v_c` | Childhood. How children are cared for shapes their mood and honesty about 20 years later. | 1 | 0 to 3 |
| `hB` | `v_b` | Belonging and loneliness. People who feel alone are more often low, ill or gone. | 1 | 0 to 3 |
| `hR` | `v_r` | Trust and rumours. A false story can spread, slow decisions down and make people leave. Different words for the same thing make it worse. | 1 | 0 to 3 |
| `hE` | `v_e` | Skilled people leave first. Very able people expect recognition, and go when they miss it. | 1 | 0 to 3 |
| `hN` | `v_n` | Old families and newcomers. The founders can slowly become a closed group. | 1 | 0 to 3 |
| `hD` | `v_d` | Forgetting the goal. A council can start to look after its own standing instead of the first aim. | 1 | 0 to 3 |
| | `v_g` | Size of the groups people live in. 50, 150 and 500 hold together best | 150 | 50 to 20000 (no groups) |
