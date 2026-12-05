/* Roster data for WoW Forever. Edit this file when Forever changes.
   Status: pre-launch. Class/buff scope follows the 15 Oct 2026 beta notes;
   boss names come from game files (the raid challenge criteria) and are not
   an official run order. Raids unlock 9 Dec 2026.

   NEVER reorder SPECS: a spec's position is its letter in saved links.
   Append new specs at the end only. */

var ROST = {};

ROST.wowhead = function (q) {
  return 'https://www.wowhead.com/forever/search?q=' + encodeURIComponent(q);
};
ROST.hub = 'https://www.wowhead.com/forever/guide/raids-overview-hub-dates-locations';

ROST.RAIDS = [
  { key: 'bd', name: 'Barrow Deeps', size: 10, icon: 'raid-bd',
    where: 'Mount Hyjal. Entrances through Mount Hyjal, Winterspring and Blackmaw Hold.',
    gate: 'No attunement. The last three bosses sit behind the Brooch of the Wardens (Watchers reputation).',
    bosses: ['Chillhowl', 'Khalith the Dreadspinner', 'Amethrax', 'Ravus and Darlissa',
             'Elder Tangleclaw', 'Well of Sorrow', "Del'lynar Songwood", 'Sonya Darkhallow'] },
  { key: 'hs', name: 'Hyjal Summit', size: 20, icon: 'raid-hs',
    where: 'Summit of Mount Hyjal, near Nordrassil.',
    gate: 'No attunement.',
    bosses: ['Bandalar', 'Time-Lost Battalion', 'Old Gloomlurker', 'Kathris the Haunted',
             'Elder Minderei', 'Council of Thorns', 'The Wild King', 'Ancient of Decay',
             'Sylvestris Dusksong', 'Gharalis the Abyssal', 'Anara Chillwind',
             'Tracker Stillwind', 'Nythus the Dreadbound'] },
  { key: 'ony', name: "Onyxia's Lair", size: 40, icon: 'raid-ony',
    where: 'Dustwallow Marsh.',
    gate: 'Attunement quest chain required.',
    bosses: ['Onyxia'] }
];

ROST.CLASSES = [
  { key: 'warrior', name: 'Warrior', color: '#C69B6D' },
  { key: 'paladin', name: 'Paladin', color: '#F48CBA' },
  { key: 'hunter',  name: 'Hunter',  color: '#AAD372' },
  { key: 'rogue',   name: 'Rogue',   color: '#FFF468' },
  { key: 'priest',  name: 'Priest',  color: '#FFFFFF' },
  { key: 'shaman',  name: 'Shaman',  color: '#0070DD' },
  { key: 'mage',    name: 'Mage',    color: '#3FC7EB' },
  { key: 'warlock', name: 'Warlock', color: '#8788EE' },
  { key: 'druid',   name: 'Druid',   color: '#FF7C0A' }
];

/* role: tank | heal | melee | ranged. gives: buff keys this spec adds on top
   of its class's. */
