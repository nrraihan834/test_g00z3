// Characters, roadmap and text content, plus image locations.
// To add a character: put its image in assets/characters/ and add one line to C below
// and one path to IMGS (same order).
const IMGS=[
"assets/characters/01-captain-drip.webp",
"assets/characters/02-slime-ronin.webp",
"assets/characters/03-void-goo.webp",
"assets/characters/04-phantom-drip.webp",
"assets/characters/05-beat-drip.webp",
"assets/characters/06-goo-cruiser.webp",
"assets/characters/07-chillz.webp",
"assets/characters/08-bubble-trouble.webp",
"assets/characters/09-glitch.webp",
"assets/characters/10-lantern.webp",
"assets/characters/11-pinky.webp",
"assets/characters/12-root.webp",
"assets/characters/13-bubble.webp",
"assets/characters/14-kitsu.webp",
"assets/characters/15-trip.webp",
"assets/characters/16-razor.webp",
"assets/characters/17-nox.webp",
"assets/characters/18-drip.webp",
"assets/characters/19-void.webp",
"assets/characters/20-onyx.webp"
];
const LOGO="assets/logo.webp";
const HERO=["assets/hero/hero-1.webp", "assets/hero/hero-2.webp", "assets/hero/hero-3.webp", "assets/hero/hero-4.webp", "assets/hero/hero-5.webp", "assets/hero/hero-6.webp"];
const HX=[0,1,13,10,15,19];   // which characters the hero slideshow shows (position in IMGS)
/* name, title, personality, mystery, quote */
const C=[
["Captain Drip","The Lost Pirate","Fearless, greedy, mysterious","He sailed through forgotten seas searching for a treasure nobody believed existed. They say he found something far stranger than gold. Now he guards a secret buried beneath the waves, and his pipe never stops smoking.",""],
["Slime Ronin","The Wandering Samurai","Disciplined, quiet, honorable","Once a guardian of an ancient order, he disappeared after his entire clan vanished overnight. He travels alone, carrying a blade he refuses to draw. Some say he is still searching for the last member of his clan.",""],
["Void Goo","The Cosmic Drifter","Curious, unpredictable, distant","His spaceship vanished somewhere beyond the edge of the known universe. When he finally returned, nobody recognized the stars in his eyes. He remembers the journey, but refuses to reveal what followed him home.",""],
["Phantom Drip","The Silent Shadow","Secretive, clever, intimidating","Nobody knows where he came from. He appears in places just before something strange happens, then disappears without a trace. His purple flames never burn out, and neither does his mysterious past.",""],
["Beat Drip","The Underground DJ","Laid-back, creative, effortlessly cool","He discovered a sound nobody else could hear. Ever since, he has been mixing strange frequencies from another dimension. Rumor has it that one of his unreleased tracks can make the whole universe vibrate.",""],
["Goo Cruiser","The Street Rebel","Rebellious, playful, fearless","Rules were never his thing. He spends his days skating through the streets, leaving pink slime trails wherever he goes. Nobody has ever beaten him in a race, mostly because nobody can catch him.",""],
["Chillz","The Lazy Genius","Relaxed, sarcastic, surprisingly smart","He looks like he has absolutely nothing going on. But behind that sleepy eye is a mind full of wild ideas. He rarely speaks, never rushes, and somehow always knows what’s coming next.",""],
["Bubble Trouble","The Chaos Maker","Mischievous, energetic, unpredictable","One bubble, one big problem. He once blew a bubble so enormous that it swallowed an entire room. He claims it was an accident. Nobody believes him, especially after he started doing it again.",""],
["Glitch","The Digital Mystery","Strange, curious, unpredictable","He wasn’t born. He appeared. A strange glitch in a world that was never meant to exist. Half of him seems to belong somewhere else, and sometimes even he forgets which side is real.",""],
["Lantern","The Last Wanderer","Calm, thoughtful, mysterious","He wanders through places that no longer appear on any map. His lantern carries a strange light that never fades, even in complete darkness. They say he is searching for a place that disappeared long before he was born.",""],
["Pinky","The Daydreamer","Lazy, playful, unpredictable","Pinky always carries a pink bubble, and nobody knows what is inside. Some believe it holds a memory that could change the history of the entire g00z universe.","Don’t pop my bubble. You might not like what’s inside."],
["Root","The Forgotten King","Wise, mysterious, protective","Root was once king of the lost Slime Kingdom. Every stone in his crown holds the memory of a vanished realm. He keeps searching for his kingdom, but never tells anyone why it fell.","A kingdom can fall. Its secrets never do."],
["Bubble","The Potion Keeper","Curious, intelligent, experimental","Tiny jellyfish drift inside Bubble’s glass helmet. He once brewed a potion that could bring lost memories back to life, but after the experiment he forgot his own name.","Every experiment costs something. Mine took my name."],
["Kitsu","The Masked Wanderer","Calm, honorable, secretive","Kitsu never shows his face. His fox mask holds the memory of an old Guardian. At night the mask speaks on its own, and Kitsu never answers.","Some faces are better left forgotten."],
["Trip","The Three-Eyed Glitch","Strange, curious, unpredictable","Trip’s three eyes see three different times: the past, the present, and a future that may never happen. When all three open at once, he loses track of his own existence.","I saw you before you knew I existed."],
["Razor","The Last Outlaw","Fearless, rebellious, aggressive","Razor was once the most dangerous outlaw in Slime City. The cross bandage on his face marks an old battle. He is still waiting on unfinished revenge.","I don’t run from trouble. Trouble runs from me."],
["Nox","The Silent Frequency","Quiet, creative, observant","Nox hears a frequency no other g00z can hear. His headphones aren’t for music, they keep that strange signal under control. Nobody knows who sends it.","The silence is louder than you think."],
["Drip","The Street Phantom","Chill, confident, street-smart","Drip is never seen in the same place twice. A strange symbol hides under his cap, and the same symbol appears on the walls of the old city. Nobody knows where he comes from.","You saw me once. That’s all you get."],
["Void","The Unwanted Experiment","Unstable, lonely, misunderstood","Void came from a failed experiment. His three eyes belong to three separate consciousnesses that sometimes talk to each other and sometimes fight for control of his body.","Which one of us is the real me?"],
["Onyx","The Cursed Samurai","Proud, disciplined, ruthless","Onyx’s samurai mask belongs to a cursed warrior. Onyx believes he controls it, but the mask is slowly taking over his memories and identity.","I wear the mask. But who wears me?"]
];
/* title, status, text, bullets */
const R=[
["X and website","Completed","The project’s X presence and official website have been established.",[]],
["Artwork development","Completed","The g00z visual identity and character artwork direction have been established. Character personalities and individual stories are being developed.",[]],
["Community building","In progress","The focus is on growing the people around g00z:",["Build the g00z community","Welcome early supporters","Create opportunities for members to participate","Establish a strong community identity","Encourage interaction and engagement"]],
["Collaborations","Upcoming","The focus is on growing the universe through partnerships:",["Collaborate with other NFT projects","Establish partnerships with communities","Explore creative collaborations","Expand g00z through shared projects"]],
["Mint information","To be announced","Official mint information will be shared here once it is announced: mint details, supply information, schedule, official links, and important participation information. Nothing has been confirmed yet.",[]],
["Utilities and future development","Future","The direction g00z may take as the universe grows:",["Holder-focused experiences","Exclusive community activities","Character-based experiences","Interactive digital experiences","Future ecosystem integrations","Additional opportunities for collection holders"],"These are future possibilities, not confirmed promises. The universe is designed to grow over time."]
];
const A=[
["Our universe","One connected world where every creature, outfit, and secret belongs to the same strange history. Nobody knows where the g00z came from, and many of them seem to hold a piece of the answer.",[2,11]],
["Our characters","Every g00z has a name, a personality, and a hidden mystery. A pirate, a forgotten king, a potion keeper, and a street phantom all live in the same world, and none of them sound alike.",[0,13]],
["Our art direction","Glossy, jelly-like bodies, bold black outlines, strong white highlights, and expressive faces. Outfits and accessories show who each character is, from streetwear to ancient armor.",[5,14]],
["Our storytelling","Each profile gives a character’s personality, its secret, and in many cases a line it would say. The stories are written to connect, so the universe feels bigger than any single character.",[18,19]],
["Our vision","g00z is the beginning of a universe that can keep expanding through its characters, community, and future experiences. Each new step will follow what can actually be built.",[10,17]]
];
const U=[
["Holder experiences","Experiences designed around people who hold a g00z. The shape of these is still being explored."],
["Community activities","Challenges, polls, and creative events that let the community take part in the universe."],
["Character experiences","New ways to meet the characters, such as extended stories and appearances built around their secrets."],
["Interactive digital experiences","Playful digital features that let visitors explore the g00z world beyond the gallery."],
["Ecosystem integrations","Possible connections with other projects and tools on Robinhood Chain, if and when they make sense."],
["Holder opportunities","Additional opportunities for collection holders, announced only once they are real and ready."]
];
