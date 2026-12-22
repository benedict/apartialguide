# Roadmap

Features and ideas for the piece, in the order they are worth doing. What only Benedict can do (keys, decisions, words, letters) is in `TODO.md`. Done items leave this page; the pull requests are their record.

Where things stand: the whole of Croydon is walked (all twenty areas, about 14,400 stops, November 2026). The next question is not what to build but whether readers come back, so the phases below are chosen by what readers do, not by date.

## Next: make Croydon solid and findable

- **What the map holds and the walk leaves out.** Two gaps in the map's own data, done together as both mean writing again the prose of the stops they touch:
  - **Areas drawn as relations.** Large or holed areas (big parks, woods, lakes, golf courses, large buildings, school grounds) are drawn as multipolygon relations, and the snapshot keeps no relation (`server/opl.ts`), so any drawn that way is missing from the walk. Keep multipolygons, each ring assembled from its member ways, and take a fresh snapshot. First of the two, as it is things missing outright.
  - **Tags kept but never spoken.** Every tag is a fact, but `mapWords` and the template speak only some. Worth speaking, in the walk's terms: the words on a thing, read as found (`inscription`, 182; `description`, 340), its other names (`alt_name`, `official_name`, `short_name`, `name:fa`, `tunnel:name`), the reign on a post box (`royal_cypher` on 676: VR, GR, EVIIR, GVIR, EIIR), when it was built or listed (`start_date`, `listed_status`), what a tree is (`species`, `species:en`, `genus`; `leaf_type` and `leaf_cycle` on woods), what a ground is for (`sport`), public footpaths and bridleways with their references (`designation`, `prow_ref`), bridges, tunnels and streams (`bridge`, `tunnel`, `waterway`), steps counted (`step_count`), boards and art (`board_type`, `artwork_type`), and on a boundary marker the counties either side (`left:county`, `right:county`), which would give the bare “Greater London - Surrey” points their meaning. Left unspoken, as the rules ask: technical values (generator output, substations, rail safety systems) and mechanics no walker notices (roof shapes, lane markings, payment).