ROST.SPECS = [
  { key: 'war-arms',    cls: 'warrior', name: 'Arms',          role: 'melee',  icon: 'ability_warrior_savageblow' },
  { key: 'war-fury',    cls: 'warrior', name: 'Fury',          role: 'melee',  icon: 'ability_warrior_innerrage' },
  { key: 'war-prot',    cls: 'warrior', name: 'Protection',    role: 'tank',   icon: 'ability_warrior_defensivestance' },
  { key: 'pal-holy',    cls: 'paladin', name: 'Holy',          role: 'heal',   icon: 'spell_holy_holybolt' },
  { key: 'pal-prot',    cls: 'paladin', name: 'Protection',    role: 'tank',   icon: 'spell_holy_devotionaura' },
  { key: 'pal-ret',     cls: 'paladin', name: 'Retribution',   role: 'melee',  icon: 'spell_holy_auraoflight' },
  { key: 'hun-bm',      cls: 'hunter',  name: 'Beast Mastery', role: 'ranged', icon: 'ability_hunter_beasttaming' },
  { key: 'hun-mm',      cls: 'hunter',  name: 'Marksmanship',  role: 'ranged', icon: 'ability_marksmanship', gives: ['ap'] },
  { key: 'hun-surv',    cls: 'hunter',  name: 'Survival',      role: 'melee',  icon: 'ability_hunter_swiftstrike' },
  { key: 'rog-assn',    cls: 'rogue',   name: 'Assassination', role: 'melee',  icon: 'ability_rogue_eviscerate' },
  { key: 'rog-combat',  cls: 'rogue',   name: 'Combat',        role: 'melee',  icon: 'ability_backstab' },
  { key: 'rog-sub',     cls: 'rogue',   name: 'Subtlety',      role: 'melee',  icon: 'ability_stealth' },
  { key: 'pri-disc',    cls: 'priest',  name: 'Discipline',    role: 'heal',   icon: 'spell_holy_powerwordshield' },
  { key: 'pri-holy',    cls: 'priest',  name: 'Holy',          role: 'heal',   icon: 'spell_holy_guardianspirit' },
  { key: 'pri-shadow',  cls: 'priest',  name: 'Shadow',        role: 'ranged', icon: 'spell_shadow_shadowwordpain', gives: ['weaving', 'darkinsp'] },
  { key: 'sha-ele',     cls: 'shaman',  name: 'Elemental',     role: 'ranged', icon: 'spell_nature_lightning' },
  { key: 'sha-enh',     cls: 'shaman',  name: 'Enhancement',   role: 'melee',  icon: 'spell_nature_lightningshield' },
  { key: 'sha-resto',   cls: 'shaman',  name: 'Restoration',   role: 'heal',   icon: 'spell_nature_magicimmunity', gives: ['manatide'] },
  { key: 'mag-arcane',  cls: 'mage',    name: 'Arcane',        role: 'ranged', icon: 'spell_holy_magicalsentry' },
  { key: 'mag-fire',    cls: 'mage',    name: 'Fire',          role: 'ranged', icon: 'spell_fire_firebolt02', gives: ['scorch'] },
  { key: 'mag-frost',   cls: 'mage',    name: 'Frost',         role: 'ranged', icon: 'spell_frost_frostbolt02', gives: ['chill'] },
  { key: 'lock-aff',    cls: 'warlock', name: 'Affliction',    role: 'ranged', icon: 'spell_shadow_deathcoil' },
  { key: 'lock-demo',   cls: 'warlock', name: 'Demonology',    role: 'ranged', icon: 'spell_shadow_metamorphosis' },
  { key: 'lock-destro', cls: 'warlock', name: 'Destruction',   role: 'ranged', icon: 'spell_shadow_rainoffire' },
  { key: 'dru-bal',     cls: 'druid',   name: 'Balance',       role: 'ranged', icon: 'spell_nature_starfall', gives: ['scrit'] },
  { key: 'dru-cat',     cls: 'druid',   name: 'Cat',           role: 'melee',  icon: 'ability_druid_catform', gives: ['mcrit'] },
  { key: 'dru-bear',    cls: 'druid',   name: 'Bear',          role: 'tank',   icon: 'ability_racial_bearform', gives: ['mcrit', 'demo'] },
  { key: 'dru-resto',   cls: 'druid',   name: 'Restoration',   role: 'heal',   icon: 'spell_nature_healingtouch' }
];

/* What every spec of a class brings. */
ROST.CLASS_GIVES = {
  warrior: ['ap', 'armor', 'demo', 'tclap'],
  paladin: ['kings', 'wisdom', 'might', 'salv', 'aura', 'judge', 'dispel', 'poison', 'disease'],
  hunter:  ['mark', 'scorpid', 'tranq', 'aspect', 'cc'],
  rogue:   ['armor', 'cc'],
  priest:  ['stam', 'spirit', 'shprot', 'dispel', 'disease'],
  shaman:  ['strag', 'wf', 'resist', 'spring', 'poison', 'disease'],
  mage:    ['int', 'decurse', 'cc'],
  warlock: ['elements', 'reck', 'cos', 'summon', 'stone', 'cc'],
  druid:   ['motw', 'ff', 'bres', 'innervate', 'decurse', 'poison']
};

