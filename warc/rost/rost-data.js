/* Roster data for WoW Forever. Edit this file when Forever changes.
   Status: pre-launch. Class/buff scope follows the 15 Oct 2026 beta notes;
   boss names come from game files (the raid challenge criteria) and are not
   an official run order. Raids unlock 9 Dec 2026.

   NEVER reorder SPECS: a spec's position is its letter in saved links.
   Append new specs at the end only. */

var ROST = {};

/* A buff links to its Forever spell page when it has an id (5 Dec 2026, at
   the user's word; ids checked against Wowhead's Forever tooltip data),
   else to a Forever search. Every buff has an id now; Forever's own spells use
   new ids (Curse of the Elements 440892, Curse of Shadow 402791, Dark
   Inspiration 1326168), given by the user. Salvation is removed in Forever. */
ROST.wowhead = function (q, id) {
  if (id) return 'https://www.wowhead.com/forever/spell=' + id;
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

/* Class colours (5 Dec 2026, at the user's word): the user's own set from the
   Warcraft addons (Console\ConsoleLib.lua PALETTE, CUSTOM_CLASS_COLORS),
   pulled back from Blizzard's so they sit beside greys without shouting. */
ROST.CLASSES = [
  { key: 'warrior', name: 'Warrior', color: '#a07850' },
  { key: 'paladin', name: 'Paladin', color: '#c878a0' },
  { key: 'hunter',  name: 'Hunter',  color: '#8ca064' },
  { key: 'rogue',   name: 'Rogue',   color: '#c8c850' },
  { key: 'priest',  name: 'Priest',  color: '#c8c8c8' },
  { key: 'shaman',  name: 'Shaman',  color: '#2878b4' },
  { key: 'mage',    name: 'Mage',    color: '#28b4dc' },
  { key: 'warlock', name: 'Warlock', color: '#6464b4' },
  { key: 'druid',   name: 'Druid',   color: '#dc8c14' }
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
  { key: 'hun-mm',      cls: 'hunter',  name: 'Marksmanship',  role: 'ranged', icon: 'ability_marksmanship', gives: ['trueshot'] },
  { key: 'hun-surv',    cls: 'hunter',  name: 'Survival',      role: 'melee',  icon: 'ability_hunter_swiftstrike' },
  { key: 'rog-assn',    cls: 'rogue',   name: 'Assassination', role: 'melee',  icon: 'ability_rogue_eviscerate' },
  { key: 'rog-combat',  cls: 'rogue',   name: 'Combat',        role: 'melee',  icon: 'ability_backstab' },
  { key: 'rog-sub',     cls: 'rogue',   name: 'Subtlety',      role: 'melee',  icon: 'ability_stealth' },
  { key: 'pri-disc',    cls: 'priest',  name: 'Discipline',    role: 'heal',   icon: 'spell_holy_powerwordshield' },
  { key: 'pri-holy',    cls: 'priest',  name: 'Holy',          role: 'heal',   icon: 'spell_holy_guardianspirit' },
  { key: 'pri-shadow',  cls: 'priest',  name: 'Shadow',        role: 'ranged', icon: 'spell_shadow_shadowwordpain', gives: ['weaving', 'darkinsp'] },
  { key: 'sha-ele',     cls: 'shaman',  name: 'Elemental',     role: 'ranged', icon: 'spell_nature_lightning' },
  { key: 'sha-enh',     cls: 'shaman',  name: 'Enhancement',   role: 'melee',  icon: 'spell_nature_lightningshield' },
  { key: 'sha-resto',   cls: 'shaman',  name: 'Restoration',   role: 'heal',   icon: 'spell_nature_magicimmunity' },
  { key: 'mag-arcane',  cls: 'mage',    name: 'Arcane',        role: 'ranged', icon: 'spell_holy_magicalsentry' },
  { key: 'mag-fire',    cls: 'mage',    name: 'Fire',          role: 'ranged', icon: 'spell_fire_firebolt02', gives: ['scorch'] },
  { key: 'mag-frost',   cls: 'mage',    name: 'Frost',         role: 'ranged', icon: 'spell_frost_frostbolt02' },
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
  paladin: ['kings', 'wisdom', 'might', 'aura', 'judge', 'dispel', 'poison', 'disease'],
  hunter:  ['mark', 'scorpid', 'tranq', 'aspect', 'cc'],
  rogue:   ['armor', 'cc'],
  priest:  ['stam', 'spirit', 'shprot', 'dispel', 'disease'],
  shaman:  ['soe', 'goa', 'wf', 'ftongue', 'resist', 'spring', 'poison', 'disease'],
  mage:    ['int', 'decurse', 'cc'],
  warlock: ['elements', 'reck', 'cos', 'summon', 'revive', 'cc'],
  druid:   ['motw', 'ff', 'revive', 'innervate', 'decurse', 'poison']
};

/* scope (5 Dec 2026, split at the user's word): party (the long buffs cast
   before a pull: Fortitude, Intellect, Blessings), combat (up during the
   fight: shouts, auras, totems, Aspect), debuff (on the target), utility.
   group: covers only the caster's own group of five, counted per group.
   nth: needs that many of the class, because each one casts only one
   (Greater Blessings, curses). */
/* spells (5 Dec 2026): every ability that gives a buff, as [name, Forever spell
   id, icon, who casts it: a class key or a spec key], checked against Wowhead's
   Forever tooltip data. Without it, the buff's one spell is q / id / icon,
   cast by every spec that gives it. */
ROST.BUFFS = [
  { key: 'ap',      scope: 'combat', cat: 'Melee', row: 'Melee', stat: 'Melee', name: 'Battle Shout',        by: 'Battle Shout (Warrior)', icon: 'ability_warrior_battleshout', id: 6673, q: 'Battle Shout' },
  { key: 'trueshot', scope: 'combat', cat: 'Melee', stat: 'Ranged', name: 'Trueshot Aura',      by: 'Trueshot Aura (Marksmanship)', icon: 'ability_trueshot', id: 19506, q: 'Trueshot Aura' },
  { key: 'mcrit',   scope: 'combat', cat: 'Critical', row: 'Critical', stat: 'Melee', name: 'Melee and ranged crit', by: 'Leader of the Pack (Feral)', icon: 'spell_nature_unyeildingstamina', id: 17007, q: 'Leader of the Pack' },
  { key: 'scrit',   scope: 'combat', cat: 'Critical', row: 'Critical', stat: 'Spell', name: 'Spell crit',          by: 'Moonkin Aura (Balance)', icon: 'spell_nature_moonglow', id: 24907, q: 'Moonkin Aura' },
  { key: 'soe',     ex: 'totem', scope: 'combat', cat: 'Melee', row: 'Melee', stat: 'Strength', name: 'Strength of Earth', by: 'Strength of Earth Totem (Shaman)', icon: 'spell_nature_earthbindtotem', id: 8075, q: 'Strength of Earth Totem' },
  { key: 'goa',     ex: 'totem', scope: 'combat', cat: 'Melee', stat: 'Agility', name: 'Grace of Air',     by: 'Grace of Air Totem (Shaman)', icon: 'spell_nature_invisibilitytotem', id: 8835, q: 'Grace of Air Totem' },
  { key: 'wf',      ex: 'totem', scope: 'combat', cat: 'Melee', stat: 'Weapon', name: 'Windfury Totem',    by: 'Windfury Totem (Shaman)', icon: 'spell_nature_windfury', id: 8512, q: 'Windfury Totem' },
  { key: 'ftongue', ex: 'totem', scope: 'combat', cat: 'Other', row: 'Other', stat: 'Fire', name: 'Flametongue Totem', by: 'Flametongue Totem (Shaman)', icon: 'spell_nature_guardianward', id: 8227, q: 'Flametongue Totem' },
  { key: 'resist',  ex: 'totem', scope: 'combat', cat: 'Resistance', row: 'Resistance', stat: 'Elements', name: 'Resistance totems',   by: 'Fire, Frost and Nature Resistance Totems (Shaman)', icon: 'spell_nature_stoneskintotem', id: 8184, spells: [['Fire Resistance Totem', 8184, 'spell_fireresistancetotem_01', 'shaman'], ['Frost Resistance Totem', 8181, 'spell_frostresistancetotem_01', 'shaman'], ['Nature Resistance Totem', 10595, 'spell_nature_natureresistancetotem', 'shaman']], q: 'Resistance Totem' },
  { key: 'stam',    scope: 'party', cat: 'Resistance', row: 'Resistance', stat: 'Stamina', name: 'Stamina',             by: 'Power Word: Fortitude (Priest)', icon: 'spell_holy_wordfortitude', id: 1243, q: 'Power Word: Fortitude' },
  { key: 'spirit',  scope: 'party', cat: 'Mana', row: 'Regeneration', stat: 'Spirit', name: 'Spirit',              by: 'Divine Spirit (Priest)', icon: 'spell_holy_divinespirit', id: 14752, q: 'Divine Spirit' },
  { key: 'shprot',  scope: 'party', cat: 'Resistance', row: 'Resistance', stat: 'Magic', name: 'Shadow Protection',   by: 'Priest', icon: 'spell_shadow_antishadow', id: 976, q: 'Shadow Protection' },
  { key: 'motw',    scope: 'party', cat: 'Resistance', row: 'Resistance', stat: 'Armor', name: 'Mark of the Wild',    by: 'Druid', icon: 'spell_nature_regeneration', id: 1126, q: 'Mark of the Wild' },
  { key: 'int',     scope: 'party', cat: 'Magic', stat: 'Cast', name: 'Intellect',           by: 'Arcane Intellect (Mage)', icon: 'spell_holy_magicalsentry', id: 1459, q: 'Arcane Intellect' },
  { key: 'kings',   ex: 'blessing', scope: 'party', cat: 'General', stat: 'General', name: 'Blessing of Kings',   by: 'Any Paladin', icon: 'spell_magic_greaterblessingofkings', id: 20217, q: 'Blessing of Kings', nth: 1, cls: 'paladin' },
  { key: 'wisdom',  ex: 'blessing', scope: 'party', cat: 'Mana', row: 'Regeneration', stat: 'Regeneration', name: 'Blessing of Wisdom',  by: 'Any Paladin, for casters', icon: 'spell_holy_sealofwisdom', id: 19742, q: 'Blessing of Wisdom', nth: 1, cls: 'paladin' },
  { key: 'might',   ex: 'blessing', scope: 'party', cat: 'Melee', stat: 'Melee', name: 'Blessing of Might',   by: 'Any Paladin, for melee', icon: 'spell_holy_fistofjustice', id: 19740, q: 'Blessing of Might', nth: 1, cls: 'paladin' },

  { key: 'aura',    scope: 'combat', cat: 'Resistance', row: 'Resistance', stat: 'Armor', group: true, name: 'Paladin aura',        by: 'Paladin in the group', icon: 'spell_holy_devotionaura', id: 465, q: 'Devotion Aura' },
  { key: 'spring',  ex: 'totem', scope: 'combat', cat: 'Mana', row: 'Regeneration', stat: 'Regeneration', group: true, name: 'Mana Spring',         by: 'Shaman in the group', icon: 'spell_nature_manaregentotem', id: 5675, q: 'Mana Spring Totem' },
  { key: 'aspect',  scope: 'combat', cat: 'Resistance', row: 'Resistance', stat: 'Nature', group: true, name: 'Hunter Aspect',       by: 'Aspect of the Wild (Hunter in the group)', icon: 'spell_nature_protectionformnature', id: 20043, q: 'Aspect of the Wild' },
  { key: 'darkinsp', scope: 'combat', cat: 'Mana', row: 'Regeneration', stat: 'Spirit', group: true, name: 'Dark Inspiration',   by: 'Shadow Priest in the group', icon: 'spell_warlock_demonsoul', id: 1326168, q: 'Dark Inspiration' },

  { key: 'armor',   scope: 'debuff', cat: 'Resistance', row: 'Resistance', stat: 'Armor', name: 'Armor reduction',    by: 'Sunder Armor (Warrior), Expose Armor (Rogue)', icon: 'ability_warrior_sunder', id: 7386, spells: [['Sunder Armor', 7386, 'ability_warrior_sunder', 'warrior'], ['Expose Armor', 8647, 'ability_warrior_riposte', 'rogue']], q: 'Sunder Armor' },
  { key: 'ff',      scope: 'debuff', cat: 'Resistance', row: 'Resistance', stat: 'Armor', name: 'Faerie Fire',        by: 'Druid', icon: 'spell_nature_faeriefire', id: 770, q: 'Faerie Fire' },
  { key: 'elements', ex: 'curse', scope: 'debuff', cat: 'Magic', row: 'Magic', stat: 'Elements', name: 'Curse of the Elements', by: 'First Warlock', icon: 'warlock_curse_shadow', id: 440892, q: 'Curse of the Elements', nth: 1, cls: 'warlock' },
  { key: 'reck',    ex: 'curse', scope: 'debuff', cat: 'Resistance', row: 'Resistance', stat: 'Armor', name: 'Curse of Recklessness', by: 'Second Warlock', icon: 'spell_shadow_unholystrength', id: 704, q: 'Curse of Recklessness', nth: 2, cls: 'warlock' },
  { key: 'cos',     ex: 'curse', scope: 'debuff', cat: 'Magic', row: 'Magic', stat: 'Shadow', name: 'Curse of Shadow',    by: 'Third Warlock', icon: 'spell_shadow_curseofachimonde', id: 402791, q: 'Curse of Shadow', nth: 3, cls: 'warlock' },
  { key: 'weaving', scope: 'debuff', cat: 'Magic', row: 'Magic', stat: 'Shadow', name: 'Shadow Weaving',     by: 'Shadow Priest', icon: 'spell_shadow_blackplague', id: 15257, q: 'Shadow Weaving' },
  { key: 'scorch',  scope: 'debuff', cat: 'Magic', row: 'Magic', stat: 'Fire', name: 'Fire Vulnerability', by: 'Improved Scorch (Fire Mage)', icon: 'spell_fire_soulburn', id: 11095, q: 'Improved Scorch' },
  { key: 'demo',    scope: 'debuff', cat: 'Defense', row: 'Defense', stat: 'Melee', name: 'Attack Power reduction', by: 'Demoralizing Shout (Warrior), Demoralizing Roar (Bear)', icon: 'ability_warrior_warcry', id: 1160, spells: [['Demoralizing Shout', 1160, 'ability_warrior_warcry', 'warrior'], ['Demoralizing Roar', 99, 'ability_druid_demoralizingroar', 'dru-bear']], q: 'Demoralizing Shout' },
  { key: 'tclap',   scope: 'debuff', cat: 'Defense', row: 'Defense', stat: 'Speed', name: 'Thunder Clap',       by: 'Warrior', icon: 'spell_nature_thunderclap', id: 6343, q: 'Thunder Clap' },
  { key: 'mark',    scope: 'debuff', cat: 'Melee', stat: 'Ranged', name: "Hunter's Mark",      by: 'Hunter', icon: 'ability_hunter_snipershot', id: 1130, q: "Hunter's Mark" },
  { key: 'scorpid', scope: 'debuff', cat: 'Defense', row: 'Defense', stat: 'Hit', name: 'Scorpid Sting',      by: 'Hunter', icon: 'ability_hunter_criticalshot', id: 3043, q: 'Scorpid Sting' },
  { key: 'judge',   scope: 'debuff', cat: 'Mana', stat: 'Mana', name: 'Judgement',          by: 'Judgement of Wisdom or Light (Paladin)', icon: 'spell_holy_righteousnessaura', id: 20186, spells: [['Judgement of Wisdom', 20186, 'spell_holy_righteousnessaura', 'paladin'], ['Judgement of Light', 20185, 'spell_holy_healingaura', 'paladin']], q: 'Judgement of Wisdom' },

  { key: 'summon',  scope: 'utility', cat: 'Travel', stat: 'Summon', name: 'Summoning',         by: 'Ritual of Summoning (Warlock)', icon: 'spell_shadow_ritualofsacrifice', id: 698, q: 'Ritual of Summoning' },
  { key: 'revive',  scope: 'utility', cat: 'Revive', stat: 'Revive', name: 'Revive', by: 'Soulstone (Warlock), Rebirth (Druid)', icon: 'spell_shadow_soulgem', id: 693, spells: [['Soulstone', 693, 'spell_shadow_soulgem', 'warlock'], ['Rebirth', 20484, 'spell_nature_reincarnation', 'druid']], q: 'Soulstone' },
  { key: 'innervate', scope: 'utility', cat: 'Mana', stat: 'Restore', name: 'Innervate',       by: 'Druid', icon: 'spell_nature_lightning', id: 29166, q: 'Innervate' },
  { key: 'tranq',   scope: 'utility', cat: 'Dispel', stat: 'Enrage', name: 'Tranquilizing Shot', by: 'Hunter', icon: 'spell_nature_drowsy', id: 19801, q: 'Tranquilizing Shot' },
  { key: 'disease', scope: 'utility', cat: 'Dispel', stat: 'Disease', name: 'Cure Disease',      by: 'Cure Disease (Priest), Cure Disease (Shaman), Cleanse (Paladin)', icon: 'spell_nature_nullifydisease', id: 528, spells: [['Cure Disease', 528, 'spell_holy_nullifydisease', 'priest'], ['Cure Disease', 2870, 'spell_nature_removedisease', 'shaman'], ['Cleanse', 4987, 'spell_holy_renew', 'paladin']], q: 'Cure Disease' },
  { key: 'poison',  scope: 'utility', cat: 'Dispel', stat: 'Poison', name: 'Cure Poison',       by: 'Cure Poison (Druid), Cure Poison (Shaman), Cleanse (Paladin)', icon: 'spell_nature_nullifypoison', id: 526, spells: [['Cure Poison', 526, 'spell_nature_nullifypoison', 'shaman'], ['Cure Poison', 8946, 'spell_nature_nullifypoison', 'druid'], ['Cleanse', 4987, 'spell_holy_renew', 'paladin']], q: 'Cure Poison' },
  { key: 'decurse', scope: 'utility', cat: 'Dispel', stat: 'Curse', name: 'Remove Curse',      by: 'Remove Lesser Curse (Mage), Remove Curse (Druid)', icon: 'spell_nature_removecurse', id: 2782, spells: [['Remove Lesser Curse', 475, 'spell_nature_removecurse', 'mage'], ['Remove Curse', 2782, 'spell_holy_removecurse', 'druid']], q: 'Remove Curse' },
  { key: 'dispel',  scope: 'utility', cat: 'Dispel', stat: 'Magic', name: 'Dispel Magic',      by: 'Dispel Magic (Priest), Cleanse (Paladin)', icon: 'spell_holy_dispelmagic', id: 527, spells: [['Dispel Magic', 527, 'spell_holy_dispelmagic', 'priest'], ['Cleanse', 4987, 'spell_holy_renew', 'paladin']], q: 'Dispel Magic' },
  { key: 'cc',      scope: 'utility', cat: 'Control', stat: 'Control', name: 'Crowd control',     by: 'Polymorph (Mage), Banish (Warlock), Sap (Rogue), Freezing Trap (Hunter)', icon: 'spell_nature_polymorph', id: 118, spells: [['Polymorph', 118, 'spell_nature_polymorph', 'mage'], ['Banish', 710, 'spell_shadow_cripple', 'warlock'], ['Sap', 6770, 'ability_sap', 'rogue'], ['Freezing Trap', 1499, 'spell_frost_chainsofice', 'hunter']], q: 'Polymorph' }
];

/* Categories (5 Dec 2026, at the user's word). Each buff has a cat (the
   heading it sits under in Coverage) and a stat (what it raises, shown as
   its label, e.g. "Stamina"). Party is the user's own list; the other
   sections follow it. The headings are not shown (5 Dec 2026, at the
   user's word), but cat still groups and orders the rows. Buffs with the same cat and stat do the same thing:
   the Covered view hides the missing ones when one is up. Order per section: */
ROST.CATS = {
  party:   ['General', 'Resistance', 'Mana', 'Melee', 'Magic'],
  combat:  ['General', 'Resistance', 'Mana', 'Melee', 'Critical', 'Other'],
  debuff:  ['Defense', 'Resistance', 'Mana', 'Melee', 'Magic'], // Pre's order: Defense in General's place; Resistance = armor reduction
  utility: ['Revive', 'Mana', 'Dispel', 'Control', 'Travel'] // removals physical to magical: Enrage, Disease, Poison, Curse, Magic
};
/* Override groups (5 Dec 2026, at the user's word: "eclipsing buffs should
   share a line"). Buffs in one group eclipse each other: one caster gives
   only one of them, so each needs its own caster. Coverage shows each group
   on its own line. */
ROST.EXCLUSIVE = [
  { key: 'blessing', name: 'Blessings', note: 'Paladins choose each player\u2019s Blessing (Might for melee, Wisdom for casters), so one Paladin counts for all three for now' },
  { key: 'curse',    name: 'Curses',    note: 'One curse per Warlock' },
  { key: 'totem',    name: 'Totems',    note: 'One totem of each element per Shaman' }
];
ROST.SCOPES = [
  { key: 'party',   name: 'Buffs (Pre)' },
  { key: 'combat',  name: 'Buffs (Per)' },
  { key: 'debuff',  name: 'Debuffs' },
  { key: 'utility', name: 'Utility' }
];

/* Suggested role spread, 10-player only (Blizzard: two tanks, two or three
   healers, five or six damage). */
ROST.SUGGEST = { 10: { tank: '2', heal: '2-3', dps: '5-6' } };
