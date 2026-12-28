# Changelog

What has changed in A Partial Guide, newest first. Each day has lines **for walkers**, in plain words, which the front page shows under “What’s new”, and lines **under the hood**, for anyone working on the code, with the pull requests that made them.

Add to it with each change worth telling: a line for walkers where a walker would notice, a line under the hood where only the code changed. The front page shows the latest three days that have lines for walkers.

## 2026-12-28

### Under the hood

- Every pull request now builds and smokes the whole borough (“Whole borough”), by the same job that deploys it, where before only a deploy did, after merging, so a change that breaks the deploy shows before it is merged. A preview is still published only for a pull request labelled `preview`.
- A deploy of main that fails, in the build or at Netlify, opens an issue given to the repository's owner (`scripts/deploy-told.sh`, the workflow's `told` job), adds to it while deploys go on failing, and closes it when one works. From 15 November to 22 December each had failed and no one was told.

## 2026-12-22

### For walkers

- The Roman road: along London Road through Norbury and Thornton Heath, and across a corner of New Addington, the walk now says when you come onto the line of a Roman road, where those who keep it hold its line certain: “A Roman road is recorded here, “London to Hassocks and then Brighton?”, its line held certain to within 30 metres.”
- A golf course, wood or school that the map draws in several pieces is now told beside each of them, where before it was told beside one: Addington Court Golf Club on both its sides, and the woods by Addington Hills.

### Under the hood

- Digital Britannia's `Segment Confidence` is kept as each road's `certainty` (certain ±30 m, probable ±200 m, conjectured, no evidence), which the parser had dropped. Only a certain line is placed at a stop, within 30 m (`Narrator.oldRoadsAt`, `oldRoads` on the compiled place), told on coming onto it as a buried river is; the rest is still only for `look beyond`, which leaves out a road underfoot. The records are read again from the same v1 GeoPackage: the same 40 things, now graded. The prompt never sees it, so stored prose is unchanged. The backlog had called the London–Brighton road conjectured; by the data it is certain to Thornton Heath, then probable.
- The site had not deployed since 15 November. A photograph titled “Purley” (#183) took the exact name from everything named for Purley, and it was taken outside the area, so Purley had no door and the Deploy build refused. A photograph is no longer a place a way is planned to, or a walk or an area begun at (`photo` on the room's thing, left out of `routeIndex`), so `route to Purley` goes to Purley again.
- A multipolygon with several outer rings gives its facts at each (`outerEdges`), the same fact with one id, and `perception.ts` keeps the nearest; it had been told at the ring with most points alone. 84 places in Croydon change; prose written again for eight of the nine that lost it, the ninth no longer counting as busier.
- The backlog's “What the map holds and the walk leaves out” is taken off: both halves went in on 2 November (#134).

## 2026-12-02

### For walkers

- Easy Read: type `easy read`, or tick it in Settings, and each place is told in short sentences, one to a line, with a picture beside each, and the ways on as buttons, each with an arrow pointing the way it goes and what it comes to: “East. Along Maresfield. You will come to Chepstow Road.” It says less than Guide, never more. `easy read off` lets it go.

### Under the hood

- `render/easyread.ts` (the spike, finished): `compileWorld` gives every place its Easy Read (`easy`: its lines, then one way line to each exit in order, so no place is named by its id and tiles keep it), from one look at each place, each way told from the next place's own data (`comingTo`). Never a way into a mine, nor a way said to come to one; `wordsAmiss` and `pointsToMine` read Easy Read too. The pictures are OpenMoji's (CC BY-SA 4.0, `static/openmoji/`, credited on About), carried in the page as data URIs; the reader's choice is kept in their browser (`browser/easyread.ts`). Addiscombe's single page grows by about 125 KB.

## 2026-11-24

### For walkers

- Elections: coming into a ward, the walk says when its councillors were last elected, how many of those who could vote did, and whom they elected, by name and party: “In May 2026, 48% of those who could vote here did, and elected …”.

### Under the hood

- `SOURCES=elections ELECTION_COUNCILS=croydon npm run records`: each ward's latest local election from Democracy Club's CSV export (CC BY 4.0, credited on About), joined to the ward by its code as a store's `notes` (`AreaNote`). Only those elected are kept; every other candidate is taken out where it is fetched. Croydon's 28 wards all have May 2026's; Kenilworth's from Warwick District's. The prompt never sees the ward, so stored prose is unchanged.

## 2026-11-19

### For walkers

- Photographs: across Croydon, about 7,000 places now say what someone photographed there, when, and who took it: “Stockbury Road, near Addiscombe”, a photograph. Taken in August 2016 by Malc McDonald.

### Under the hood

- Geograph's photographs come from its downloads (`gridimage_base-<myriad>.mysql.gz`), not its live search, which ignored paging (all 50 pages were the same 100) and whose terms ask that larger use come from the downloads; no key is needed. The dump is Windows-1252 (Node's decoder reads it as Latin-1, so it is read by table), and a date of a month or a year alone is kept as such. Croydon has 7,169 places with a photograph (it had none), Kenilworth 828 (it had 19). Each tells its photographer, as CC BY-SA asks.
- What is kept out of prose no longer makes a place crowded, or less empty, in the prompt (`tensions.ts`), as it already cost no attention (`slippage.ts`): without it the photographs moved 88 places' prompts and lost their prose. Stored prose found for Croydon stays 2,554.