/* scope (5 Dec 2026, split at the user's word): party (the long buffs cast
   before a pull: Fortitude, Intellect, Blessings), combat (up during the
   fight: shouts, auras, totems, Aspect), debuff (on the target), utility.
   group: covers only the caster's own group of five, counted per group.
   nth: needs that many of the class, because each one casts only one
   (Greater Blessings, curses). */
ROST.BUFFS = [
  { key: 'ap',      scope: 'combat', fx: 'attack',  name: 'Attack Power',        by: 'Battle Shout (Warrior), Trueshot Aura (Marksmanship)', icon: 'ability_warrior_battleshout', q: 'Battle Shout' },
  { key: 'mcrit',   scope: 'combat', fx: 'attack',  name: 'Melee and ranged crit', by: 'Leader of the Pack (Feral)', icon: 'spell_nature_unyeildingstamina', q: 'Leader of the Pack' },
  { key: 'scrit',   scope: 'combat', fx: 'spell',  name: 'Spell crit',          by: 'Moonkin Aura (Balance)', icon: 'spell_nature_moonglow', q: 'Moonkin Aura' },
  { key: 'strag',   scope: 'combat', fx: 'stats',  name: 'Strength and Agility', by: 'Strength of Earth, Grace of Air (Shaman)', icon: 'spell_nature_earthbindtotem', q: 'Strength of Earth Totem' },
  { key: 'wf',      scope: 'combat', fx: 'attack',  name: 'Weapon totem',        by: 'Windfury or Flametongue (Shaman)', icon: 'spell_nature_windfury', q: 'Windfury Totem' },
  { key: 'resist',  scope: 'combat', fx: 'survival',  name: 'Resistance totems',   by: 'Fire, Frost, Nature Resistance (Shaman)', icon: 'spell_nature_stoneskintotem', q: 'Resistance Totem' },
  { key: 'stam',    scope: 'party', fx: 'survival',   name: 'Stamina',             by: 'Power Word: Fortitude (Priest)', icon: 'spell_holy_wordfortitude', q: 'Power Word: Fortitude' },
  { key: 'spirit',  scope: 'party', fx: 'mana',   name: 'Spirit',              by: 'Divine Spirit (Priest)', icon: 'spell_holy_divinespirit', q: 'Divine Spirit' },
  { key: 'shprot',  scope: 'party', fx: 'survival',   name: 'Shadow Protection',   by: 'Priest', icon: 'spell_shadow_antishadow', q: 'Shadow Protection' },
  { key: 'motw',    scope: 'party', fx: 'stats',   name: 'Mark of the Wild',    by: 'Druid', icon: 'spell_nature_regeneration', q: 'Mark of the Wild' },
  { key: 'int',     scope: 'party', fx: 'mana',   name: 'Intellect',           by: 'Arcane Intellect (Mage)', icon: 'spell_holy_magicalsentry', q: 'Arcane Intellect' },
  { key: 'kings',   scope: 'party', fx: 'stats',   name: 'Blessing of Kings',   by: 'First Paladin', icon: 'spell_magic_greaterblessingofkings', q: 'Blessing of Kings', nth: 1, cls: 'paladin' },
  { key: 'wisdom',  scope: 'party', fx: 'mana',   name: 'Blessing of Wisdom',  by: 'Second Paladin', icon: 'spell_holy_sealofwisdom', q: 'Blessing of Wisdom', nth: 2, cls: 'paladin' },
  { key: 'might',   scope: 'party', fx: 'attack',   name: 'Blessing of Might',   by: 'Third Paladin', icon: 'spell_holy_fistofjustice', q: 'Blessing of Might', nth: 3, cls: 'paladin' },
  { key: 'salv',    scope: 'party', fx: 'survival',   name: 'Salvation',           by: 'Paladin, held beside a Blessing', icon: 'spell_holy_sealofsalvation', q: 'Blessing of Salvation' },

  { key: 'aura',    scope: 'combat', fx: 'survival', group: true, name: 'Paladin aura',        by: 'Paladin in the group', icon: 'spell_holy_devotionaura', q: 'Devotion Aura' },
  { key: 'spring',  scope: 'combat', fx: 'mana', group: true, name: 'Mana Spring',         by: 'Shaman in the group', icon: 'spell_nature_manaregentotem', q: 'Mana Spring Totem' },
  { key: 'manatide', scope: 'combat', fx: 'mana', group: true, name: 'Mana Tide',          by: 'Restoration Shaman in the group', icon: 'spell_frost_summonwaterelemental', q: 'Mana Tide Totem' },
  { key: 'aspect',  scope: 'combat', fx: 'attack', group: true, name: 'Hunter Aspect',       by: 'Aspect of the Wild (Hunter in the group)', icon: 'spell_nature_protectionformnature', q: 'Aspect of the Wild' },
  { key: 'darkinsp', scope: 'combat', fx: 'spell', group: true, name: 'Dark Inspiration',   by: 'Shadow Priest in the group', icon: 'spell_shadow_twilight', q: 'Dark Inspiration' },

  { key: 'armor',   scope: 'debuff', fx: 'vuln', name: 'Armor reduction',    by: 'Sunder Armor (Warrior), Expose Armor (Rogue)', icon: 'ability_warrior_sunder', q: 'Sunder Armor' },
  { key: 'ff',      scope: 'debuff', fx: 'vuln', name: 'Faerie Fire',        by: 'Druid', icon: 'spell_nature_faeriefire', q: 'Faerie Fire' },
  { key: 'elements', scope: 'debuff', fx: 'vuln', name: 'Curse of the Elements', by: 'First Warlock', icon: 'spell_shadow_chilltouch', q: 'Curse of the Elements', nth: 1, cls: 'warlock' },
  { key: 'reck',    scope: 'debuff', fx: 'vuln', name: 'Curse of Recklessness', by: 'Second Warlock', icon: 'spell_shadow_unholystrength', q: 'Curse of Recklessness', nth: 2, cls: 'warlock' },
  { key: 'cos',     scope: 'debuff', fx: 'vuln', name: 'Curse of Shadow',    by: 'Third Warlock', icon: 'spell_shadow_curseofachimonde', q: 'Curse of Shadow', nth: 3, cls: 'warlock' },
  { key: 'weaving', scope: 'debuff', fx: 'vuln', name: 'Shadow Weaving',     by: 'Shadow Priest', icon: 'spell_shadow_blackplague', q: 'Shadow Weaving' },
  { key: 'scorch',  scope: 'debuff', fx: 'vuln', name: 'Fire Vulnerability', by: 'Improved Scorch (Fire Mage)', icon: 'spell_fire_soulburn', q: 'Improved Scorch' },
  { key: 'chill',   scope: 'debuff', fx: 'vuln', name: "Winter's Chill",     by: 'Frost Mage', icon: 'spell_frost_chillingblast', q: "Winter's Chill" },
  { key: 'demo',    scope: 'debuff', fx: 'survival', name: 'Attack Power reduction', by: 'Demoralizing Shout (Warrior), Demoralizing Roar (Bear)', icon: 'ability_warrior_warcry', q: 'Demoralizing Shout' },
  { key: 'tclap',   scope: 'debuff', fx: 'survival', name: 'Thunder Clap',       by: 'Warrior', icon: 'ability_warrior_punishingblow', q: 'Thunder Clap' },
  { key: 'mark',    scope: 'debuff', fx: 'vuln', name: "Hunter's Mark",      by: 'Hunter', icon: 'ability_hunter_snipershot', q: "Hunter's Mark" },
  { key: 'scorpid', scope: 'debuff', fx: 'survival', name: 'Scorpid Sting',      by: 'Hunter', icon: 'ability_hunter_criticalshot', q: 'Scorpid Sting' },
  { key: 'judge',   scope: 'debuff', fx: 'mana', name: 'Judgement',          by: 'Wisdom or Light (Paladin)', icon: 'spell_holy_righteousnessaura', q: 'Judgement of Wisdom' },

  { key: 'summon',  scope: 'utility', fx: 'utility', name: 'Summoning',         by: 'Ritual of Summoning (Warlock)', icon: 'spell_shadow_ritualofsacrifice', q: 'Ritual of Summoning' },
  { key: 'stone',   scope: 'utility', fx: 'utility', name: 'Soulstone',         by: 'Warlock', icon: 'spell_shadow_soulgem', q: 'Soulstone' },
  { key: 'bres',    scope: 'utility', fx: 'utility', name: 'Battle resurrection', by: 'Rebirth (Druid)', icon: 'spell_nature_reincarnation', q: 'Rebirth' },
  { key: 'innervate', scope: 'utility', fx: 'mana', name: 'Innervate',       by: 'Druid', icon: 'spell_nature_lightning', q: 'Innervate' },
  { key: 'decurse', scope: 'utility', fx: 'utility', name: 'Remove Curse',      by: 'Mage, Druid', icon: 'spell_nature_removecurse', q: 'Remove Curse' },
  { key: 'dispel',  scope: 'utility', fx: 'utility', name: 'Dispel Magic',      by: 'Priest, Paladin', icon: 'spell_holy_dispelmagic', q: 'Dispel Magic' },
  { key: 'poison',  scope: 'utility', fx: 'utility', name: 'Cure Poison',       by: 'Druid, Shaman, Paladin', icon: 'spell_nature_nullifypoison', q: 'Cure Poison' },
  { key: 'disease', scope: 'utility', fx: 'utility', name: 'Cure Disease',      by: 'Priest, Shaman, Paladin', icon: 'spell_nature_nullifydisease', q: 'Cure Disease' },
  { key: 'tranq',   scope: 'utility', fx: 'utility', name: 'Tranquilizing Shot', by: 'Hunter', icon: 'spell_nature_drowsy', q: 'Tranquilizing Shot' },
  { key: 'cc',      scope: 'utility', fx: 'utility', name: 'Crowd control',     by: 'Polymorph, Banish, Sap, Freezing Trap', icon: 'spell_nature_polymorph', q: 'Polymorph' }
];