- **Notice when a live source goes quiet.** The live sources say nothing when they have no answer, by design, so if TfL, Open-Meteo, CelesTrak, adsb.lol or GDELT changes the shape of what it sends, the walk goes silent and every test still passes. A daily workflow asks each once for a known stop and checks the reply's shape against a schema; on a change it opens an issue rather than failing a build, as `map-check` does, since it depends on others' servers.
- **Records that fail loudly.** The same for the record sources, in batch: a source that changes its format should fail the Records workflow, not write an empty file.
- **Saved walks across versions.** A few frozen saved-walk files, picked up by the current engine in a test, so a change can never lose readers' walks unnoticed.
- **Mutation testing on the guards.** Stryker with the Vitest runner, on the code that enforces the hard rules (`render/founded.ts`, the guards in `narration.ts`, `parser.ts`, `grid.ts`, the records adapter's address matching), run by hand or weekly and incrementally, with no score to chase: a surviving mutant is a test to write.
- **The engine, step 3.** Split the engine's commands into modules by feature (the glass, routes, saves, the live sources, names carried), behind one handler and a table in place of the switch, when the next feature lands there. `server/export.ts` likewise into a file per page, as the privacy and front pages are.
- **Measure what readers do.** With counting on (`GA_MEASUREMENT_ID`, in `TODO.md`), a short page of what the counts say after a month: which commands are used, how far walks go, where they stop. It decides the next phase.

## Later: depth, chosen by what readers do

- **Take the walk out into the street.** Download a walk (a drift, or any walk) to follow on foot: a GPX track for a phone's map app (OsmAnd, Organic Maps, Komoot), and directions to print or read as you go: "At Bingham Road, turn left. 210 metres. Right into Northampton Road." The game speaks in compass points; on foot people need left and right, worked out from the change of bearing between one leg and the next (on within about 30°, then bear, turn, sharp, back). The most distinctive thing on this page. To settle first:
  - What goes in the directions: the turns alone, or Guide's words for each place too, as a handout to walk with.
  - The walk as the reader took it, doubling back and all, or tidied into a route; only the first is honest to the drift.
  - Safety, as the game walks on paper: main roads it leaves out, crossings it keeps. The directions should name the crossings, and say plainly they are no substitute for looking.
  - Made in the reader's browser from their own walk, sent nowhere, like the saves.
- **Walk a named way.** The long-distance walks that cross the borough: the Vanguard Way (from East Croydon towards the coast), the London Loop, the Wandle Trail and others. `follow the Vanguard Way` would give its next turn at each stop, as `route to` does, and a stop on it would say so ("This is the Vanguard Way, so the map says."), with how far along it the reader has come. The groundwork comes first: the map holds these ways as relations, and the snapshot keeps none (`server/opl.ts` passes over every relation), so only a few signposts and path pieces carrying the name come through today. To settle first:
  - Which relations to keep: walking and hiking routes only (`route=hiking|foot`), with their members' order, so a way can be followed end to end.
  - Where a way runs beyond the map's edge, as the Vanguard Way does: say where it goes next by name only, and that the map stops there.
  - Whether it is a third way of going beside routes and drift, or a route the reader asks for by the way's name.
  - The same relations give cycle routes, bus routes and tram lines, if wanted later.
  - The order to build it in (20 November 2026): the Wandle Trail first, as it follows a river `follow` already walks, then the Vanguard Way and the London Loop, all on Croydon's data.
- **A retro edition.** One dated tour as a Z-machine story file, playable in any interpreter and on the home computers the Z-machine was made for (the Commodore 64 and its kin through Ozmoo, the Spectrum and Amstrad through ZXZVM, the BBC Micro, old PCs through Frotz), and fit for the IF Archive. Version 3 is what 8-bit machines take comfortably (128 KB, 255 objects), so not the borough nor all of Addiscombe's 1,208 places, but a tour of about 150: the busiest stretch, each place told once with a few things to examine. Generated from the compiled world into Inform 6 with PunyInform (a library made for small games on 8-bit machines), built as a `.z3` and a C64 disk image. It keeps the records, Guide's voice, chance and saving; it loses everything live (weather, departures, news, the sky), the map, drawing the walk and most of the engine's finer turns, and is frozen at its date like a snapshot. To settle first:
  - Which 150 places, and in what order: the tour's, or a walk of its own.
  - How much of the engine to carry over (brief on return, framing, drift), as each is written again in Inform.
  - The ports' limits, checked on each machine before promising it.
- **Long walks and pilgrimages beyond London.** Once a named way can be followed, a walk of its own along one, cut as a band either side of its line rather than a box (a box from Skipton to Penrith is some 80 by 50 km, mostly ground the way never sees), each checked first to be drawn as a named route on the map. In order:
  - **Hadrian's Wall Path**, coast to coast: in England alone, thick with scheduled monuments, and the Roman sources (Digital Britannia) already in.
  - **Lady Anne's Way**, Skipton to Penrith, about 100 miles past the castles Lady Anne Clifford restored (Skipton, Brougham, Brough, Appleby, Pendragon). Her story is the books'; Guide tells only what the records hold of each castle.
  - **The Pilgrims' Way and the North Downs Way**, Winchester to Canterbury: the North Downs Way runs just south of Croydon, so a walk could leave the borough and go on along it.
  - **The Northern Saints Trails** into Durham Cathedral, beside Underland's Weardale, where the mines caution is already built.
  - **St Cuthbert's Way**, Melrose to Holy Island, about 100 km, more than half of it in Scotland: it waits on Scottish sources (Historic Environment Scotland for listings, the register's reach widened past England), and on a caution like the mines' for the crossing to Holy Island, which the tide covers: Guide never gives a crossing time or suggests a crossing, and the walk reads the records, not the tide.
  - The Lake District's corpse roads, if the map names them.