## 2026-11-15

### For walkers

- The air as modelled: in London, `look` now ends with what the air held on average in 2022, as London's inventory of emissions models it, square by square: “As modelled for 2022, the air here held on average 32 micrograms of nitrogen dioxide in each cubic metre, and 11.3 of fine particles.” It is told only when you look, never on arriving, with no limit or guideline set against it.
- Road noise: the walk says when you come onto ground where the noise of the roads averages 65 decibels or more over a day and a night, by Defra's 2022 maps, and when you come off it.
- The air says what makes it, when it is not good (“the most of it nitrogen dioxide”), and the day's pollen, by the forecast, when there is any: “grass, 34 grains a cubic metre”.
- Radon: the walk says when you come onto ground where, in places, more than 1% of homes are estimated to have radon at or above the action level, and when you come off it, by kilometre square. It is an estimate for the square, not a measure of any house.
- London's ghost signs: old painted adverts on walls now turn up where they are, by their words, such as “Courage & Barclay's” or “Browns The Bakers”, and the walk says when one has since gone. With thanks to Sam Roberts, who mapped them for his book Ghost Signs: A London Story.

### Under the hood

- `SOURCES=air npm run records`: the London Atmospheric Emissions Inventory 2022 (OGL), its annual means of NO2 and PM2.5 read from the London Datastore's ESRI ASCII grids, or `LAEI_ZIP` (`server/sources/laei.ts`, `readAsc`, `levelGrid`), kept as a `LevelGrid` of 20 m cells (`core/valuegrid.ts`, a store's `levels`; NO2 to the whole microgram, PM2.5 to a tenth), compiled onto each place as `levels` (`Narrator.levelsAt`) and told by the `look` command alone (`render/levels.ts`, `levelsLine`), so it is in no prompt and stored prose keeps its key. The register reaches it to London only. Croydon's box is 1 MB of levels.
- A register of sources (`server/register.ts`) and `npm run sources:check`, run in CI: each place in `data/places.json` must have every source it is in, or say why it waits. It found Kenilworth had never had the flood zones or the Roman roads; the roads are fetched (4 things near the map), and the flood zones wait, as the Environment Agency's service answered 504. `PLACE=<name> npm run records:place` fetches only what a place is missing.
- `SOURCES=noise npm run records`: Defra's round 4 road noise (Lden, OGL), asked of the Environment Agency's WCS one kilometre square at a time, as larger pieces time out, and read as GeoTIFF (`server/sources/noise.ts`, `readTiff`). It is kept as a grid of 10 m cells in three bands, 65 to 70, 70 to 75 and 75 decibels or more (`core/valuegrid.ts`, `ValueGrid`, a store's `grids`), and the narrator puts each stop in the band under it as a zone, so a step within the zone says nothing. Kenilworth's box is 42 squares, Croydon's 221.
- The air now asks Open-Meteo for each pollutant's part of the European index and the six pollens it forecasts, in the same request (`AIR_FIELDS` in `adapters/air.ts`): the pollutant whose part the index is, is named beyond good air; pollen of a grain or more a cubic metre is told, rounded, as forecast (`render/air.ts`).
- `SOURCES=radon npm run records`: the BGS/UKHSA Indicative Atlas of Radon (v3, OGL), downloaded from BGS's page or read from `RADON_ZIP`, its DBF read directly (`server/sources/radon.ts`: `readDbf`, `gridSquare` for the Ordnance Survey kilometre squares, `radonAreas`). Squares of class 2 or above are overlay areas told on coming onto and off them, each class read as its band from the user guide's table; class 1 (below 1%) is left out. Croydon's box has 131, Kenilworth's 32.
- `SOURCES=ghostsigns npm run records`: the ghost signs on Sam Roberts' map, read from Google's My Maps as KML (`server/sources/ghostsigns.ts`, `GHOSTSIGNS_MAP`): each sign's words, place and whether it has gone, never its photograph or the book's number. Croydon's box has 26. A sign is always noticed, as a plaque is, and kept out of prose. What is kept out of prose now costs a stop no attention (`slippage.ts`), so the prompt is as it was: stored prose found for Croydon is 2,554, which also brings back the one piece the lost pubs had pushed out.

## 2026-11-14

### For walkers

- Guide says plainly what others have recorded, without “they say” or “someone wrote down”: “You come into the Kenilworth conservation area”, “A company is registered here”, “On the road here: lane closed”. Only what lies beyond the map is still hearsay.

### Under the hood

- The template drops the hearsay leads for every record but `look beyond` (`render/hearsay.ts`); wards, zones, road works, news, energy ratings, companies, street trees, encyclopaedia descriptions and things only another record has are told plainly. The prompt keeps the old leads word for word (`keptHearsay`, `keptAside`, `otherWords(tags, false)`), as its key is all it says: stored prose found for Croydon is unchanged, and drops them at the next full prose round, with the prompt.

## 2026-11-13

### For walkers

- Street furniture is called what a walker would call it: an electricity pylon, not “a tower”; an electricity or telegraph pole; solar panels and wind turbines, not “a generator”; a power line with the volts it carries; traffic lights, give way and stop signs, litter bins, cash machines, public toilets, dropped kerbs, manhole covers, telephone boxes, telecoms and electricity cabinets; and the seesaws, swings and advertising boards that were only “something”.

### Under the hood

- `furniture` in `render/adventure.ts`: the walker's nouns for street furniture, the template's alone (the prompt keeps the map's words; stored prose found for Croydon is 2,553 before and after). `counted` counts a phrase by its head (“two power lines carrying 275,000 volts”, “three pieces of play equipment”), and a word that sounds “you” takes “a” (“a utility pole”), in a walker's words only.

## 2026-11-09

### For walkers

- Pubs the map has lost: where the map had a pub on any 1 January since 2013 and has it no longer, the walk keeps its name, and examining it says the years the map had it: “The map had a pub here from 2013 until 2019.” Croydon and its edges have 65, among them The Goat, The Railway Bell and The Golden Lion.
- Examine a road to hear how much passes along it on an average day, by the year's count or estimate: “On an average day of 2025, by the count, 13,643 motor vehicles passed along it, and 249 bicycles.” Croydon's box has 294 counted places on its roads.
- The walk says when you come into a conservation area, the ground of a scheduled monument or a registered park and garden, by its name and its grade, and when you come out of it: Croydon has 57 conservation areas, 17 monuments and 5 parks in and around it.
- Asking the way, following a river or setting a glass down answers at once however far: a way across 40,000 places took 41 seconds and now takes a third of one.
- Follow a river: type follow, then its name (“follow Norbury Brook”), and the walk takes you along its course as the map draws it, saying at each place whether it shows or runs hidden, and at the end where it showed and where it hid. River off lets it go.
- Where the map runs a river under the ground, the walk says so as you come onto it: “Under your feet, in a culvert, runs “Norbury Brook”.” Croydon has nine, under 98 places.
- Streams, rivers and drains are called what they are, not “something”; so are a golf course's bunkers, tees and greens, entrances (a main entrance), and fords.

### Under the hood

- `SOURCES=pubs npm run records`: the map's pubs on 1 January of each year since 2013, one small Overpass question a year, by hand (`server/sources/pubs.ts`, `lostPubs`): each named pub no pub, bar or closed pub of its name within 40 m has now, standing alone by its name with the first and last years a past map had it. Kept out of prose; alluded to as those who drew the map before.
- `SOURCES=traffic npm run records`: the Department for Transport's average annual daily flow (`server/sources/traffic.ts`, `trafficRecords`), each count point's latest year, from the national file. A count goes with the road the map numbers as it does (`ref=A23`, within 40 m), or on a minor road, which the count names only by its class, the road the map has where it lies (within 25 m, never a footway); never standing alone. A record's `near` now takes several values and measures to the nearest point of a way, not its first node. Kept out of prose written ahead of time (`keptOutOfProse`), so no stored prose changes.
- `SOURCES=heritage npm run records`: conservation areas, scheduled monuments and registered parks and gardens over the box, from planning.data.gov.uk's dataset files (`heritageAreas`, `featuresInBox` in `server/sources/zones.ts`), as overlay areas told on coming in and out (`render/zones.ts`, a name the register sets all in capitals said as written). Listed buildings and protected trees fall back to the same files when the site's search does not answer (`entitiesOf`): it has been down since 6 November. Kenilworth's 162 listed buildings and 11 heritage areas, and Croydon's 79 heritage areas, fetched so.
- A place other than Croydon keeps its records and its Wikidata in its own folders (`RECORDS_OUT`, `WIKIDATA_OUT` in their requests), which Croydon's build never reads; the Wikidata script finds gzipped snapshots; both workflows set other changes aside before rebasing their commit (`--autostash`). Kenilworth's records and Wikidata, for a private preview.
- The River count workflow (`rivers.yml`, by hand or by editing `data/rivers/request.env`): downloads London's extract, keeps the waterways and the boroughs' edges with osmium, and counts each named river the map runs under the ground, borough by borough (`server/rivers.ts`, `npm run rivers`), into the run's summary; the measure for a lost-rivers walk across London.
- `planRoute` takes the nearest place from a binary heap (`Heap`) instead of scanning every place reached, a tie going to the place first reached as before, so every way found is the same (`route-scale.test.ts` holds it to the old planner on 40 random pairs, and a crossing of 40,000 places under a second).
- `Narrator.courses`: each named river's courses, from each source down to where the map's line ends (two arms are two courses; a gap under 50 m bridged, a longer one left as found), the places within 40 m of its line in the order it flows, each marked hidden where the way has a `tunnel`; the world carries them (`rivers`, renamed by `tileWorld`). The walk keeps the river followed (`river`, `Following` in `saves.ts`, kept and picked up like the circle); `follow X` takes the course with a place nearest here and goes the way it flows (back up it from its last place), passing over a place the streets reach only far round (more than three times straight across, past 200 m), so the way keeps to one bank; `river off`; help, a hint and the front page's commands name it.
- `Narrator.beneathAt`: the named rivers, streams and drains the map runs under the ground (`waterway` with `tunnel`, as `WAY_IN` says it) within 20 m of a place; each compiled place keeps them (`beneath`), and the engine tells one on coming onto it (`underfoot`), not again while it runs on beneath.
- `kind` names a waterway, a golf course's parts, an entrance and a ford for walkers alone (`WALKERS_ONLY`, last of `KIND_KEYS`); the prompt keeps them as it always had them, and `namedInline` takes the same `walker`, so stored prose keeps its key (2,554 of 3,547 found across Croydon, as before).

## 2026-11-08

### For walkers

- Things are named as a walker would name them: a narrow-gauge railway, an abandoned railway, a tramway, a power line, a ruin, a guidepost, an information board, a pond, scrub. A chimney the map marks as historic is a chimney. Where a place has more old mines than it names, single mines are named first.
- Several old mines under one place are told in one sentence, not one each. Something the map marks only as made is “a structure”, and plain things of one kind are counted together even where the map last recorded them long ago (“Two structures, both right here.”).
- The walk opens with a welcome: Guide says hello, says what the walk is and where, and that the map may be out of date, wrong or missing things. The map's figures are there for anyone who asks what Guide carries (`i`).
- The mines' records read plainly: “The plans of old mines cover this ground: one of “Greenhurth Mine”, worked for lead.”; what a mine raised, year by year; the rock under your feet in everyday words, with when it was laid down.
- An unnamed way is called what a walker would call it: a service road, a minor road, a street, a footpath, a cycle path.

- Old mines named as mines, shafts or engine houses, a mine's ground beside you, and boreholes named for mines are told without which way they lie or how far.
- Where the map marks old mine shafts, the walk opens with a caution: they are dangerous, and the walk reads the records, not the ground.
- More old mine workings are told by kind and name alone, never which way or how far: mine levels, air and ventilation shafts, and old mineral workings, as the map marks them.

### Under the hood

- The template names things in a walker's words (`AS_SAID`, `HISTORIC_ONLY`, `INFORMATION`, a pond by its `water`, more uncountable nouns), while the prompt keeps the map's words as before (`walker` false through `nounPhrase`, `plainKind`, `setting` and `mapWords`), so every stored piece of prose keeps its key: 2,554 of the 3,547 still found across Croydon, as before. `plansOf` names single mines first.
- `zoneLines` tells the mines of a step in one sentence (`plansOf`, each by `planOf`), the rest counted after it. `kind` reads a key the map marks only `yes` by a walker's word (`ONLY_KEY`: `man_made` a structure), never the key itself, and `plainKindOf` counts a thing with a past tense when it has no use for the tense to change.
- `introduction` is Guide's welcome alone, naming the world's `place` (the larger place where the walk opens several areas, as Croydon, else `PLACE_NAME`); the ledger (`ledgerLines`) moves to `inventory`, and the offer asks "Shall we begin?".
- `render/zones.ts` tells a mine's ground, its returns and the rock beneath plainly, not as hearsay: they are records alluded to by what they are ("the plans of old mines", "the returns", "the map of the rocks"), never by who keeps them. A name the index sets all in capitals is said as it would be written (`asWritten`). `render/rocks.ts` reads a rock's lithology by a small glossary and its age as the period it falls in, with that period's dates from the International Commission on Stratigraphy's chart (v2023/09). The template calls an unnamed way by a walker's word (`WAY_WORDS`), so Croydon's places read so too.
- Underland's records: `npm run underland` writes the mines' plans of the ground itself and Hunt's returns as zones over that ground (or, where no plans' ground has a mine, its returns on the map's mark of its name), the rocks beneath as zones, and boreholes standing alone, from Underground's dated files (`server/sources/underland.ts`), kept in the private data repository. Zones carry their claims; a mine's ground, its returns and the rock beneath are told on coming onto them (`render/zones.ts`, `zoneLines`), three mines at most a step, and holes in a zone are kept. Records of one thing from two sources join (`thing`). `isMineEntry` knows levels, air and ventilation shafts, mineral workings and another account's mine, and `npm run export` refuses a world that points the way to one (`pointsToMine`). Underland reads Cornwall too: Hunt's copper ticketing returns (ore, fine copper, what it sold for) are told over a mine's ground or on its mark, Hunt's Huel read as Wheal for matching alone, and a plan with no mine named is a mine by its title. The rule reads names as well as tags (`NAMED_WAY_IN`: a name ending in mine, shaft, adit, level, engine house, whim or manway, save a street, shop, pub, museum or place people live), a mine's ground beside you is told as near (`setting`), and the backstop reads the three ways Guide gives a way (`givesTheWay`), so a direction in the same sentence that belongs to something else is not counted. A world whose map marks any carries how many (`Ledger.mines`), and the introduction then carries the page's caution as its hint (`MINES_CAUTION`).

## 2026-11-07

### For walkers

- An old mine shaft or adit on the map is told by its kind and name alone, never which way it lies or how far: they are dangerous, and the walk will never point the way to one.

- A tram stop's platform is now a way through, and a place: from Bingham Road you can walk onto "the platform of Addiscombe tram stop" and off the other side, where the footways to it used to end.
- The end of an unnamed way reads "End of an unnamed footway", not "End of An unnamed footway".
- Squares drawn as open paved areas, such as Ruskin Square, can be crossed: paths that used to stop at their edge now lead to a place in the middle and on out the other side.

### Under the hood

- `isWalkable` takes a tram stop's platform drawn as a line (`railway=platform` or `public_transport=platform` with `tram=yes`, no `highway`, not an area), so footways meeting it from either side join; a station's platforms stay out, behind their barriers. Reported on the walk: north from Bingham Road ended at the platform. Where a path comes onto a tram platform is a place to stop, as where a street changes its name, and a platform underfoot (or right here, where a footway meets it) is called by the tram stop the map names within 30 m ("the platform of Addiscombe tram stop"), else "a tram platform". The dead end's title keeps the way's own case.
- A square drawn as an area (`highway=pedestrian` or `footway` with `area=yes`), or a tram stop's platform drawn as one, is crossed (`isCrossable`, `cross` in `stops.ts`): each path that meets its edge is joined to a point at its centre, numbered as the square negated (`n-613129906`), a place named as the square is, else "an unnamed square". A shaft, adit or mine the map marks (`isMineEntry`, `core/entries.ts`) is placed only "Near here" (`placement`), is never the nearest name (`namedThings`), and is no goal for `route to` or `start at` (a room's thing carries `entry`; `routeIndex` leaves it out): the rule Underground keeps, needed before the walk goes to Weardale.
- `npm run gaps` lists every place the walk ends by what the map has there (`core/gaps.ts`, `deadEnds`), and fails if a path still ends at a square or tram platform drawn as an area.

## 2026-11-06

### For walkers

- House sales are now told only as a street's range, never as what one house sold for: "Most houses here have sold for between £400,000 and £550,000 since 2020.", the middle 80% of its sales, rounded to the nearest £25,000, and only where a street had at least five sales.
- A planning application is told without anyone's name: names are taken out of its description.
- A new page, Remove something, says what the walk uses, where it comes from, and how to ask for something about you or your home to be taken out; `help` says the same. Requests are acted on within 7 days.

### Under the hood

- Personal detail is taken out where it is fetched, not where it is shown: planning records keep only reference, address, description, decision and dates (an allow-list, applied again by the records adapter), and `stripNames` takes a titled name, or a name after "Applicant", out of the description, logging each cut by reference alone; `priceRecords` keeps each street's middle 80% since 1 January six years before the fetch (the 10th to the 90th percentile, after leaving out sales beyond ten times the median either way; five sales or nothing; ends rounded to £25,000, never to nothing), never a row per address, and the sales stay out of every prompt. Lowest to highest, as first specified, gave "between £0 and" on 14 streets and £39,000,000 on one: exactly the single sales the range was to hide. The planning and sales records kept in the repository were rewritten the same way (2 descriptions; 5,837 sales to 114 streets), and a test holds them to it. Prose for the 154 busier places whose prompts held a sale was written again in a session, through the guards.
- `data/suppressed.json` (`core/suppression.ts`, `SUPPRESSION_PATH`) replaces `withheld.json`: OSM elements, records by source and id, or addresses, applied by `loadNarrator` to the map, its past maps and every source in every build. `npm run narrate:prune` (`pruneNarration`) drops prose kept for facts no stop has now. "Remove something" (`remove/`, `REMOVAL_EMAIL`, else `CONTACT_EMAIL`) is linked from every page's footer and the privacy page, which now promises 7 days.

## 2026-11-05

### For walkers

- The walk no longer tells planning applications whose words name a person, nor companies registered at people's homes: only those at shops, offices and other premises.
- If something the walk tells of your home, or of you, concerns you, you can ask for it to be taken out; the privacy page says how.
- 75 places whose accounts changed with this are told afresh.

### Under the hood

- `adapters/personal.ts` (`concernsAPerson`): planning applications naming someone (2 of 24,422) and companies not at premises the map has are left out; `data/records/withheld.json` withholds a record a resident asks about, by source and id or address, in `loadRecords`. The privacy page gains "Something about you in the walk", naming legitimate interests as the basis. Sale prices stay. No sponsorship (decided 5 November), so the non-commercial terms of Price Paid addresses and Digital Britannia stay met.
- Leaving those records out changed what 120 places see, so their prose no longer matched; 75 of them are still busier and are written again in a session (all through the guards; three rewritten after the repeated-phrase guard refused them), the other 45 are told by the template.

## 2026-11-04

### For walkers

- Streets that met a main road no longer end in a dead end there: Ashburton Road, for one, now reaches Addiscombe Road, and the A-roads themselves can be walked, as their pavements can.
- The places along and beside the main roads are told afresh: 369 of them, written again now that the roads they meet can be walked.

### Under the hood

- A direction goes only the way it names again: taking the one way a compass point off (`nearExits`, from earlier today) is taken out, as a step the reader did not ask for.
- Trunk roads were left out of the street network since the first walk, as motorways are, so every street meeting one stopped short of it (reported on the walk, at Ashburton Road). They are walkable now unless the map says `foot=no`, which is now honoured on any way. A place along a street was named by a running count of every stretch built before it, so any change to the map renamed thousands (2,768 when trunk roads came in) and a walk kept at one was lost; it is now named by its way and the nodes its stretch runs between, which renames every such place once, and then no more. 354 places lose prose written for them, as what they see has changed, until it is written again.

## 2026-11-02

### For walkers

- `feedback` now asks, after your words, for an email address if you would like a reply. You can skip it, and the address is shown with everything else before anything is sent.
- Type `draw my walk` to see the line you have walked, drawn plainly, north up, and save it as a picture. Your walks are kept in your browser, so `draw all my walks` draws every one together.
- About now says where you can support the walk, on Ko-fi, if you would like to. The walk stays free.
- Type `feedback` to tell us what you found: a bug, an idea or a comment, in your own words. You see everything that would be sent before you say yes, and nothing is sent unless you do.
- Parks, woods, lakes and large buildings mapped as areas are now passed and named on the walk, and Guide tells more of what the map says of things: the words on them, their other names, a post box's cypher, a tree's species, a public footpath, the counties either side of a boundary stone. Over a thousand places are told afresh.

### Under the hood

- Feedback's optional reply address (`ADDRESS`, at most 254 characters, held the same on the page and in the function by a test), written into the issue as code so it is copied as written and mentions no one; the privacy page says it is kept only to reply, until the issue is dealt with.
- `draw my walk` (`adventure/drawing.ts`, `trails.ts`; `browser/trails.ts`): the walk keeps its line (`trail`, and an `id`, both kept in saves), where the map puts each stop come to; every walk's line is kept in the browser, the newest fifty. The drawing is plain SVG polylines in the page's colour, no street or word, and Guide says nothing of it, as the Auster brief asks. Its open questions settled: the reader's own route, kept between visits, drawn on asking; Guide is Guide, not the author; and "lived" stays.
- The feedback function imported the page's choices by a path without its extension, which Netlify's Deno bundler cannot find, so every deploy since #136 failed and the site stayed as it was. The handler now imports nothing (its choices held the same as the page's by a test), a test walks each edge function's imports, and the Deploy step prints Netlify's answer when it refuses.
- `feedback` (`adventure/feedback.ts`): asked in the page's voice, the words taken as typed and never counted; the site's own function (`server/feedback.ts`, `netlify/edge-functions/feedback.ts` at `/api/feedback`) checks it holds only the offered choices and files it as an issue in the private data repository with `FEEDBACK_TOKEN`, Netlify's alone. Built with `FEEDBACK_URL`; the privacy page tells of it only then.
- The Tidy branches workflow also runs when `data/tidy/request.env` changes on main, as the fetching workflows run from their requests; this one asks it to delete.
- The borough re-cut from Geofabrik's London and Surrey extracts, keeping the areas drawn as multipolygons; the newly spoken tags (`beyondKind`, #122's follow-on); prose written again for the 1,008 busier stops they change (1,000 pieces, all through the guards: 8 refused and rewritten). The snapshot moves into place in the private data repository as this merges.