/* Effects (5 Dec 2026, at the user's word: "if two buffs do the same thing,
   they should share a color"). Each buff's fx is one of these; a missing
   buff's dot, on the spec strip and in the coverage list, takes its colour. */
ROST.EFFECTS = [
  { key: 'stats',    name: 'Stats',         color: '#e0c068' },
  { key: 'attack',   name: 'Attack',        color: '#e0855f' },
  { key: 'spell',    name: 'Spell',         color: '#b58be0' },
  { key: 'mana',     name: 'Mana',          color: '#5fa8e0' },
  { key: 'survival', name: 'Survival',      color: '#6fc8bc' },
  { key: 'vuln',     name: 'Vulnerability', color: '#e0668f' },
  { key: 'utility',  name: 'Utility',       color: '#a8a8b4' }
];

ROST.SCOPES = [
  { key: 'party',   name: 'Buffs (Party)' },
  { key: 'combat',  name: 'Buffs (Combat)' },
  { key: 'debuff',  name: 'Debuffs' },
  { key: 'utility', name: 'Utility' }
];

/* Suggested role spread, 10-player only (Blizzard: two tanks, two or three
   healers, five or six damage). */
ROST.SUGGEST = { 10: { tank: '2', heal: '2-3', dps: '5-6' } };

/* Templates: groups of five, spec keys, '' for an empty slot. Each is one
   variation: a tank pair and a healer mix (named for them), exactly two
   tanks and one healer per five players, the damage half melee and half
   ranged, chosen for the most buffs covered with the least overlap (two
   players giving the same buff). The top four per raid size, best first;
   searched estimates, not every combination. (5 Dec 2026.)
   10-player groups are laid out tank, melee, damage, damage, healer.
   */