- **Slow Ways.** The national network of walking routes between neighbouring towns and villages, made and checked by walkers: eight touch Croydon (to Crystal Palace, Elmers End, Mitcham, New Addington, Norbury, Purley, Selsdon and Wallington, each some 5 to 8 km). `follow the Slow Way to Purley` would work as a named way does, the route's own line drawn over the map's stops, and a walk could end where a Slow Way leaves the borough, naming the place it goes on to. Waiting on permission (`TODO.md`): its routes are for personal, non-commercial use, © Crown Copyright / Ordnance Survey, so a public walk needs a written yes from Slow Ways CIC, unless it publishes them under an open licence first, as it has said it means to (CC BY-SA 4.0 for routes, ODbL for the network). To settle first:
  - Its routes are drawn lines, not the map's ways: each needs matching to the street network (the nearest stops along it), and a stretch that leaves the map's paths told plainly as such.
  - Which version: verified routes only (three good reviews), or every route with its status said.
  - Credited on About as its licence asks, and never named by Guide.
- **An audio version.** Guide read aloud, for listening on the walk itself or with the screen off. Three ways, each a different piece:
  - **The browser's own voice** (the Web Speech API): free, and nothing to build beyond a `read aloud` setting, but the voice is the device's and varies, and on some phones and in Chrome the text is sent to the vendor's servers to be spoken, so the privacy page would need to say so, and Settings to offer it off by default.
  - **Recorded ahead of time**, like the prose: each busier place's prose read once by a synthetic voice (or by a person, as anyone can already write a place), kept as audio files served from the tiles, so the voice is Guide's own and the same everywhere. It costs per minute, and audio must be made again whenever a place's prose is, so it waits on the map being settled; the template's places, which change with every hour (lamps, the sun, departures), stay spoken by the browser or unspoken.
  - **An audio walk**: a set walk, such as the tour, as one recording to download and follow on foot, with the turns from "Take the walk out into the street". The most finished of the three, and the least the game: it fixes one walk where the page offers drift.
    To settle first: whether the audience is people walking (then the audio walk, with the safety lines the directions carry) or people who would rather listen (then the browser's voice, which also serves those who cannot easily read the screen; the page should first be checked with a screen reader, which may already serve them better); whose voice Guide has, and whether a synthetic one should be said to be, as About says of the prose; and that nothing heard may say more than the facts, so the recording is of the stored words, never a voice that improvises.
- **An Alexa version.** The walk played by voice on an Amazon Echo: "Alexa, open A Partial Guide", then "go north-east", "look", "drift", with Guide's words spoken back. Text adventures suit a speaker well, as the game is already turns of words, but it is a different piece of engineering from everything else here, and the audio version above should be settled first, as it decides Guide's voice. To settle first:
  - **Where the game runs.** The walk plays in the reader's browser; a skill has no browser, so the engine and the world would run in a function the site keeps (as the feedback function is), opening tiles as the walk goes, and a walk would be kept there, by Amazon's user id, not in the reader's browser: the first thing the site would hold about a reader, for the privacy page to say and the reader to be able to erase.
  - **The live sources.** The weather, departures and the rest are asked from the reader's browser today, for the map's places; from a skill they would be asked by the site's function, so the rule changes, and each source's terms looked at again for being asked by a server.
  - **What Amazon hears.** Everything said to it, the commands included, goes to Amazon and is kept under its policy; the skill needs a privacy policy of its own for certification, and the walk's promise that what is typed is never counted no longer holds in the same way.
  - **What a voice can carry.** Prose of 100 words is long to hear; exits by compass point are hard to say and to hear; `gps`, `draw my walk`, the camera and buttons have no place. The voice version may want short replies, exits said as "two ways: north-east along Bingham Road, or back", and the long telling on asking.
  - **Whether to build it at all.** Skills cost little to publish but take upkeep, Amazon has changed Alexa much (Alexa+), and Google closed its equivalent in 2023. The cheaper way to the same thing may be a voice mode in the page itself: the browser's own speech, heard and spoken, on a phone with the screen off.
- **The glass, further.** Offer its record as a picture to keep or share (the social script's type and colours); quote a plaque's words in the record as a plaque's.
- **More of the classic engine.** A walk's end ("you have walked as far as Guide remembers" at the last mark).
- **A Roman road in a room.** Once Digital Britannia's layers are in (`TODO.md`), Guide could tell its conjectured London–Brighton road, as hearsay, at stops within a few metres of its line, not only when the reader looks beyond.
- **The Blitz in the walk**, if a source allows it (`TODO.md`: Croydon Archives, Surrey History Centre, Bomb Sight): where bombs fell, as hearsay, at the stops nearest.
- **When houses were built, and photographs**, once their keys are in (`TODO.md`): energy certificates on examining a house, Geograph titles standing alone.
- **A step-free way.** The map knows kerbs (`kerb`: lowered, flush, raised), steps and how many (`step_count`), handrails, ramps and tactile paving. `route to X step-free` would plan a way that keeps to lowered kerbs and leaves out steps, and say where the map does not know, as it often will not. Worth asking first whether readers who need it would use a walk to find it, and saying plainly it is no substitute for knowing the way.
- **The inline map on the SvelteKit reader.** The exported page has it; the dev reader does not.

## Later: others on the walk

Worth it only with readers enough to meet; with few, these are empty rooms.

- **Real-time characters.** Other readers on the walk at the same time, whom you can meet and talk to. To settle first:
  - Who are they to Guide? Guide speaks only from data, so another reader is not a fact Guide can describe; they would speak for themselves.
  - Where do they meet: at the same stop only, or within earshot along a street?
  - What is said, and is any of it kept? Moderation, privacy, and whether a reader can stay unseen.
  - What carries it: a shared service (WebSockets, or an artifact's shared state). Today the site is static.
- **Record a memory here.** A reader leaves a few words at a stop, and later readers meet them there. To settle first:
  - **Whose words.** Read as found, as a bench's words are ("Someone left word here: “…”"), never in Guide's voice, and never feeding the prose written ahead of time.
  - **Where they live.** A store of their own (a database behind a function), not the repository.
  - **Moderation.** Hold each until it is read and approved, or show it only to the one who left it until then.
  - **Privacy.** No names of private people, nothing kept about who left it beyond what moderation needs, and the privacy page first.
  - **Scale.** One per reader per stop, a few lines, shown at most one or two at a time.
- **Ride the bus, in real time.** At a stop with departures, `wait for the 289` and `board` when it is due; the reader travels with that bus, told each stop as TfL predicts it is reached, and `get off` at the next. To settle first:
  - What "real time" means: the ride takes as long as the bus does (the slowness is the point), or a stop a move.
  - What Guide says on board: only the stops TfL names and when, the line and its destination; between mapped stops, Guide says the map has nothing.
  - Beyond the map's edge: ride on, told only as stop names and hearsay, or step off at the last mapped stop?
  - Whether TfL lets a page follow one vehicle (`/Vehicle/{id}/Arrivals`) from the browser; check its CORS before building. Trams the same, by line.
  - Whether riding counts as distance walked: probably not; a separate `Ridden:`, or nothing.

## Later: breadth

- **London, borough by borough.** Planned in the doc "A Partial Guide: London, borough by borough". Needs routes in tiles (today `routes.json` is the whole network at once) and borders from one London extract, so a walk crosses into the next borough as it crosses a ward. At Croydon's rate the prose is about thirty times the writing; worth it only if Croydon holds readers.
- **Lost rivers of London.** A walk along the rivers London buried, built on `follow` and the buried rivers told under your feet, which already work wherever there is a snapshot. The River count (`rivers.yml`, 9 November 2026) found the map draws them underground for kilometres: the Moselle 15.7 km, the Tyburn 12.1 km (none of it in the open), the Westbourne 12.5 km and the Fleet 10.6 km under two names each, the Neckinger 3 km, the Walbrook 1.7 km; Haringey has the most (35.8 km). The Effra is barely drawn (133 m) and stays so: no open source draws the others' lost courses (the Environment Agency's river network is licensed, not open), and they are never reconstructed from books. Needs a snapshot of the boroughs a river runs through (Camden and Westminster for the Tyburn, Westbourne and Fleet; Haringey for the Moselle), so it rides on London, borough by borough, or comes first as a walk of those boroughs alone. To settle: whether it is its own walk (with Underland and Albion) or a lens on the borough walks; whether canal tunnels (Islington, Regent's Canal) are left out; and how a river under two names (“The Fleet”, “River Fleet”) is followed, the names spoken as found.

## Sources to verify

Each is still to verify, by the same questions before any fetcher: who keeps it and under what licence, whether it can be downloaded or asked without a key, what geography it is kept at (a point or an address the map has, or only a whole area), how often it changes, and what personal detail would have to be taken out where it is fetched. Most were found behind Soundings (data.good-ship.co.uk, The Good Ship; code at github.com/tomcwxyz/soundings, AGPL), reviewed 19 December 2026: an aggregator, with no public API documented and the licences beneath it not stated, so not a source itself; any of these is taken from its keeper.

- **360Giving grants** (GrantNav). Grants to organisations here, each dated, with an amount and what it was for: “A grant of £12,000 was given in March 2025 for …”. Mostly CC BY, licence by publisher. To check: whether a grant gives the place it was spent or only the recipient's registered address, and how many publishers' grants are open enough to keep. The likeliest of these to fit.
- **Charity Commission register** (England and Wales; OGL), with FindThatCharity for joining across registers. To check: the same rule as companies, told only at a shop, office or other premises the map has, since a small charity's address is often a home (Soundings strips small charities' names for this reason).
- **Give Food** (givefood.org.uk), food banks and their donation points, by an open API. Not behind Soundings, and unchecked: its licence, and whether a food bank's place is a building the map has.
- **Food banks, GP practices, schools and parks**, as Soundings lays them on its map. Its sources for these are not named; the map already has many of them. To check: which keepers (NHS ODS for GPs, Get Information About Schools for schools), and what they hold that the map does not (a school's type and age range, a practice's list size).
- **Indices of Multiple Deprivation 2025** (MHCLG; OGL), by LSOA: the overall score and decile, the domains (income, employment, education, health) and IDACI and IDAOPI. To check, before the data: whether Guide should tell a reader how deprived a neighbourhood is ranked at all. It is an area's ranking, not a record of a place, and told on coming into one it would stigmatise a street. Likely left out; a decision for Benedict.
- **Welsh Index of Multiple Deprivation 2025.** Behind Soundings; no use in England, kept here only so the list is whole.
- **Priority Places for Food** (Consumer Data Research Centre, University of Leeds), by LSOA: supermarket proximity and access, online grocery access, non-supermarket provision, family food support, fuel poverty. To check: its licence (CDRC data is often by application), and the same question as deprivation.
- **ONS population**, by area: people under 18 and 65 and over, density, households, lone parents, and those not identifying as “White: British”, from the Census 2021 and the Annual Population Survey. To check: what a walk gains from an area's counts at all, and that ethnicity by area stays out.
- **Friends of the Earth green space**, by area: access to green space, green and open space and private gardens per person, a green space deprivation score. To check: its licence, and whether the map's own parks already say as much.
- **Air quality and sport and activity data**, named in Soundings' status, sources not named. The air as modelled is already in (LAEI). To check: what Soundings uses, and whether it is measured (a monitoring site, a point) rather than modelled.
- **Soundings' corpus.** The questions people asked of places, cleaned of personal detail and published monthly under CC BY 4.0, by postcode sector. Hearsay of a kind (“Someone asked here: …”). To check: whether a question asked of a sector says anything of a stop, and whether readers' own words, even cleaned, belong in the walk.

## Sources not possible as feeds

- The WWII bomb census (no download, non-commercial licence), CWGC civilian war dead (needs a written licence), Defra road noise (bulk files only, modelled).

## Known gaps, as found

- No flood zone or recorded flood lies in the borough's box (the same queries by the Thames find them): the fetchers are kept, the stores are empty.
- The template says "is a garages" of a plural kind, as the map gives it.
- The GLA tree list holds only TfL's highway trees here; Croydon Council's are not in it.
- Past maps cover only the first, smaller box: Overpass refuses automated use for the history.
- Some stops hold only a power cable (“Beddington–Rowdown 2”) or the borough's edge (“Greater London - Surrey”) and are told much alike.