## 2026-11-01

### For walkers

- The whole of Croydon is open: Selsdon, Sanderstead, New Addington, Purley, Kenley and Coulsdon join the walk, every one of the borough’s twenty areas, some 14,400 places.
- A circle you are walking is kept when you save, so a page closed halfway round goes on round the same circle.
- Quiet streets whose only record was an old postcode are told plainly, rather than at length over one line of hearsay.
- The front page can offer a mailing list: its sign-up form opens only when you press for it, and nothing is sent before.
- `look beyond` tells of the Roman roads, settlements and forts near Croydon: the road from London towards Brighton, the settlement at Croydon itself, Noviomagus at West Wickham.

### Under the hood

- Six areas’ records, and prose for their 1,739 busier stops (#118).
- The borough’s build takes 1 min 25 s rather than 3 min 10 s: what is near is looked up in a grid, never sought through the whole borough; the output is byte for byte the same (#114).
- The walk’s state is one value, saved and restored through tables the compiler holds complete, so no part can be left out of a save again (#116); the glass is saved (#115).
- The check against unfounded words reads a plural possessive (“UK Power Networks’”) as its name (#117).
- An ended postcode alone no longer makes a stop busier; 465 pieces of prose for such stops removed (#119).
- Areas drawn in OpenStreetMap as multipolygons (large parks, woods, lakes, big buildings) are read, joined and told; the Snapshot workflow can cut a downloaded extract itself. Not yet in the walk: the snapshot that holds them waits on a private repository (#122).
- The roadmap is `BACKLOG.md`; what only Benedict can do is `TODO.md` (#120, #121, #123).
- The repository is renamed `apartialguide`; every link to it follows (`REPO`).
- Snapshots and letters move to a private repository, `apartialguide-data`, which the workflows read with `DATA_TOKEN`; About says the map’s snapshot is available on request, as OpenStreetMap’s licence asks.
- Digital Britannia read from its GeoPackage, in British National Grid, converted with proj4; 40 Roman roads and sites within reach of the borough; credited on About with the Rural Settlement of Roman Britain project (#128).
- `SIGNUP_URL` on the front page: a Substack form opens in place once pressed, allowed by the policy's `frame-src` alone; any other list is linked; the privacy page says what is sent, and when (#129).
- The brand kit in `brand/`: the logo in six colourways (the page's four, black and white) as SVG and PNG, and headers for Substack, LinkedIn, X and Bluesky, drawn by `npm run brand:kit`; the dev server's leftover Svelte favicon is the mark (#130).
- Energy certificates and Geograph photographs are kept out of prose written ahead of time (`keptOutOfProse`): their records reach neither the prompt nor its key, nor make a stop busier, so fetching them changes no place's prose. Energy certificates come from the register's new search, with only `EPC_API_KEY`; it gives a house's rating and when, not its age.
- A Tidy branches workflow, run by hand, deletes branches already in main that GitHub leaves behind (those merged other than by their own pull request), listing them first unless told to delete; never main, an open pull request's branch, or one with a commit main lacks (`scripts/tidy-branches.sh`).
- The Snapshot workflow takes several extracts in `EXTRACT`, merged before the cut, as Croydon's box crosses into Surrey (the London extract alone left out 46,123 nodes beyond the borough's edge).

## 2026-10-31

### For walkers

- Croydon opened area by area: Shirley, Fairfield (from East Croydon), Woodside, Selhurst, South Norwood, Park Hill & Whitgift, Broad Green, Bensham Manor, Thornton Heath, South Croydon, Waddon, Crystal Palace & Upper Norwood and Norbury.
- Begin a walk wherever you like: in any open area, at a place or street by its name, at a postcode, at a latitude and longitude, or anywhere by chance.
- `place a glass` sets a circle down where you stand: walk it, and it keeps a record of what you met.
- Works and closures on the roads are told as you reach them, and `news` gives the day’s headlines that name the place.
- With more than two areas open, the start offers them behind one choice rather than a wall of buttons.
- A food hygiene rating still awaiting inspection is said in words, and no longer given the inspectors’ placeholder date of 1901.
- About carries a word of warning: the data may be out of date or wrong, and is not for directions or safety.
- A privacy page says what stays in your browser and what is sent, and to whom.

### Under the hood

- The whole borough is one map, enriched and opened area by area; only open areas are compiled, and the edge of the rest is named (#80, #81, #84).
- Records fetched per area, kept to that area, so no other area’s prose changes (#81, #82); an address two places share goes to the nearer (#102).
- The Deploy workflow refuses an open area whose first place the map cannot find (#103).
- The borough’s stops are built in 11 s rather than 102 s (#97); one area is narrated without visiting the rest (#86).
- Code under the AGPL, Guide’s prose under CC BY-SA 4.0, contributions signed off under the DCO, with issue forms and a guide to writing a place (#100).
- The fetching workflows run only when the commit pushed edits their request (#106, #112).
- Letters drafted for the Blitz bomb census; Digital Britannia’s terms confirmed (#107, #108, #109).

## 2026-10-30

### For walkers

- The screen can take a terminal’s colours: green, amber or red, as well as paper.
- The guide has a mark, a junction of streets turned into a prompt, and is set in Commit Mono throughout.
- Plaques and benches are read as they are written, and a stop is made beside each plaque.
- A page that does not exist answers as a text adventure answers a wall: “You can’t go that way.”

### Under the hood

- Deployed to Netlify, with previews on request (#69, #70, #71).
- The site meets The Website Specification’s required and recommended items, with a Content Security Policy on every page (#75, #76, #77).
- CI fails when a branch has fewer tests than its base (#68); pictures for the site’s social profiles (#78).

## 2026-10-29

### For walkers

- More accounts of each place: wildlife seen there, postcodes that have ended, companies registered at an address, and today’s air.

### Under the hood

- A switch for which fetched sources the walk uses (#34).

## 2026-10-28

### For walkers

- Benches, and the words written on them.
- Guide’s introduction gives an account of what Guide carries, and never names where it came from.
- The busier places are told in Guide’s own voice, in prose written ahead of time, and neighbouring places no longer repeat each other.

### Under the hood

- OpenBenches as a source (#33); Guide’s introduction from the world’s ledger (#32); five writers in Guide’s voice, with what the places next door say kept from repeating (#31).

## 2026-10-26

### For walkers

- A classic text adventure: a place in full the first time and briefly on return, names you can carry and drop, and how far you have walked as the goal.
- Walks can be saved in five slots, and picked up again.

### Under the hood

- The model is given the map in words, never raw tags (#30); prose for the world the page publishes, and published with it (#29); saves (#28); the classic engine (#27).

## 2026-10-25

### For walkers

- It is called A Partial Guide.
- Live departures at bus and tram stops, today’s weather, and where the sun and moon stand.
- More accounts: food hygiene ratings, listed buildings, planning applications, plaques, house sales and crime.
- Guide says when a step crosses from one ward into another.
- Guide carries the broken names it finds, and brings one back, out of place, when you least expect it; two names that share a word are set side by side.
- About and Settings pages, `gps`, and a prompt the on-screen keyboard can’t cover.

### Under the hood

- Published on every push to main (#20); the exported page plays again, and CI checks that it does (#25); listed trees counted per street (#24); Wikidata as another account (#13).

## 2026-10-24

### For walkers

- The first walk: Addiscombe as a text adventure, told from the map alone, remembering what the map has lost.

### Under the hood

- The walking skeleton (#1); the whole game as one self-contained page (#6); the model renderer, ready for a key (#4).