ROST.TEMPLATES = [
  { size: 10, name: 'Warrior/Paladin \u00b7 Paladin/Shaman', groups: [
    ['war-prot', 'hun-surv', 'mag-frost', 'pri-shadow', 'pal-holy'],
    ['pal-prot', 'dru-cat', 'lock-demo', 'lock-destro', 'sha-resto'] ] },
  { size: 10, name: 'Paladin/Druid \u00b7 Paladin/Shaman', groups: [
    ['pal-prot', 'war-fury', 'lock-destro', 'pri-shadow', 'sha-resto'],
    ['dru-bear', 'hun-surv', 'lock-aff', 'mag-fire', 'pal-holy'] ] },
  { size: 10, name: 'Warrior/Druid \u00b7 Paladin/Shaman', groups: [
    ['war-prot', 'hun-surv', 'lock-destro', 'lock-aff', 'pal-holy'],
    ['dru-bear', 'pal-ret', 'mag-fire', 'pri-shadow', 'sha-resto'] ] },
  { size: 10, name: 'Warrior/Paladin \u00b7 Priest/Shaman', groups: [
    ['war-prot', 'pal-ret', 'mag-frost', 'pri-shadow', 'pri-holy'],
    ['pal-prot', 'dru-cat', 'lock-demo', 'hun-bm', 'sha-resto'] ] },
  { size: 20, name: 'Warrior/Paladin \u00b7 Paladin \u00d72/Shaman \u00d72', groups: [
    ['war-prot', 'sha-resto', 'dru-cat', 'pal-ret', 'dru-bal'],
    ['pal-prot', 'lock-demo', 'mag-fire', 'mag-frost', 'pri-shadow'],
    ['pal-holy', 'sha-resto', 'rog-assn', 'rog-combat', 'lock-destro'],
    ['pal-holy', 'hun-surv', 'rog-sub', 'sha-enh', 'lock-aff'] ] },
  { size: 20, name: 'Paladin/Druid \u00b7 Paladin \u00d72/Shaman \u00d72', groups: [
    ['dru-bear', 'pal-prot', 'sha-resto', 'war-fury', 'dru-bal'],
    ['pal-holy', 'sha-resto', 'rog-sub', 'lock-demo', 'lock-destro'],
    ['pal-holy', 'hun-surv', 'rog-assn', 'rog-combat', 'sha-enh'],
    ['pal-ret', 'lock-aff', 'mag-fire', 'mag-frost', 'pri-shadow'] ] },
  { size: 20, name: 'Warrior/Druid \u00b7 Paladin \u00d72/Shaman \u00d72', groups: [
    ['dru-bear', 'pal-holy', 'hun-surv', 'rog-sub', 'sha-enh'],
    ['war-prot', 'rog-combat', 'lock-destro', 'mag-fire', 'pri-shadow'],
    ['pal-holy', 'sha-resto', 'rog-assn', 'dru-bal', 'lock-demo'],
    ['sha-resto', 'hun-surv', 'pal-ret', 'lock-aff', 'mag-frost'] ] },
  { size: 20, name: 'Warrior/Paladin \u00b7 Paladin/Priest/Shaman \u00d72', groups: [
    ['war-prot', 'pri-holy', 'pal-ret', 'rog-combat', 'sha-enh'],
    ['pal-prot', 'dru-cat', 'rog-assn', 'lock-aff', 'mag-frost'],
    ['pal-holy', 'sha-resto', 'hun-surv', 'rog-sub', 'mag-fire'],
    ['sha-resto', 'dru-bal', 'lock-demo', 'lock-destro', 'pri-shadow'] ] },
  { size: 40, name: 'Warrior/Paladin \u00b7 Paladin \u00d73/Priest/Shaman \u00d73/Druid', groups: [
    ['pal-prot', 'sha-resto', 'hun-surv', 'war-arms', 'lock-destro'],
    ['war-prot', 'dru-cat', 'hun-surv', 'rog-sub', 'lock-demo'],
    ['dru-resto', 'sha-resto', 'rog-combat', 'hun-bm', 'mag-frost'],
    ['pri-holy', 'sha-resto', 'hun-surv', 'mag-arcane', 'mag-fire'],
    ['pal-holy', 'rog-combat', 'rog-sub', 'hun-mm', 'pri-shadow'],
    ['pal-holy', 'rog-combat', 'hun-bm', 'lock-aff', 'sha-ele'],
    ['pal-holy', 'rog-assn', 'rog-sub', 'hun-bm', 'sha-ele'],
    ['pal-ret', 'sha-enh', 'war-fury', 'dru-bal', 'hun-bm'] ] },
  { size: 40, name: 'Paladin/Druid \u00b7 Paladin \u00d73/Priest/Shaman \u00d73/Druid', groups: [
    ['dru-bear', 'pal-prot', 'sha-resto', 'rog-sub', 'hun-bm'],
    ['dru-resto', 'pal-holy', 'hun-bm', 'lock-destro', 'pri-shadow'],
    ['pri-holy', 'sha-resto', 'hun-surv', 'rog-combat', 'lock-demo'],
    ['sha-resto', 'pal-ret', 'war-arms', 'hun-bm', 'mag-fire'],
    ['pal-holy', 'hun-surv', 'rog-sub', 'war-fury', 'lock-aff'],
    ['pal-holy', 'hun-surv', 'rog-assn', 'rog-sub', 'sha-ele'],
    ['rog-combat', 'dru-bal', 'hun-bm', 'mag-frost', 'sha-ele'],
    ['rog-assn', 'rog-combat', 'sha-enh', 'hun-mm', 'mag-arcane'] ] },
  { size: 40, name: 'Warrior/Paladin \u00b7 Paladin \u00d72/Priest \u00d72/Shaman \u00d73/Druid', groups: [
    ['pal-prot', 'war-prot', 'hun-mm', 'lock-aff', 'sha-ele'],
    ['dru-resto', 'pri-holy', 'hun-surv', 'pri-shadow', 'sha-ele'],
    ['pal-holy', 'hun-surv', 'rog-sub', 'sha-enh', 'mag-fire'],
    ['pal-holy', 'dru-cat', 'hun-surv', 'war-fury', 'dru-bal'],
    ['pri-holy', 'rog-combat', 'hun-bm', 'lock-destro', 'sha-ele'],
    ['sha-resto', 'rog-assn', 'rog-sub', 'war-arms', 'hun-bm'],
    ['sha-resto', 'rog-sub', 'hun-bm', 'mag-arcane', 'mag-frost'],
    ['sha-resto', 'hun-surv', 'pal-ret', 'rog-assn', 'lock-demo'] ] },
  { size: 40, name: 'Warrior/Druid \u00b7 Paladin \u00d73/Priest/Shaman \u00d73/Druid', groups: [
    ['war-prot', 'sha-resto', 'hun-surv', 'lock-demo', 'pri-shadow'],
    ['dru-bear', 'pal-holy', 'rog-assn', 'hun-bm', 'sha-ele'],
    ['dru-resto', 'pal-holy', 'rog-sub', 'sha-enh', 'hun-bm'],
    ['pal-holy', 'sha-resto', 'hun-bm', 'mag-fire', 'mag-frost'],
    ['pri-holy', 'hun-surv', 'war-arms', 'war-fury', 'lock-aff'],
    ['sha-resto', 'hun-surv', 'pal-ret', 'rog-combat', 'rog-combat'],
    ['hun-surv', 'rog-assn', 'rog-combat', 'dru-bal', 'sha-ele'],
    ['rog-assn', 'hun-mm', 'lock-destro', 'mag-arcane', 'sha-ele'] ] }
];
