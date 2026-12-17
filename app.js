(() => {
  'use strict';

  const STORAGE_KEYS = {
    CUSTOM_WORDS: 'ltr_reader_v1_custom_words',
    CUSTOM_STORIES: 'ltr_reader_v1_custom_stories',
    WEAK_STATS: 'ltr_reader_v1_weak_stats',
    SETTINGS: 'ltr_reader_v1_settings'
  };

  const STARTER_GROUPS = ['wh-words', 'th-words', 'f-words', 'short-vowels', 'endings', 'b-d-reversals', 'custom'];

  const PRELOADED_WORDS = [
    // wh-words
    { word: 'what', chunks: ['wh', 'a', 't'], group: 'wh-words' },
    { word: 'where', chunks: ['wh', 'e', 're'], group: 'wh-words' },
    { word: 'when', chunks: ['wh', 'e', 'n'], group: 'wh-words' },
    { word: 'went', chunks: ['w', 'e', 'n', 't'], group: 'wh-words' },
    { word: 'want', chunks: ['w', 'a', 'n', 't'], group: 'wh-words' },
    { word: 'who', chunks: ['wh', 'o'], group: 'wh-words' },
    { word: 'why', chunks: ['wh', 'y'], group: 'wh-words' },
    { word: 'which', chunks: ['wh', 'i', 'ch'], group: 'wh-words' },
    { word: 'while', chunks: ['wh', 'i', 'le'], group: 'wh-words' },

    // th-words
    { word: 'this', chunks: ['th', 'i', 's'], group: 'th-words' },
    { word: 'that', chunks: ['th', 'a', 't'], group: 'th-words' },
    { word: 'then', chunks: ['th', 'e', 'n'], group: 'th-words' },
    { word: 'them', chunks: ['th', 'e', 'm'], group: 'th-words' },
    { word: 'they', chunks: ['th', 'ey'], group: 'th-words' },
    { word: 'than', chunks: ['th', 'a', 'n'], group: 'th-words' },
    { word: 'there', chunks: ['th', 'e', 're'], group: 'th-words' },
    { word: 'these', chunks: ['th', 'e', 'se'], group: 'th-words' },
    { word: 'those', chunks: ['th', 'o', 'se'], group: 'th-words' },
    { word: 'think', chunks: ['th', 'i', 'nk'], group: 'th-words' },

    // f-words
    { word: 'from', chunks: ['f', 'r', 'o', 'm'], group: 'f-words' },
    { word: 'for', chunks: ['f', 'or'], group: 'f-words' },
    { word: 'form', chunks: ['f', 'or', 'm'], group: 'f-words' },
    { word: 'far', chunks: ['f', 'ar'], group: 'f-words' },
    { word: 'four', chunks: ['f', 'our'], group: 'f-words' },
    { word: 'fast', chunks: ['f', 'a', 's', 't'], group: 'f-words' },
    { word: 'find', chunks: ['f', 'i', 'n', 'd'], group: 'f-words' },
    { word: 'first', chunks: ['f', 'ir', 's', 't'], group: 'f-words' },

    // short-vowels
    { word: 'bat', chunks: ['b', 'a', 't'], group: 'short-vowels' },
    { word: 'bet', chunks: ['b', 'e', 't'], group: 'short-vowels' },
    { word: 'bit', chunks: ['b', 'i', 't'], group: 'short-vowels' },
    { word: 'but', chunks: ['b', 'u', 't'], group: 'short-vowels' },
    { word: 'pat', chunks: ['p', 'a', 't'], group: 'short-vowels' },
    { word: 'pet', chunks: ['p', 'e', 't'], group: 'short-vowels' },
    { word: 'pit', chunks: ['p', 'i', 't'], group: 'short-vowels' },
    { word: 'pot', chunks: ['p', 'o', 't'], group: 'short-vowels' },
    { word: 'put', chunks: ['p', 'u', 't'], group: 'short-vowels' },
    { word: 'hat', chunks: ['h', 'a', 't'], group: 'short-vowels' },
    { word: 'hit', chunks: ['h', 'i', 't'], group: 'short-vowels' },
    { word: 'hot', chunks: ['h', 'o', 't'], group: 'short-vowels' },
    { word: 'hut', chunks: ['h', 'u', 't'], group: 'short-vowels' },

    // endings
    { word: 'cat', chunks: ['c', 'a', 't'], group: 'endings' },
    { word: 'cap', chunks: ['c', 'a', 'p'], group: 'endings' },
    { word: 'cab', chunks: ['c', 'a', 'b'], group: 'endings' },
    { word: 'can', chunks: ['c', 'a', 'n'], group: 'endings' },
    { word: 'mad', chunks: ['m', 'a', 'd'], group: 'endings' },
    { word: 'mat', chunks: ['m', 'a', 't'], group: 'endings' },
    { word: 'man', chunks: ['m', 'a', 'n'], group: 'endings' },
    { word: 'map', chunks: ['m', 'a', 'p'], group: 'endings' },
    { word: 'tap', chunks: ['t', 'a', 'p'], group: 'endings' },
    { word: 'tan', chunks: ['t', 'a', 'n'], group: 'endings' },
    { word: 'tag', chunks: ['t', 'a', 'g'], group: 'endings' },
    { word: 'bag', chunks: ['b', 'a', 'g'], group: 'endings' },

    // b-d-reversals
    { word: 'bad', chunks: ['b', 'a', 'd'], group: 'b-d-reversals' },
    { word: 'dad', chunks: ['d', 'a', 'd'], group: 'b-d-reversals' },
    { word: 'bed', chunks: ['b', 'e', 'd'], group: 'b-d-reversals' },
    { word: 'deb', chunks: ['d', 'e', 'b'], group: 'b-d-reversals' },
    { word: 'big', chunks: ['b', 'i', 'g'], group: 'b-d-reversals' },
    { word: 'dig', chunks: ['d', 'i', 'g'], group: 'b-d-reversals' },
    { word: 'bog', chunks: ['b', 'o', 'g'], group: 'b-d-reversals' },
    { word: 'dog', chunks: ['d', 'o', 'g'], group: 'b-d-reversals' },
    { word: 'bud', chunks: ['b', 'u', 'd'], group: 'b-d-reversals' },
    { word: 'dud', chunks: ['d', 'u', 'd'], group: 'b-d-reversals' },
    { word: 'bib', chunks: ['b', 'i', 'b'], group: 'b-d-reversals' },
    { word: 'dip', chunks: ['d', 'i', 'p'], group: 'b-d-reversals' },

    // sh-ch-digraphs
    { word: 'ship', chunks: ['sh', 'i', 'p'], group: 'sh-ch-digraphs' },
    { word: 'shop', chunks: ['sh', 'o', 'p'], group: 'sh-ch-digraphs' },
    { word: 'shut', chunks: ['sh', 'u', 't'], group: 'sh-ch-digraphs' },
    { word: 'shed', chunks: ['sh', 'e', 'd'], group: 'sh-ch-digraphs' },
    { word: 'shin', chunks: ['sh', 'i', 'n'], group: 'sh-ch-digraphs' },
    { word: 'shell', chunks: ['sh', 'e', 'll'], group: 'sh-ch-digraphs' },
    { word: 'chip', chunks: ['ch', 'i', 'p'], group: 'sh-ch-digraphs' },
    { word: 'chop', chunks: ['ch', 'o', 'p'], group: 'sh-ch-digraphs' },
    { word: 'chat', chunks: ['ch', 'a', 't'], group: 'sh-ch-digraphs' },
    { word: 'chin', chunks: ['ch', 'i', 'n'], group: 'sh-ch-digraphs' },
    { word: 'chest', chunks: ['ch', 'e', 's', 't'], group: 'sh-ch-digraphs' },
    { word: 'check', chunks: ['ch', 'e', 'ck'], group: 'sh-ch-digraphs' },

    // blends-start
    { word: 'stop', chunks: ['s', 't', 'o', 'p'], group: 'blends-start' },
    { word: 'step', chunks: ['s', 't', 'e', 'p'], group: 'blends-start' },
    { word: 'spot', chunks: ['s', 'p', 'o', 't'], group: 'blends-start' },
    { word: 'spin', chunks: ['s', 'p', 'i', 'n'], group: 'blends-start' },
    { word: 'snap', chunks: ['s', 'n', 'a', 'p'], group: 'blends-start' },
    { word: 'snip', chunks: ['s', 'n', 'i', 'p'], group: 'blends-start' },
    { word: 'clap', chunks: ['c', 'l', 'a', 'p'], group: 'blends-start' },
    { word: 'clip', chunks: ['c', 'l', 'i', 'p'], group: 'blends-start' },
    { word: 'frog', chunks: ['f', 'r', 'o', 'g'], group: 'blends-start' },
    { word: 'flag', chunks: ['f', 'l', 'a', 'g'], group: 'blends-start' },
    { word: 'flat', chunks: ['f', 'l', 'a', 't'], group: 'blends-start' },
    { word: 'trip', chunks: ['t', 'r', 'i', 'p'], group: 'blends-start' },
    { word: 'trap', chunks: ['t', 'r', 'a', 'p'], group: 'blends-start' },
    { word: 'drop', chunks: ['d', 'r', 'o', 'p'], group: 'blends-start' },

    // blends-end
    { word: 'hand', chunks: ['h', 'a', 'n', 'd'], group: 'blends-end' },
    { word: 'sand', chunks: ['s', 'a', 'n', 'd'], group: 'blends-end' },
    { word: 'land', chunks: ['l', 'a', 'n', 'd'], group: 'blends-end' },
    { word: 'band', chunks: ['b', 'a', 'n', 'd'], group: 'blends-end' },
    { word: 'tent', chunks: ['t', 'e', 'n', 't'], group: 'blends-end' },
    { word: 'sent', chunks: ['s', 'e', 'n', 't'], group: 'blends-end' },
    { word: 'bent', chunks: ['b', 'e', 'n', 't'], group: 'blends-end' },
    { word: 'jump', chunks: ['j', 'u', 'm', 'p'], group: 'blends-end' },
    { word: 'bump', chunks: ['b', 'u', 'm', 'p'], group: 'blends-end' },
    { word: 'lamp', chunks: ['l', 'a', 'm', 'p'], group: 'blends-end' },
    { word: 'camp', chunks: ['c', 'a', 'm', 'p'], group: 'blends-end' },
    { word: 'nest', chunks: ['n', 'e', 's', 't'], group: 'blends-end' },
    { word: 'best', chunks: ['b', 'e', 's', 't'], group: 'blends-end' },
    { word: 'rest', chunks: ['r', 'e', 's', 't'], group: 'blends-end' },

    // silent-e
    { word: 'cape', chunks: ['c', 'a', 'pe'], group: 'silent-e' },
    { word: 'tape', chunks: ['t', 'a', 'pe'], group: 'silent-e' },
    { word: 'made', chunks: ['m', 'a', 'de'], group: 'silent-e' },
    { word: 'hate', chunks: ['h', 'a', 'te'], group: 'silent-e' },
    { word: 'bite', chunks: ['b', 'i', 'te'], group: 'silent-e' },
    { word: 'kite', chunks: ['k', 'i', 'te'], group: 'silent-e' },
    { word: 'pine', chunks: ['p', 'i', 'ne'], group: 'silent-e' },
    { word: 'hope', chunks: ['h', 'o', 'pe'], group: 'silent-e' },
    { word: 'note', chunks: ['n', 'o', 'te'], group: 'silent-e' },
    { word: 'cube', chunks: ['c', 'u', 'be'], group: 'silent-e' },
    { word: 'tube', chunks: ['t', 'u', 'be'], group: 'silent-e' },

    // sight-lookalikes
    { word: 'was', chunks: ['w', 'a', 's'], group: 'sight-lookalikes' },
    { word: 'saw', chunks: ['s', 'aw'], group: 'sight-lookalikes' },
    { word: 'on', chunks: ['o', 'n'], group: 'sight-lookalikes' },
    { word: 'no', chunks: ['n', 'o'], group: 'sight-lookalikes' },
    { word: 'of', chunks: ['o', 'f'], group: 'sight-lookalikes' },
    { word: 'off', chunks: ['o', 'ff'], group: 'sight-lookalikes' },
    { word: 'here', chunks: ['h', 'e', 're'], group: 'sight-lookalikes' },
    { word: 'were', chunks: ['w', 'e', 're'], group: 'sight-lookalikes' },
    { word: 'have', chunks: ['h', 'a', 've'], group: 'sight-lookalikes' },
    { word: 'has', chunks: ['h', 'a', 's'], group: 'sight-lookalikes' },
    { word: 'his', chunks: ['h', 'i', 's'], group: 'sight-lookalikes' },
    { word: 'her', chunks: ['h', 'er'], group: 'sight-lookalikes' },

    // vowel-teams
    { word: 'see', chunks: ['s', 'ee'], group: 'vowel-teams' },
    { word: 'sea', chunks: ['s', 'ea'], group: 'vowel-teams' },
    { word: 'bee', chunks: ['b', 'ee'], group: 'vowel-teams' },
    { word: 'tree', chunks: ['t', 'r', 'ee'], group: 'vowel-teams' },
    { word: 'feet', chunks: ['f', 'ee', 't'], group: 'vowel-teams' },
    { word: 'seat', chunks: ['s', 'ea', 't'], group: 'vowel-teams' },
    { word: 'meat', chunks: ['m', 'ea', 't'], group: 'vowel-teams' },
    { word: 'boat', chunks: ['b', 'oa', 't'], group: 'vowel-teams' },
    { word: 'coat', chunks: ['c', 'oa', 't'], group: 'vowel-teams' },
    { word: 'goat', chunks: ['g', 'oa', 't'], group: 'vowel-teams' },
    { word: 'rain', chunks: ['r', 'ai', 'n'], group: 'vowel-teams' },
    { word: 'train', chunks: ['t', 'r', 'ai', 'n'], group: 'vowel-teams' },
    { word: 'tail', chunks: ['t', 'ai', 'l'], group: 'vowel-teams' }
  ];

  const PRELOADED_STORIES = [
    {
      id: 'story-bog-dog',
      title: 'The Bog Dog',
      pages: [
        {
          tokens: [
            { text: 'A' },
            { text: 'big', chunks: ['b', 'i', 'g'], target: true },
            { text: 'dog', chunks: ['d', 'o', 'g'], target: true },
            { text: 'sat' },
            { text: 'in' },
            { text: 'a' },
            { text: 'bog', chunks: ['b', 'o', 'g'], target: true, punct: '.' }
          ],
          payoff: '🐕💧'
        },
        {
          tokens: [
            { text: 'Did' },
            { text: 'the' },
            { text: 'big', chunks: ['b', 'i', 'g'], target: true },
            { text: 'dog', chunks: ['d', 'o', 'g'], target: true },
            { text: 'dig', chunks: ['d', 'i', 'g'], target: true },
            { text: 'in' },
            { text: 'the' },
            { text: 'mud', chunks: ['m', 'u', 'd'], target: true, punct: '?' }
          ],
          payoff: '🐾🕳️'
        },
        {
          tokens: [
            { text: 'Yes', punct: '!' },
            { text: 'The' },
            { text: 'bad', chunks: ['b', 'a', 'd'], target: true },
            { text: 'dog', chunks: ['d', 'o', 'g'], target: true },
            { text: 'got' },
            { text: 'mud', chunks: ['m', 'u', 'd'], target: true },
            { text: 'on' },
            { text: 'dad', chunks: ['d', 'a', 'd'], target: true, punct: '.' }
          ],
          payoff: '👨🏽💦'
        },
        {
          tokens: [
            { text: 'Dad', chunks: ['D', 'a', 'd'], target: true },
            { text: 'got' },
            { text: 'mad', chunks: ['m', 'a', 'd'], target: true },
            { text: 'at' },
            { text: 'the' },
            { text: 'bog', chunks: ['b', 'o', 'g'], target: true },
            { text: 'dog', chunks: ['d', 'o', 'g'], target: true, punct: '.' }
          ],
          payoff: '😠🐕'
        },
        {
          tokens: [
            { text: 'Now' },
            { text: 'the' },
            { text: 'bad', chunks: ['b', 'a', 'd'], target: true },
            { text: 'dog', chunks: ['d', 'o', 'g'], target: true },
            { text: 'is' },
            { text: 'in' },
            { text: 'bed', chunks: ['b', 'e', 'd'], target: true, punct: '.' }
          ],
          payoff: '🛏️😴'
        }
      ]
    },
    {
      id: 'story-what-went-where',
      title: 'What Went Where?',
      pages: [
        {
          tokens: [
            { text: 'What', chunks: ['Wh', 'a', 't'], target: true },
            { text: 'went', chunks: ['w', 'e', 'n', 't'], target: true },
            { text: 'in' },
            { text: 'the' },
            { text: 'big', chunks: ['b', 'i', 'g'], target: true },
            { text: 'pot', chunks: ['p', 'o', 't'], target: true, punct: '?' }
          ],
          payoff: '🍲❓'
        },
        {
          tokens: [
            { text: 'Who', chunks: ['Wh', 'o'], target: true },
            { text: 'went', chunks: ['w', 'e', 'n', 't'], target: true },
            { text: 'out' },
            { text: 'when', chunks: ['wh', 'e', 'n'], target: true },
            { text: 'it' },
            { text: 'got' },
            { text: 'wet', chunks: ['w', 'e', 't'], target: true, punct: '?' }
          ],
          payoff: '🌧️🏃'
        },
        {
          tokens: [
            { text: 'Where', chunks: ['Wh', 'e', 're'], target: true },
            { text: 'did' },
            { text: 'my' },
            { text: 'cap', chunks: ['c', 'a', 'p'], target: true },
            { text: 'go' },
            { text: 'when', chunks: ['wh', 'e', 'n'], target: true },
            { text: 'I' },
            { text: 'ran', punct: '?' }
          ],
          payoff: '🧢💨'
        },
        {
          tokens: [
            { text: 'I' },
            { text: 'want', chunks: ['w', 'a', 'n', 't'], target: true },
            { text: 'to' },
            { text: 'know' },
            { text: 'who', chunks: ['wh', 'o'], target: true },
            { text: 'has' },
            { text: 'what', chunks: ['wh', 'a', 't'], target: true, punct: '!' }
          ],
          payoff: '🕵️🔎'
        },
        {
          tokens: [
            { text: 'When', chunks: ['Wh', 'e', 'n'], target: true },
            { text: 'you' },
            { text: 'look', punct: ',' },
            { text: 'where', chunks: ['wh', 'e', 're'], target: true },
            { text: 'is' },
            { text: 'the' },
            { text: 'cat', chunks: ['c', 'a', 't'], target: true, punct: '?' }
          ],
          payoff: '🐱🧢'
        }
      ]
    },
    {
      id: 'story-this-or-that',
      title: 'This or That?',
      pages: [
        {
          tokens: [
            { text: 'Is' },
            { text: 'this', chunks: ['th', 'i', 's'], target: true },
            { text: 'cap', chunks: ['c', 'a', 'p'], target: true },
            { text: 'big', chunks: ['b', 'i', 'g'], target: true },
            { text: 'or' },
            { text: 'that', chunks: ['th', 'a', 't'], target: true },
            { text: 'cap', chunks: ['c', 'a', 'p'], target: true, punct: '?' }
          ],
          payoff: '🧢🔍'
        },
        {
          tokens: [
            { text: 'They', chunks: ['Th', 'ey'], target: true },
            { text: 'sat' },
            { text: 'on' },
            { text: 'this', chunks: ['th', 'i', 's'], target: true },
            { text: 'mat', chunks: ['m', 'a', 't'], target: true, punct: ',' },
            { text: 'then', chunks: ['th', 'e', 'n'], target: true },
            { text: 'on' },
            { text: 'that', chunks: ['th', 'a', 't'], target: true, punct: '.' }
          ],
          payoff: '🐾↔️'
        },
        {
          tokens: [
            { text: 'Give' },
            { text: 'them', chunks: ['th', 'e', 'm'], target: true },
            { text: 'this', chunks: ['th', 'i', 's'], target: true },
            { text: 'pet', chunks: ['p', 'e', 't'], target: true, punct: ',' },
            { text: 'not' },
            { text: 'that', chunks: ['th', 'a', 't'], target: true },
            { text: 'one', punct: '.' }
          ],
          payoff: '🐶✋'
        },
        {
          tokens: [
            { text: 'This', chunks: ['Th', 'i', 's'], target: true },
            { text: 'pit', chunks: ['p', 'i', 't'], target: true },
            { text: 'is' },
            { text: 'less' },
            { text: 'than', chunks: ['th', 'a', 'n'], target: true },
            { text: 'that', chunks: ['th', 'a', 't'], target: true },
            { text: 'pit', chunks: ['p', 'i', 't'], target: true, punct: '.' }
          ],
          payoff: '🕳️📏'
        },
        {
          tokens: [
            { text: 'Then', chunks: ['Th', 'e', 'n'], target: true },
            { text: 'they', chunks: ['th', 'ey'], target: true },
            { text: 'put', chunks: ['p', 'u', 't'], target: true },
            { text: 'them', chunks: ['th', 'e', 'm'], target: true },
            { text: 'all' },
            { text: 'in' },
            { text: 'that', chunks: ['th', 'a', 't'], target: true },
            { text: 'cab', chunks: ['c', 'a', 'b'], target: true, punct: '!' }
          ],
          payoff: '🚕🐾'
        }
      ]
    },
    {
      id: 'story-cap-on-cat',
      title: 'The Cap on the Cat',
      pages: [
        {
          tokens: [
            { text: 'A' },
            { text: 'cat', chunks: ['c', 'a', 't'], target: true },
            { text: 'with' },
            { text: 'a' },
            { text: 'cap', chunks: ['c', 'a', 'p'], target: true },
            { text: 'sat' },
            { text: 'on' },
            { text: 'a' },
            { text: 'mat', chunks: ['m', 'a', 't'], target: true, punct: '.' }
          ],
          payoff: '🐱🧢'
        },
        {
          tokens: [
            { text: 'A' },
            { text: 'man', chunks: ['m', 'a', 'n'], target: true },
            { text: 'in' },
            { text: 'a' },
            { text: 'cab', chunks: ['c', 'a', 'b'], target: true },
            { text: 'had' },
            { text: 'a' },
            { text: 'map', chunks: ['m', 'a', 'p'], target: true, punct: '.' }
          ],
          payoff: '🚕🗺️'
        },
        {
          tokens: [
            { text: 'The' },
            { text: 'cat', chunks: ['c', 'a', 't'], target: true },
            { text: 'hid' },
            { text: 'the' },
            { text: 'map', chunks: ['m', 'a', 'p'], target: true },
            { text: 'in' },
            { text: 'a' },
            { text: 'can', chunks: ['c', 'a', 'n'], target: true, punct: '!' }
          ],
          payoff: '🥫🗺️'
        },
        {
          tokens: [
            { text: 'The' },
            { text: 'man', chunks: ['m', 'a', 'n'], target: true },
            { text: 'got' },
            { text: 'mad', chunks: ['m', 'a', 'd'], target: true },
            { text: 'at' },
            { text: 'the' },
            { text: 'cat', chunks: ['c', 'a', 't'], target: true },
            { text: 'in' },
            { text: 'the' },
            { text: 'cap', chunks: ['c', 'a', 'p'], target: true, punct: '.' }
          ],
          payoff: '😠🐱'
        },
        {
          tokens: [
            { text: 'Can', chunks: ['C', 'a', 'n'], target: true },
            { text: 'the' },
            { text: 'cat', chunks: ['c', 'a', 't'], target: true },
            { text: 'nap' },
            { text: 'on' },
            { text: 'the' },
            { text: 'cab', chunks: ['c', 'a', 'b'], target: true },
            { text: 'mat', chunks: ['m', 'a', 't'], target: true, punct: '?' }
          ],
          payoff: '🐱💤'
        }
      ]
    },
    {
      id: 'story-four-from-afar',
      title: 'Four From Afar',
      pages: [
        {
          tokens: [
            { text: 'Four', chunks: ['F', 'our'], target: true },
            { text: 'dogs', chunks: ['d', 'o', 'g', 's'], target: true },
            { text: 'ran' },
            { text: 'far', chunks: ['f', 'ar'], target: true },
            { text: 'from', chunks: ['f', 'r', 'o', 'm'], target: true },
            { text: 'dad', chunks: ['d', 'a', 'd'], target: true, punct: '.' }
          ],
          payoff: '🐕🐕🐕🐕'
        },
        {
          tokens: [
            { text: 'One' },
            { text: 'for', chunks: ['f', 'or'], target: true },
            { text: 'the' },
            { text: 'map', chunks: ['m', 'a', 'p'], target: true, punct: ',' },
            { text: 'one' },
            { text: 'for', chunks: ['f', 'or'], target: true },
            { text: 'the' },
            { text: 'form', chunks: ['f', 'or', 'm'], target: true, punct: '.' }
          ],
          payoff: '🗺️📄'
        },
        {
          tokens: [
            { text: 'From', chunks: ['F', 'r', 'o', 'm'], target: true },
            { text: 'far', chunks: ['f', 'ar'], target: true },
            { text: 'off', punct: ',' },
            { text: 'four', chunks: ['f', 'our'], target: true },
            { text: 'caps', chunks: ['c', 'a', 'p', 's'], target: true },
            { text: 'fell', punct: '.' }
          ],
          payoff: '🧢💨'
        },
        {
          tokens: [
            { text: 'It' },
            { text: 'is' },
            { text: 'too' },
            { text: 'far', chunks: ['f', 'ar'], target: true },
            { text: 'for', chunks: ['f', 'or'], target: true },
            { text: 'four', chunks: ['f', 'our'], target: true },
            { text: 'cats', chunks: ['c', 'a', 't', 's'], target: true },
            { text: 'to' },
            { text: 'run', punct: '.' }
          ],
          payoff: '🐱😮‍💨'
        },
        {
          tokens: [
            { text: 'Fill' },
            { text: 'the' },
            { text: 'form', chunks: ['f', 'or', 'm'], target: true },
            { text: 'for', chunks: ['f', 'or'], target: true },
            { text: 'a' },
            { text: 'cab', chunks: ['c', 'a', 'b'], target: true },
            { text: 'from', chunks: ['f', 'r', 'o', 'm'], target: true },
            { text: 'far', chunks: ['f', 'ar'], target: true },
            { text: 'off', punct: '!' }
          ],
          payoff: '🚕🏁'
        }
      ]
    },
    {
      id: 'story-ship-shop',
      title: 'The Ship Shop',
      pages: [
        {
          tokens: [
            { text: 'A' },
            { text: 'big', chunks: ['b', 'i', 'g'], target: true },
            { text: 'ship', chunks: ['sh', 'i', 'p'], target: true },
            { text: 'hit' },
            { text: 'a' },
            { text: 'shell', chunks: ['sh', 'e', 'll'], target: true, punct: '.' }
          ],
          payoff: '🚢🐚'
        },
        {
          tokens: [
            { text: 'Chip', chunks: ['Ch', 'i', 'p'], target: true },
            { text: 'ran' },
            { text: 'to' },
            { text: 'the' },
            { text: 'ship', chunks: ['sh', 'i', 'p'], target: true },
            { text: 'shop', chunks: ['sh', 'o', 'p'], target: true, punct: '.' }
          ],
          payoff: '🏪🏃'
        },
        {
          tokens: [
            { text: 'The' },
            { text: 'shop', chunks: ['sh', 'o', 'p'], target: true },
            { text: 'was', chunks: ['w', 'a', 's'], target: true },
            { text: 'shut', chunks: ['sh', 'u', 't'], target: true, punct: '!' }
          ],
          payoff: '🔒🚪'
        },
        {
          tokens: [
            { text: 'Chip', chunks: ['Ch', 'i', 'p'], target: true },
            { text: 'had' },
            { text: 'a' },
            { text: 'chat', chunks: ['ch', 'a', 't'], target: true },
            { text: 'by' },
            { text: 'the' },
            { text: 'shed', chunks: ['sh', 'e', 'd'], target: true, punct: '.' }
          ],
          payoff: '🗣️🏚️'
        },
        {
          tokens: [
            { text: 'Then' },
            { text: 'they' },
            { text: 'fixed' },
            { text: 'the' },
            { text: 'ship', chunks: ['sh', 'i', 'p'], target: true },
            { text: 'with' },
            { text: 'a' },
            { text: 'chop', chunks: ['ch', 'o', 'p'], target: true, punct: '!' }
          ],
          payoff: '⛵🔨'
        }
      ]
    },
    {
      id: 'story-was-it-saw',
      title: 'Was It Saw?',
      pages: [
        {
          tokens: [
            { text: 'Sam' },
            { text: 'saw', chunks: ['s', 'aw'], target: true },
            { text: 'a' },
            { text: 'bat', chunks: ['b', 'a', 't'], target: true },
            { text: 'on', chunks: ['o', 'n'], target: true },
            { text: 'the' },
            { text: 'bed', chunks: ['b', 'e', 'd'], target: true, punct: '.' }
          ],
          payoff: '🦇🛏️'
        },
        {
          tokens: [
            { text: 'Was', chunks: ['W', 'a', 's'], target: true },
            { text: 'it' },
            { text: 'here', chunks: ['h', 'e', 're'], target: true },
            { text: 'or' },
            { text: 'was', chunks: ['w', 'a', 's'], target: true },
            { text: 'it' },
            { text: 'off', chunks: ['o', 'ff'], target: true, punct: '?' }
          ],
          payoff: '👀❓'
        },
        {
          tokens: [
            { text: 'No', chunks: ['N', 'o'], target: true, punct: '!' },
            { text: 'The' },
            { text: 'bat', chunks: ['b', 'a', 't'], target: true },
            { text: 'was', chunks: ['w', 'a', 's'], target: true },
            { text: 'not' },
            { text: 'on', chunks: ['o', 'n'], target: true },
            { text: 'his', chunks: ['h', 'i', 's'], target: true },
            { text: 'bed', chunks: ['b', 'e', 'd'], target: true, punct: '.' }
          ],
          payoff: '🛏️💨'
        },
        {
          tokens: [
            { text: 'Sam' },
            { text: 'saw', chunks: ['s', 'aw'], target: true },
            { text: 'it' },
            { text: 'fly' },
            { text: 'off', chunks: ['o', 'ff'], target: true },
            { text: 'into' },
            { text: 'the' },
            { text: 'tree', chunks: ['t', 'r', 'ee'], target: true, punct: '.' }
          ],
          payoff: '🌳🦇'
        },
        {
          tokens: [
            { text: 'They' },
            { text: 'were', chunks: ['w', 'e', 're'], target: true },
            { text: 'glad' },
            { text: 'it' },
            { text: 'was', chunks: ['w', 'a', 's'], target: true },
            { text: 'up' },
            { text: 'there', chunks: ['th', 'e', 're'], target: true, punct: '.' }
          ],
          payoff: '😌🌙'
        }
      ]
    },
    {
      id: 'story-cap-and-cape',
      title: 'The Cap and the Cape',
      pages: [
        {
          tokens: [
            { text: 'Tim' },
            { text: 'had' },
            { text: 'a' },
            { text: 'red' },
            { text: 'cap', chunks: ['c', 'a', 'p'], target: true },
            { text: 'and' },
            { text: 'a' },
            { text: 'cape', chunks: ['c', 'a', 'pe'], target: true, punct: '.' }
          ],
          payoff: '🧢🦸'
        },
        {
          tokens: [
            { text: 'He' },
            { text: 'made', chunks: ['m', 'a', 'de'], target: true },
            { text: 'a' },
            { text: 'kite', chunks: ['k', 'i', 'te'], target: true },
            { text: 'with' },
            { text: 'tape', chunks: ['t', 'a', 'pe'], target: true, punct: '.' }
          ],
          payoff: '🪁🩹'
        },
        {
          tokens: [
            { text: 'His' },
            { text: 'pup' },
            { text: 'took' },
            { text: 'a' },
            { text: 'bite', chunks: ['b', 'i', 'te'], target: true },
            { text: 'of' },
            { text: 'the' },
            { text: 'kite', chunks: ['k', 'i', 'te'], target: true, punct: '!' }
          ],
          payoff: '🐶🪁'
        },
        {
          tokens: [
            { text: 'Tim' },
            { text: 'got' },
            { text: 'mad', chunks: ['m', 'a', 'd'], target: true },
            { text: 'at' },
            { text: 'that' },
            { text: 'bite', chunks: ['b', 'i', 'te'], target: true, punct: '.' }
          ],
          payoff: '😠🐾'
        },
        {
          tokens: [
            { text: 'With' },
            { text: 'more' },
            { text: 'tape', chunks: ['t', 'a', 'pe'], target: true },
            { text: 'there' },
            { text: 'is' },
            { text: 'hope', chunks: ['h', 'o', 'pe'], target: true },
            { text: 'to' },
            { text: 'fly', punct: '!' }
          ],
          payoff: '🪁🌤️'
        }
      ]
    },
    {
      id: 'story-frog-on-log',
      title: 'The Frog on the Log',
      pages: [
        {
          tokens: [
            { text: 'A' },
            { text: 'fat' },
            { text: 'frog', chunks: ['f', 'r', 'o', 'g'], target: true },
            { text: 'sat' },
            { text: 'on' },
            { text: 'a' },
            { text: 'flat', chunks: ['f', 'l', 'a', 't'], target: true },
            { text: 'log', punct: '.' }
          ],
          payoff: '🐸🪵'
        },
        {
          tokens: [
            { text: 'He' },
            { text: 'did' },
            { text: 'a' },
            { text: 'spin', chunks: ['s', 'p', 'i', 'n'], target: true },
            { text: 'and' },
            { text: 'a' },
            { text: 'big' },
            { text: 'jump', chunks: ['j', 'u', 'm', 'p'], target: true, punct: '!' }
          ],
          payoff: '🐸🌀'
        },
        {
          tokens: [
            { text: 'He' },
            { text: 'did' },
            { text: 'not' },
            { text: 'stop', chunks: ['s', 't', 'o', 'p'], target: true },
            { text: 'at' },
            { text: 'the' },
            { text: 'spot', chunks: ['s', 'p', 'o', 't'], target: true, punct: '.' }
          ],
          payoff: '💨🎯'
        },
        {
          tokens: [
            { text: 'He' },
            { text: 'had' },
            { text: 'a' },
            { text: 'trip', chunks: ['t', 'r', 'i', 'p'], target: true },
            { text: 'and' },
            { text: 'a' },
            { text: 'drop', chunks: ['d', 'r', 'o', 'p'], target: true },
            { text: 'in' },
            { text: 'mud', chunks: ['m', 'u', 'd'], target: true, punct: '.' }
          ],
          payoff: '💦🐸'
        },
        {
          tokens: [
            { text: 'Clap', chunks: ['C', 'l', 'a', 'p'], target: true },
            { text: 'for' },
            { text: 'the' },
            { text: 'frog', chunks: ['f', 'r', 'o', 'g'], target: true },
            { text: 'on' },
            { text: 'the' },
            { text: 'sand', chunks: ['s', 'a', 'n', 'd'], target: true, punct: '!' }
          ],
          payoff: '👏🐸'
        }
      ]
    },
    {
      id: 'story-goat-on-boat',
      title: 'The Goat on the Boat',
      pages: [
        {
          tokens: [
            { text: 'A' },
            { text: 'goat', chunks: ['g', 'oa', 't'], target: true },
            { text: 'in' },
            { text: 'a' },
            { text: 'coat', chunks: ['c', 'oa', 't'], target: true },
            { text: 'got' },
            { text: 'on' },
            { text: 'a' },
            { text: 'boat', chunks: ['b', 'oa', 't'], target: true, punct: '.' }
          ],
          payoff: '🐐⛵'
        },
        {
          tokens: [
            { text: 'He' },
            { text: 'took' },
            { text: 'a' },
            { text: 'seat', chunks: ['s', 'ea', 't'], target: true },
            { text: 'out' },
            { text: 'at' },
            { text: 'sea', chunks: ['s', 'ea'], target: true, punct: '.' }
          ],
          payoff: '🌊🪑'
        },
        {
          tokens: [
            { text: 'Then' },
            { text: 'rain', chunks: ['r', 'ai', 'n'], target: true },
            { text: 'fell' },
            { text: 'on' },
            { text: 'his' },
            { text: 'coat', chunks: ['c', 'oa', 't'], target: true },
            { text: 'and' },
            { text: 'feet', chunks: ['f', 'ee', 't'], target: true, punct: '.' }
          ],
          payoff: '🌧️🧥'
        },
        {
          tokens: [
            { text: 'See', chunks: ['S', 'ee'], target: true },
            { text: 'a' },
            { text: 'bee', chunks: ['b', 'ee'], target: true },
            { text: 'fly' },
            { text: 'to' },
            { text: 'the' },
            { text: 'tree', chunks: ['t', 'r', 'ee'], target: true, punct: '!' }
          ],
          payoff: '🐝🌳'
        },
        {
          tokens: [
            { text: 'The' },
            { text: 'goat', chunks: ['g', 'oa', 't'], target: true },
            { text: 'left' },
            { text: 'the' },
            { text: 'boat', chunks: ['b', 'oa', 't'], target: true },
            { text: 'for' },
            { text: 'a' },
            { text: 'train', chunks: ['t', 'r', 'ai', 'n'], target: true, punct: '!' }
          ],
          payoff: '🐐🚆'
        }
      ]
    }
  ];

  const GROUP_LABELS = {
    'wh-words': 'wh words (what, where)',
    'th-words': 'th words (this, that)',
    'f-words': 'f words (from, for, far)',
    'short-vowels': 'Middle vowels (bat, bet, bit)',
    'endings': 'Word endings (cat, cap, can)',
    'b-d-reversals': 'b / d mix-ups (bad, dad, dog)',
    'sh-ch-digraphs': 'sh / ch sounds (ship, chip)',
    'blends-start': 'Start blends (stop, frog)',
    'blends-end': 'End blends (hand, jump)',
    'silent-e': 'Silent e (cape, kite, hope)',
    'sight-lookalikes': 'Look-alikes (was, saw, on, no)',
    'vowel-teams': 'Vowel pairs (boat, rain, tree)',
    'custom': 'My Custom Words'
  };

  const DEFAULT_GREETING = 'Hello Charvi, Padhna Shuru kare';

  const DEFAULT_SETTINGS = {
    activeGroups: STARTER_GROUPS.slice(),
    sessionLength: 15,
    showChunkGaps: true,
    weakWordsOnly: false,
    mode: 'slider',
    guideLang: 'hi',
    seenGuideHint: false,
    greetingText: DEFAULT_GREETING
  };

  const AUDIO_SCRIPTS = {
    hi: {
      full: 'नमस्ते! यह ऐप बच्चों को अंदाज़ा लगाने के बजाय एक-एक आवाज़ पढ़ना सिखाता है। स्टेप-बाय-स्टेप मोड में हर टैप पर एक अक्षर खुलता है। सही पढ़ने पर रीड वेल दबाएँ। अगर बच्चा अंदाज़ा लगाए तो गेस्ड दबाएँ, वह शब्द थोड़ी देर बाद फिर आएगा। कहानी मोड में आगे के शब्द छिपे रहते हैं, और किसी शब्द को तोड़ने के लिए ब्रेक वर्ड दबाएँ। ऊपर माइक दबाकर आप अगला, सही, गलत, या तोड़ो बोलकर भी ऐप चला सकते हैं।',
      setup: 'यहाँ से आप तय कर सकते हैं कि एक बार में कितने शब्द आएँ और कौन से शब्द पैक अभ्यास में शामिल हों। अगर सिर्फ़ छूटे हुए शब्दों का अभ्यास करना है तो प्रैक्टिस मिस्ड वर्ड्स ऑन करें।',
      words: 'यहाँ अपने शब्द जोड़ें। बस शब्द टाइप करें जैसे शिप या शॉप, या डैश लगाकर लिखें। ऑटो-स्प्लिट दबाने से शब्द अपने आप छोटे टुकड़ों में बँट जाएगा।',
      stories: 'यहाँ अपनी कहानी लिखें। हर पेज के बीच एक खाली लाइन छोड़ें। ऑटो-मार्क फोनिक्स दबाने से कठिन शब्द अपने आप टुकड़ों में बदल जाएँगे।',
      backup: 'यहाँ से आप अपने सारे शब्दों और कहानियों का बैकअप डाउनलोड कर सकते हैं, या नई जेसन फ़ाइल जोड़कर लाइब्रेरी बढ़ा सकते हैं।'
    },
    en: {
      full: 'Welcome! This app helps children read left to right instead of guessing from the first letter. In Step-by-Step mode, each tap reveals one sound. Tap Read Well when decoded cleanly, or Guessed if your child guessed so it comes back a few cards later. In Story Time, upcoming words stay hidden, and Break Word lets you sound out a tricky word in place. You can also tap the mic icon at the top to navigate by voice in Hindi or English.',
      setup: 'Choose how many words to practice per session, select word packs, or turn on Practice Missed Words Only to review tricky words.',
      words: 'Type any words separated by commas, or use hyphens like wh-e-re. Tap Auto-Split to break regular words into sounds automatically.',
      stories: 'Type simple sentences separated by a blank line per page. Tap Auto-Mark Phonics to wrap decodable words automatically.',
      backup: 'Download a backup of your custom words and stories, or import a JSON word and story pack to grow your library.'
    }
  };

  // --- Storage Helpers ---
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  // --- State ---
  const storedSettings = loadJSON(STORAGE_KEYS.SETTINGS, null);
  let settings = { ...DEFAULT_SETTINGS, ...(storedSettings || {}) };
  if (!storedSettings || typeof storedSettings.greetingText !== 'string' || !storedSettings.greetingText.trim()) {
    settings.greetingText = DEFAULT_GREETING;
    saveJSON(STORAGE_KEYS.SETTINGS, settings);
  }
  let customWords = loadJSON(STORAGE_KEYS.CUSTOM_WORDS, []);
  let customStories = loadJSON(STORAGE_KEYS.CUSTOM_STORIES, []);
  let weakStats = loadJSON(STORAGE_KEYS.WEAK_STATS, {});

  let session = {
    queue: [],
    currentIndex: 0,
    revealedCount: 0,
    highlightEnding: false,
    attempts: 0,
    correct: 0,
    missedWords: [],
    groupStats: {},
    completed: false,
    initialLength: 0
  };

  let storyState = {
    storyId: PRELOADED_STORIES[0].id,
    pageIndex: 0,
    activeTokenIndex: 0,
    pageCompleted: false,
    chunking: false,
    chunkRevealedCount: 0
  };

  let feedbackTimer = null;
  let recognition = null;
  let isListening = false;
  let micGotResult = false;
  let micHadError = false;
  let activeUtterance = null;
  let isSpeaking = false;
  let speakWatchdog = null;
  let cachedVoices = [];
  let showGreeting = true;

  // --- DOM References ---
  const el = {
    modeBtns: Array.from(document.querySelectorAll('.mode-btn')),
    sessionProgress: document.getElementById('session-progress'),
    voiceCmdBtn: document.getElementById('voice-cmd-btn'),
    openGuideBtn: document.getElementById('open-guide-btn'),
    closeGuideBtn: document.getElementById('close-guide-btn'),
    guideBackdrop: document.getElementById('guide-backdrop'),
    guideModal: document.getElementById('guide-modal'),
    langBtns: Array.from(document.querySelectorAll('.lang-btn')),
    guideSpeakBtn: document.getElementById('guide-speak-btn'),
    guideSpeakLabel: document.getElementById('guide-speak-label'),
    guideAudioStatus: document.getElementById('guide-audio-status'),
    guideContentHi: document.getElementById('guide-content-hi'),
    guideContentEn: document.getElementById('guide-content-en'),
    guideStartBtn: document.getElementById('guide-start-btn'),

    openSettingsBtn: document.getElementById('open-settings-btn'),
    closeSettingsBtn: document.getElementById('close-settings-btn'),
    drawerBackdrop: document.getElementById('drawer-backdrop'),
    settingsDrawer: document.getElementById('settings-drawer'),
    settingsAudioStatus: document.getElementById('settings-audio-status'),

    greetingView: document.getElementById('greeting-view'),
    greetingHeading: document.getElementById('greeting-heading'),
    greetingEditRow: document.getElementById('greeting-edit-row'),
    greetingEditInput: document.getElementById('greeting-edit-input'),
    greetingEditToggleBtn: document.getElementById('greeting-edit-toggle-btn'),
    greetingStartBtn: document.getElementById('greeting-start-btn'),

    wordView: document.getElementById('word-view'),
    wordTapArea: document.getElementById('word-tap-area'),
    wordDisplay: document.getElementById('word-display'),
    wordMeta: document.getElementById('word-meta'),

    storyView: document.getElementById('story-view'),
    storySelect: document.getElementById('story-select'),
    storyPageIndicator: document.getElementById('story-page-indicator'),
    storyTapArea: document.getElementById('story-tap-area'),
    storySentence: document.getElementById('story-sentence'),
    storyChunkBar: document.getElementById('story-chunk-bar'),
    storyPayoff: document.getElementById('story-payoff'),

    reportView: document.getElementById('report-view'),
    reportAccuracy: document.getElementById('report-accuracy'),
    reportCounts: document.getElementById('report-counts'),
    reportGroups: document.getElementById('report-groups'),
    reportMissed: document.getElementById('report-missed'),
    reportDrillWeakBtn: document.getElementById('report-drill-weak-btn'),
    reportRestartBtn: document.getElementById('report-restart-btn'),

    controlBar: document.getElementById('control-bar'),
    feedbackPill: document.getElementById('feedback-pill'),
    drillControls: document.getElementById('drill-controls'),
    storyControls: document.getElementById('story-controls'),

    btnReset: document.getElementById('btn-reset'),
    btnHighlight: document.getElementById('btn-highlight'),
    btnMissed: document.getElementById('btn-missed'),
    btnCorrect: document.getElementById('btn-correct'),
    btnAdvance: document.getElementById('btn-advance'),

    btnStoryPrev: document.getElementById('btn-story-prev'),
    btnStoryChunk: document.getElementById('btn-story-chunk'),
    btnStoryMissed: document.getElementById('btn-story-missed'),
    btnStoryNext: document.getElementById('btn-story-next'),

    weakCountLabel: document.getElementById('weak-count-label'),
    totalLibraryCount: document.getElementById('total-library-count'),
    settingsGreetingInput: document.getElementById('settings-greeting-input'),
    toggleWeakOnly: document.getElementById('toggle-weak-only'),
    toggleChunkGaps: document.getElementById('toggle-chunk-gaps'),
    sessionLengthBtns: Array.from(document.querySelectorAll('.seg-btn')),
    groupToggles: document.getElementById('group-toggles'),
    selectAllGroupsBtn: document.getElementById('select-all-groups-btn'),
    selectCoreGroupsBtn: document.getElementById('select-core-groups-btn'),
    applyRestartBtn: document.getElementById('apply-restart-btn'),
    showGreetingBtn: document.getElementById('show-greeting-btn'),
    clearWeakBtn: document.getElementById('clear-weak-btn'),

    customWordForm: document.getElementById('custom-word-form'),
    customWordInput: document.getElementById('custom-word-input'),
    customWordGroup: document.getElementById('custom-word-group'),
    autoSplitWordBtn: document.getElementById('auto-split-word-btn'),
    customWordPreview: document.getElementById('custom-word-preview'),
    customWordsList: document.getElementById('custom-words-list'),

    customStoryForm: document.getElementById('custom-story-form'),
    customStoryTitle: document.getElementById('custom-story-title'),
    customStoryBody: document.getElementById('custom-story-body'),
    autoMarkStoryBtn: document.getElementById('auto-mark-story-btn'),
    customStoriesList: document.getElementById('custom-stories-list'),

    exportLibraryBtn: document.getElementById('export-library-btn'),
    importLibraryInput: document.getElementById('import-library-input'),
    importStatus: document.getElementById('import-status'),
    miniSpeakBtns: Array.from(document.querySelectorAll('.mini-speak-btn'))
  };

  // --- Phonics Chunking & Parsers ---
  function autoChunkFallback(wordText) {
    const clean = wordText.toLowerCase().replace(/[^a-z]/g, '');
    if (!clean) return [wordText];

    // Check known word lookup first for exact phonics splits
    const known = PRELOADED_WORDS.find((w) => w.word === clean);
    if (known) {
      let offset = 0;
      return known.chunks.map((c) => {
        const slice = wordText.slice(offset, offset + c.length);
        offset += c.length;
        return slice || c;
      });
    }

    const digraphs = [
      'wh', 'th', 'sh', 'ch', 'ph', 'qu', 'ck', 'ng', 'nk',
      'ee', 'ea', 'oa', 'ai', 'ay', 'oo', 'ou', 'ow', 'aw', 'ar', 'or', 'er', 'ir', 'ur', 'll', 'ff', 'ss'
    ];
    const chunks = [];
    let i = 0;
    while (i < clean.length) {
      // Handle trailing silent-e on CVCe words (e.g., cape -> c-a-pe)
      if (i === clean.length - 2 && /[bcdfghjklmnpqrstvwxyz]/.test(clean[i]) && clean[i + 1] === 'e' && clean.length >= 4) {
        chunks.push(wordText.slice(i, i + 2));
        break;
      }
      const two = clean.slice(i, i + 2);
      if (digraphs.includes(two)) {
        chunks.push(wordText.slice(i, i + 2));
        i += 2;
      } else {
        chunks.push(wordText.slice(i, i + 1));
        i += 1;
      }
    }
    return chunks.length ? chunks : [wordText];
  }

  function parseHyphenWord(raw) {
    const cleaned = raw.trim().toLowerCase().replace(/[^a-z-]/g, '');
    if (!cleaned) return null;
    if (cleaned.includes('-')) {
      const chunks = cleaned.split('-').filter(Boolean);
      if (chunks.length === 0) return null;
      return { word: chunks.join(''), chunks };
    }
    // Plain word without hyphens -> smart auto-split!
    const chunks = autoChunkFallback(cleaned);
    return { word: cleaned, chunks };
  }

  function parseWordListInput(raw) {
    return raw
      .split(/[\s,;]+/)
      .map((token) => parseHyphenWord(token))
      .filter(Boolean);
  }

  function autoMarkStoryPhonics(rawText) {
    const lookup = buildWordLookupMap();
    const lines = rawText.split('\n');
    const markedLines = lines.map((line) => {
      if (!line.trim()) return line;
      let left = line;
      let right = '';
      const pipeIdx = line.lastIndexOf('|');
      if (pipeIdx !== -1) {
        left = line.slice(0, pipeIdx);
        right = line.slice(pipeIdx);
      }

      const words = left.split(/(\s+)/);
      const out = words.map((part) => {
        if (!part.trim() || part.includes('[')) return part;
        const m = part.match(/^([A-Za-z]+)([.,!?;:'"]*)$/);
        if (!m) return part;
        const wordOnly = m[1];
        const punct = m[2] || '';
        const lower = wordOnly.toLowerCase();
        // Wrap words from our phonics bank or 3+ letter decodable words
        const known = lookup.get(lower);
        if (known) {
          let offset = 0;
          const casedChunks = known.chunks.map((c) => {
            const s = wordOnly.slice(offset, offset + c.length);
            offset += c.length;
            return s || c;
          });
          return `[${casedChunks.join('-')}]${punct}`;
        }
        if (wordOnly.length >= 3 && !['the', 'and', 'you', 'for'].includes(lower)) {
          return `[${autoChunkFallback(wordOnly).join('-')}]${punct}`;
        }
        return part;
      });
      return out.join('') + right;
    });
    return markedLines.join('\n');
  }

  function parseStoryText(bodyText) {
    const blocks = bodyText
      .split(/\n\s*\n|^---$/m)
      .map((b) => b.trim())
      .filter(Boolean);

    const pages = [];
    for (const block of blocks) {
      let line = block.replace(/\s*\n\s*/g, ' ').trim();
      let payoff = '✓';
      const pipeIdx = line.lastIndexOf('|');
      if (pipeIdx !== -1) {
        const right = line.slice(pipeIdx + 1).trim();
        const left = line.slice(0, pipeIdx).trim();
        if (left && right) {
          line = left;
          payoff = right;
        }
      }

      const rawTokens = line.split(/\s+/).filter(Boolean);
      const tokens = [];

      for (const raw of rawTokens) {
        const match = raw.match(/^\[([^\]]+)\]([.,!?;:'"]*)$/);
        if (match) {
          const rawChunks = match[1].split('-').filter(Boolean);
          const punct = match[2] || '';
          if (rawChunks.length > 0) {
            tokens.push({
              text: rawChunks.join(''),
              chunks: rawChunks,
              target: true,
              ...(punct ? { punct } : {})
            });
            continue;
          }
        }

        const plainMatch = raw.match(/^([A-Za-z0-9'-]+)([.,!?;:'"]*)$/);
        if (plainMatch) {
          const text = plainMatch[1];
          const punct = plainMatch[2] || '';
          tokens.push({
            text,
            ...(punct ? { punct } : {})
          });
        } else {
          tokens.push({ text: raw });
        }
      }

      if (tokens.length > 0) {
        pages.push({ tokens, payoff });
      }
    }

    return pages;
  }

  function getAllStories() {
    return [...PRELOADED_STORIES, ...customStories];
  }

  function getAllDrillWords() {
    return [...PRELOADED_WORDS, ...customWords];
  }

  function buildWordLookupMap() {
    const map = new Map();
    for (const item of PRELOADED_WORDS) {
      map.set(item.word.toLowerCase(), item);
    }
    for (const item of customWords) {
      map.set(item.word.toLowerCase(), item);
    }
    for (const story of getAllStories()) {
      for (const page of story.pages) {
        for (const token of page.tokens) {
          const key = token.text.toLowerCase().replace(/[^a-z]/g, '');
          if (key && token.chunks && !map.has(key)) {
            map.set(key, {
              word: key,
              chunks: token.chunks.map((c) => c.toLowerCase()),
              group: 'story'
            });
          }
        }
      }
    }
    return map;
  }

  function getWeakWordEntries() {
    const lookup = buildWordLookupMap();
    const entries = [];
    for (const [wordKey, stat] of Object.entries(weakStats)) {
      if (!stat || stat.misses <= 0) continue;
      const known = lookup.get(wordKey);
      if (known) {
        entries.push(known);
      } else if (Array.isArray(stat.chunks) && stat.chunks.length > 0) {
        entries.push({
          word: wordKey,
          chunks: stat.chunks,
          group: stat.group || 'story'
        });
      } else {
        entries.push({
          word: wordKey,
          chunks: autoChunkFallback(wordKey),
          group: stat.group || 'story'
        });
      }
    }
    return entries;
  }

  // --- Audio Guide (Hindi & English Speech Synthesis) ---
  function loadVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !window.speechSynthesis) return [];
    const list = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    if (list && list.length > 0) {
      cachedVoices = list;
    }
    return cachedVoices;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis) {
    loadVoices();
    if ('onvoiceschanged' in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  function setAudioStatus(msg) {
    if (el.guideAudioStatus) {
      el.guideAudioStatus.textContent = msg;
    }
    if (el.settingsAudioStatus) {
      el.settingsAudioStatus.textContent = msg;
      el.settingsAudioStatus.classList.toggle('hidden', !msg);
    }
    if (msg && !isGuideOpen() && !isDrawerOpen()) {
      showFeedback(msg);
    }
  }

  function playSoftTone() {
    try {
      const AudioCtx = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 520;
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.17);
      setTimeout(() => { try { ctx.close(); } catch {} }, 250);
    } catch {
      // ignore audio context errors
    }
  }

  function stopSpeaking() {
    isSpeaking = false;
    activeUtterance = null;
    if (speakWatchdog) {
      clearTimeout(speakWatchdog);
      speakWatchdog = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore cancel errors
      }
    }
    syncGuideLangUI();
  }

  function speakGuide(topic) {
    // Tapping speaker again while speaking stops playback cleanly
    if (isSpeaking) {
      stopSpeaking();
      setAudioStatus('');
      return false;
    }

    const wantedLang = settings.guideLang === 'en' ? 'en' : 'hi';
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !window.speechSynthesis) {
      playSoftTone();
      setAudioStatus('Speech playback is not supported in this browser.');
      return false;
    }

    const voices = loadVoices();
    const hiVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('hi'));
    const enVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    const anyVoice = hiVoice || enVoice || voices[0] || null;

    if (voices.length === 0) {
      playSoftTone();
      setAudioStatus('No voice engine is installed in this browser/OS (common on Linux desktop). Audio works on phone Chrome or with speech-dispatcher installed.');
      return false;
    }

    let speakLang = wantedLang;
    let preferredVoice = wantedLang === 'hi' ? hiVoice : enVoice;
    let statusNote = wantedLang === 'hi' ? '🔊 बोल रहा है... (रोकने के लिए फिर दबाएँ)' : '🔊 Speaking... (Tap again to stop)';

    if (wantedLang === 'hi' && !hiVoice) {
      // English-only OS voices stay completely silent on Devanagari text -> fall back to English voice
      speakLang = 'en';
      preferredVoice = enVoice || anyVoice;
      statusNote = 'No Hindi voice on this device — speaking English guide instead.';
    }

    const text = (AUDIO_SCRIPTS[speakLang] && AUDIO_SCRIPTS[speakLang][topic]) || AUDIO_SCRIPTS.en.full;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = preferredVoice && preferredVoice.lang ? preferredVoice.lang : (speakLang === 'hi' ? 'hi-IN' : 'en-US');
    utter.rate = 0.94;
    if (preferredVoice) utter.voice = preferredVoice;

    activeUtterance = utter;
    isSpeaking = true;
    syncGuideLangUI();
    setAudioStatus(statusNote);

    let started = false;
    utter.onstart = () => {
      started = true;
      if (speakWatchdog) {
        clearTimeout(speakWatchdog);
        speakWatchdog = null;
      }
    };

    utter.onend = () => {
      if (activeUtterance === utter) {
        isSpeaking = false;
        activeUtterance = null;
        if (speakWatchdog) {
          clearTimeout(speakWatchdog);
          speakWatchdog = null;
        }
        syncGuideLangUI();
        setAudioStatus('');
      }
    };

    utter.onerror = () => {
      if (activeUtterance === utter) {
        isSpeaking = false;
        activeUtterance = null;
        if (speakWatchdog) {
          clearTimeout(speakWatchdog);
          speakWatchdog = null;
        }
        playSoftTone();
        syncGuideLangUI();
        setAudioStatus('Browser could not play speech audio (no OS TTS voice active).');
      }
    };

    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      // Speak synchronously inside the click handler (required by mobile Chrome/Safari)
      window.speechSynthesis.speak(utter);
      speakWatchdog = setTimeout(() => {
        if (!started && isSpeaking && activeUtterance === utter) {
          playSoftTone();
          setAudioStatus('No sound output from browser speech engine — try on Android/iOS Chrome or install a system TTS voice.');
        }
      }, 900);
      return true;
    } catch {
      stopSpeaking();
      playSoftTone();
      setAudioStatus('Could not start speech playback on this browser.');
      return false;
    }
  }

  // --- Hands-Free Voice Commands (Hindi + English) ---
  function matchVoiceCommand(transcript) {
    const t = transcript.trim().toLowerCase();
    if (!t) return null;

    if (/(बंद करो|चुप|stop mic|stop listening|mic off)/.test(t)) return 'stop_mic';
    if (/(कहानी|story|kahani)/.test(t)) return 'mode_story';
    if (/(तेज|क्विक|quick|drill|शब्द)/.test(t)) return 'mode_drill';
    if (/(स्टेप|step|slider|धीरे)/.test(t)) return 'mode_slider';
    if (/(फिर से|रीसेट|शुरू|reset|again|phir se|hide)/.test(t)) return 'reset';
    if (/(तोड़ो|टुकड़े|ब्रेक|break|chunk|split|todo)/.test(t)) return 'chunk';
    if (/(हिंट|अंत|आखिरी|hint|end|ending|highlight)/.test(t)) return 'hint';
    if (/(गलत|चूक|मिस|guess|guessed|wrong|miss|missed|galat|nahi)/.test(t)) return 'missed';
    if (/(सही|ठीक|अच्छा|बढ़िया|read well|correct|good|right|sahi|theek|ok|yes)/.test(t)) return 'correct';
    if (/(अगला|आगे|बढ़ो|नेक्स्ट|चलो|next|agla|aage|show|open)/.test(t)) return 'next';
    return null;
  }

  function applyVoiceCommand(transcript) {
    const cmd = matchVoiceCommand(transcript);
    if (!cmd) {
      showFeedback(`🎙️ "${transcript.trim()}"`);
      return;
    }

    if (cmd === 'stop_mic') {
      stopVoiceRecognition();
      showFeedback('🎙️ Voice control off');
      return;
    }

    if (cmd === 'mode_story' || cmd === 'mode_drill' || cmd === 'mode_slider') {
      const targetMode = cmd.replace('mode_', '');
      switchMode(targetMode);
      showFeedback(`🎙️ ${transcript.trim()} → ${targetMode}`);
      return;
    }

    if (cmd === 'next') {
      if (settings.mode === 'story') advanceStory();
      else advanceDrillOrSlider();
      showFeedback(`🎙️ ${transcript.trim()} → Next`);
    } else if (cmd === 'correct') {
      if (settings.mode === 'story') advanceStory();
      else recordAttempt(true);
      showFeedback(`🎙️ ${transcript.trim()} → Read Well`);
    } else if (cmd === 'missed') {
      if (settings.mode === 'story') markStoryWordMissed();
      else recordAttempt(false);
      showFeedback(`🎙️ ${transcript.trim()} → Missed`);
    } else if (cmd === 'hint') {
      toggleHighlightEnding();
      showFeedback(`🎙️ ${transcript.trim()} → Hint`);
    } else if (cmd === 'chunk') {
      if (settings.mode === 'story') triggerStoryChunkFallback();
      showFeedback(`🎙️ ${transcript.trim()} → Break Word`);
    } else if (cmd === 'reset') {
      resetCurrentWordMask();
      showFeedback(`🎙️ ${transcript.trim()} → Reset`);
    }
  }

  function stopVoiceRecognition() {
    isListening = false;
    el.voiceCmdBtn.classList.remove('listening');
    if (recognition) {
      try {
        recognition.onstart = null;
        recognition.onresult = null;
        recognition.onerror = null;
        recognition.onend = null;
        recognition.stop();
      } catch {
        // ignore stop errors
      }
      recognition = null;
    }
  }

  function canAutoRestartMic() {
    const proto = typeof window !== 'undefined' && window.location ? window.location.protocol : '';
    if (proto === 'file:') return Promise.resolve(false);
    if (typeof navigator !== 'undefined' && navigator.permissions && navigator.permissions.query) {
      return navigator.permissions.query({ name: 'microphone' })
        .then((res) => res.state === 'granted')
        .catch(() => false);
    }
    return Promise.resolve(false);
  }

  function startSingleVoiceListen(SpeechRec) {
    micGotResult = false;
    micHadError = false;
    const rec = new SpeechRec();
    recognition = rec;
    rec.lang = settings.guideLang === 'hi' ? 'hi-IN' : 'en-IN';
    rec.continuous = false;
    rec.interimResults = false;

    rec.onstart = () => {
      if (recognition !== rec) return;
      isListening = true;
      el.voiceCmdBtn.classList.add('listening');
      showFeedback('🎙️ Listening... say "Agla / Next", "Sahi", "Galat"');
    };

    rec.onresult = (event) => {
      const last = event.results[event.results.length - 1];
      if (last && last.isFinal !== false && last[0]) {
        micGotResult = true;
        applyVoiceCommand(last[0].transcript);
      }
    };

    rec.onerror = (event) => {
      micHadError = true;
      const err = event && event.error;
      stopVoiceRecognition();
      if (err === 'not-allowed' || err === 'service-not-allowed') {
        const isFile = typeof window !== 'undefined' && window.location && window.location.protocol === 'file:';
        showFeedback(isFile
          ? 'Open via http://localhost (not file://) so mic permission stays saved'
          : 'Mic permission denied — allow mic in browser bar or tap buttons');
      } else if (err === 'no-speech') {
        showFeedback('No speech heard — tap mic again to speak');
      } else if (err === 'audio-capture') {
        showFeedback('No microphone detected on this device');
      } else if (err === 'network') {
        showFeedback('Voice recognition needs internet in Chrome — tap buttons instead');
      } else {
        showFeedback('Mic stopped — tap mic again when ready');
      }
    };

    rec.onend = () => {
      if (recognition !== rec) return;
      // Only continue automatically if a command succeeded AND mic permission is persisted (never loop prompts)
      if (isListening && micGotResult && !micHadError) {
        canAutoRestartMic().then((allowed) => {
          if (allowed && isListening) {
            try {
              startSingleVoiceListen(SpeechRec);
            } catch {
              stopVoiceRecognition();
            }
          } else {
            stopVoiceRecognition();
          }
        });
      } else {
        stopVoiceRecognition();
      }
    };

    rec.start();
  }

  function toggleVoiceRecognition() {
    if (isListening) {
      stopVoiceRecognition();
      showFeedback('Mic off');
      return;
    }

    const SpeechRec =
      typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SpeechRec) {
      showFeedback('Voice commands need Chrome/Edge — tap ? for help');
      return;
    }

    const isFile = typeof window !== 'undefined' && window.location && window.location.protocol === 'file:';
    if (isFile) {
      showFeedback('Note: file:// pages re-ask mic permission. Use http://localhost to save permission.');
    }

    try {
      startSingleVoiceListen(SpeechRec);
    } catch {
      stopVoiceRecognition();
      showFeedback('Could not start mic here');
    }
  }

  // --- Queue Builder (No consecutive duplicates) ---
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildSessionQueue() {
    let pool = [];
    if (settings.weakWordsOnly) {
      pool = getWeakWordEntries();
    } else {
      const activeSet = new Set(settings.activeGroups);
      pool = getAllDrillWords().filter((w) => activeSet.has(w.group));
    }

    if (pool.length === 0) {
      return [];
    }

    const targetLength = settings.sessionLength;
    const queue = [];
    let bag = [];
    let lastWord = null;

    while (queue.length < targetLength) {
      if (bag.length === 0) {
        bag = shuffleArray(pool);
        if (pool.length > 1 && bag[0].word === lastWord) {
          const swapIdx = bag.findIndex((item) => item.word !== lastWord);
          if (swapIdx > 0) {
            [bag[0], bag[swapIdx]] = [bag[swapIdx], bag[0]];
          }
        }
      }
      const next = bag.shift();
      queue.push({
        word: next.word,
        chunks: next.chunks.slice(),
        group: next.group,
        requeueCount: 0
      });
      lastWord = next.word;
    }

    return queue;
  }

  // --- Session Lifecycle ---
  function startNewSession() {
    const queue = buildSessionQueue();
    session = {
      queue,
      currentIndex: 0,
      revealedCount: 0,
      highlightEnding: false,
      attempts: 0,
      correct: 0,
      missedWords: [],
      groupStats: {},
      completed: false,
      initialLength: queue.length
    };
    render();
  }

  function showFeedback(text) {
    if (feedbackTimer) clearTimeout(feedbackTimer);
    el.feedbackPill.textContent = text;
    feedbackTimer = setTimeout(() => {
      el.feedbackPill.textContent = '';
    }, 1800);
  }

  function dismissFirstHint() {
    if (!settings.seenGuideHint) {
      settings.seenGuideHint = true;
      saveJSON(STORAGE_KEYS.SETTINGS, settings);
    }
  }

  function recordWeakMiss(wordText, chunks, group) {
    const key = wordText.toLowerCase().replace(/[^a-z]/g, '');
    if (!key) return;
    const prev = weakStats[key] || { misses: 0 };
    weakStats[key] = {
      misses: prev.misses + 1,
      chunks: chunks && chunks.length ? chunks.map((c) => c.toLowerCase()) : (prev.chunks || autoChunkFallback(key)),
      group: group || prev.group || 'story',
      lastMissedAt: Date.now()
    };
    saveJSON(STORAGE_KEYS.WEAK_STATS, weakStats);
    updateWeakCountUI();
  }

  function recordAttempt(isCorrect) {
    if (session.completed || session.currentIndex >= session.queue.length) return;
    dismissFirstHint();
    const item = session.queue[session.currentIndex];

    session.attempts += 1;
    if (!session.groupStats[item.group]) {
      session.groupStats[item.group] = { attempts: 0, correct: 0 };
    }
    session.groupStats[item.group].attempts += 1;

    if (isCorrect) {
      session.correct += 1;
      session.groupStats[item.group].correct += 1;
      showFeedback('Read well');
    } else {
      session.missedWords.push(item.word);
      recordWeakMiss(item.word, item.chunks, item.group);

      const remaining = session.queue.length - (session.currentIndex + 1);
      const maxTotalCards = session.initialLength + 20;
      const canRequeue =
        session.queue.length < maxTotalCards &&
        ((remaining > 0 && item.requeueCount < 2) || (remaining === 0 && item.requeueCount < 1));

      if (canRequeue) {
        const offset = 2 + Math.floor(Math.random() * 2);
        const insertAt = Math.min(session.currentIndex + 1 + offset, session.queue.length);
        session.queue.splice(insertAt, 0, {
          word: item.word,
          chunks: item.chunks.slice(),
          group: item.group,
          requeueCount: item.requeueCount + 1
        });
        showFeedback(remaining > 0 ? 'Marked guessed — returns soon' : 'Marked guessed — final retry');
      } else {
        showFeedback('Marked guessed');
      }
    }

    session.currentIndex += 1;
    session.revealedCount = 0;
    session.highlightEnding = false;

    if (session.currentIndex >= session.queue.length) {
      session.completed = true;
    }

    render();
  }

  function advanceDrillOrSlider() {
    if (session.completed || session.currentIndex >= session.queue.length) return;
    dismissFirstHint();
    const item = session.queue[session.currentIndex];

    if (settings.mode === 'slider') {
      if (session.revealedCount < item.chunks.length) {
        session.revealedCount += 1;
        renderWordStage();
        return;
      }
    }

    recordAttempt(true);
  }

  function resetCurrentWordMask() {
    if (settings.mode === 'story') {
      if (storyState.chunking) {
        storyState.chunkRevealedCount = 0;
        renderStoryStage();
        showFeedback('Word hidden again');
      }
      return;
    }

    if (settings.mode === 'slider' && !session.completed) {
      session.revealedCount = 0;
      session.highlightEnding = false;
      renderWordStage();
      showFeedback('Word hidden again');
    }
  }

  function toggleHighlightEnding() {
    if (settings.mode !== 'slider' || session.completed) return;
    session.highlightEnding = !session.highlightEnding;
    renderWordStage();
  }

  function switchMode(nextMode) {
    const wasGreeting = showGreeting;
    showGreeting = false;
    if (nextMode === settings.mode && !wasGreeting) return;
    settings.mode = nextMode;
    saveJSON(STORAGE_KEYS.SETTINGS, settings);
    if (nextMode !== 'story' && session.queue.length === 0) {
      startNewSession();
    } else {
      session.revealedCount = 0;
      session.highlightEnding = false;
      render();
    }
  }

  // --- Story Mode Mechanics ---
  function getCurrentStory() {
    const all = getAllStories();
    return all.find((s) => s.id === storyState.storyId) || all[0];
  }

  function getActiveStoryToken() {
    const story = getCurrentStory();
    const page = story.pages[storyState.pageIndex];
    if (!page) return null;
    return page.tokens[storyState.activeTokenIndex] || null;
  }

  function triggerStoryChunkFallback() {
    if (storyState.pageCompleted) return;
    const token = getActiveStoryToken();
    if (!token) return;

    if (storyState.chunking) {
      storyState.chunking = false;
      storyState.chunkRevealedCount = 0;
    } else {
      if (!token.chunks || token.chunks.length === 0) {
        token.chunks = autoChunkFallback(token.text);
      }
      storyState.chunking = true;
      storyState.chunkRevealedCount = 0;
    }
    renderStoryStage();
  }

  function markStoryWordMissed() {
    if (storyState.pageCompleted) return;
    const token = getActiveStoryToken();
    if (!token) return;

    const chunks = token.chunks && token.chunks.length ? token.chunks : autoChunkFallback(token.text);
    recordWeakMiss(token.text, chunks, 'story');
    showFeedback(`Saved "${token.text.toLowerCase()}" to practice list`);
  }

  function advanceStory() {
    const story = getCurrentStory();
    const page = story.pages[storyState.pageIndex];
    if (!page) return;

    if (storyState.pageCompleted) {
      if (storyState.pageIndex < story.pages.length - 1) {
        storyState.pageIndex += 1;
      } else {
        storyState.pageIndex = 0;
      }
      storyState.activeTokenIndex = 0;
      storyState.pageCompleted = false;
      storyState.chunking = false;
      storyState.chunkRevealedCount = 0;
      renderStoryStage();
      return;
    }

    if (storyState.chunking) {
      const token = page.tokens[storyState.activeTokenIndex];
      const chunks = token.chunks || autoChunkFallback(token.text);
      if (storyState.chunkRevealedCount < chunks.length) {
        storyState.chunkRevealedCount += 1;
        renderStoryStage();
        return;
      }
      storyState.chunking = false;
      storyState.chunkRevealedCount = 0;
    }

    if (storyState.activeTokenIndex < page.tokens.length - 1) {
      storyState.activeTokenIndex += 1;
    } else {
      storyState.pageCompleted = true;
    }

    renderStoryStage();
  }

  function prevStoryPage() {
    if (storyState.pageIndex > 0) {
      storyState.pageIndex -= 1;
      storyState.activeTokenIndex = 0;
      storyState.pageCompleted = false;
      storyState.chunking = false;
      storyState.chunkRevealedCount = 0;
      renderStoryStage();
    }
  }

  // --- Rendering ---
  function renderGreeting() {
    const text = (settings.greetingText || '').trim() || DEFAULT_GREETING;
    el.greetingHeading.textContent = text;
    if (el.greetingEditInput.value !== text) {
      el.greetingEditInput.value = text;
    }
  }

  function dismissGreeting() {
    if (!showGreeting) return;
    showGreeting = false;
    render();
  }

  function render() {
    el.modeBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === settings.mode);
    });

    if (showGreeting) {
      el.greetingView.classList.remove('hidden');
      el.wordView.classList.add('hidden');
      el.storyView.classList.add('hidden');
      el.reportView.classList.add('hidden');
      el.controlBar.classList.add('hidden');
      el.sessionProgress.textContent = 'Welcome';
      renderGreeting();
      return;
    }

    el.greetingView.classList.add('hidden');
    const isStory = settings.mode === 'story';

    if (isStory) {
      el.wordView.classList.add('hidden');
      el.reportView.classList.add('hidden');
      el.storyView.classList.remove('hidden');
      el.drillControls.classList.add('hidden');
      el.storyControls.classList.remove('hidden');
      el.controlBar.classList.remove('hidden');
      renderStorySelect();
      renderStoryStage();
      return;
    }

    el.storyView.classList.add('hidden');
    el.storyControls.classList.add('hidden');

    if (session.completed) {
      el.wordView.classList.add('hidden');
      el.reportView.classList.remove('hidden');
      el.controlBar.classList.add('hidden');
      renderReport();
      return;
    }

    el.reportView.classList.add('hidden');
    el.wordView.classList.remove('hidden');
    el.drillControls.classList.remove('hidden');
    el.controlBar.classList.remove('hidden');

    const isSlider = settings.mode === 'slider';
    el.btnReset.classList.toggle('hidden', !isSlider);
    el.btnHighlight.classList.toggle('hidden', !isSlider);

    renderWordStage();
  }

  function renderWordStage() {
    el.wordDisplay.innerHTML = '';

    if (session.queue.length === 0) {
      el.sessionProgress.textContent = '0 / 0';
      const emptyMsg = document.createElement('span');
      emptyMsg.style.fontSize = '1.15rem';
      emptyMsg.style.fontWeight = '500';
      emptyMsg.style.color = 'var(--text-muted)';
      emptyMsg.textContent = settings.weakWordsOnly
        ? 'No missed words yet. Tap Guessed (2) whenever your child guesses.'
        : 'Open Settings (gear icon) and turn on at least one word pack.';
      el.wordDisplay.appendChild(emptyMsg);
      el.wordMeta.textContent = '';
      return;
    }

    const item = session.queue[session.currentIndex];
    el.sessionProgress.textContent = `${session.currentIndex + 1} / ${session.queue.length}`;
    const friendlyGroup = GROUP_LABELS[item.group] || item.group;

    if (settings.mode === 'slider') {
      el.wordDisplay.classList.toggle('chunk-gaps-on', settings.showChunkGaps);

      item.chunks.forEach((chunkText, idx) => {
        const span = document.createElement('span');
        const isRevealed = idx < session.revealedCount;
        span.className = 'chunk ' + (isRevealed ? 'revealed' : 'masked');

        if (isRevealed) {
          span.textContent = chunkText;
          if (session.highlightEnding && idx >= 1) {
            span.classList.add('ending-highlight');
          }
        } else {
          span.setAttribute('aria-hidden', 'true');
        }
        el.wordDisplay.appendChild(span);
      });

      el.btnHighlight.classList.toggle('active', session.highlightEnding);
      const remainingChunks = Math.max(0, item.chunks.length - session.revealedCount);
      if (!settings.seenGuideHint && session.currentIndex === 0 && session.revealedCount === 0) {
        el.wordMeta.textContent = 'Tap word or Next for one sound · Tap ? for Hindi / English help';
      } else {
        el.wordMeta.textContent = remainingChunks > 0
          ? `${friendlyGroup} · ${session.revealedCount}/${item.chunks.length} sounds`
          : `${friendlyGroup} · ready`;
      }
    } else {
      el.wordDisplay.classList.remove('chunk-gaps-on');
      const span = document.createElement('span');
      span.textContent = item.word;
      el.wordDisplay.appendChild(span);
      el.wordMeta.textContent = friendlyGroup;
    }
  }

  function renderStorySelect() {
    const stories = getAllStories();
    el.storySelect.innerHTML = '';
    for (const story of stories) {
      const opt = document.createElement('option');
      opt.value = story.id;
      opt.textContent = story.title;
      if (story.id === storyState.storyId) {
        opt.selected = true;
      }
      el.storySelect.appendChild(opt);
    }
    if (!stories.some((s) => s.id === storyState.storyId)) {
      storyState.storyId = stories[0].id;
    }
  }

  function renderStoryStage() {
    const story = getCurrentStory();
    const page = story.pages[storyState.pageIndex];
    if (!page) return;

    el.sessionProgress.textContent = `${storyState.pageIndex + 1} / ${story.pages.length}`;
    el.storyPageIndicator.textContent = `Page ${storyState.pageIndex + 1} of ${story.pages.length}`;
    el.btnStoryPrev.disabled = storyState.pageIndex === 0;
    el.btnStoryChunk.classList.toggle('active', storyState.chunking);

    el.storySentence.innerHTML = '';

    page.tokens.forEach((token, idx) => {
      const span = document.createElement('span');

      if (storyState.pageCompleted || idx < storyState.activeTokenIndex) {
        span.className = 'story-token read';
        span.textContent = token.text;
        el.storySentence.appendChild(span);
        if (token.punct) {
          const p = document.createElement('span');
          p.className = 'story-punct';
          p.textContent = token.punct;
          el.storySentence.appendChild(p);
        }
      } else if (idx === storyState.activeTokenIndex) {
        span.className = 'story-token active';

        if (storyState.chunking) {
          span.classList.add('chunking');
          const chunks = token.chunks || autoChunkFallback(token.text);
          chunks.forEach((c, cIdx) => {
            const cSpan = document.createElement('span');
            const isShown = cIdx < storyState.chunkRevealedCount;
            cSpan.className = 'chunk ' + (isShown ? 'revealed' : 'masked');
            if (isShown) {
              cSpan.textContent = c;
            } else {
              cSpan.setAttribute('aria-hidden', 'true');
            }
            span.appendChild(cSpan);
          });
        } else {
          span.textContent = token.text;
        }

        el.storySentence.appendChild(span);
        if (token.punct) {
          const p = document.createElement('span');
          p.className = 'story-punct';
          p.textContent = token.punct;
          el.storySentence.appendChild(p);
        }
      } else {
        span.className = 'story-token upcoming';
        span.setAttribute('aria-hidden', 'true');
        el.storySentence.appendChild(span);
      }
    });

    if (storyState.chunking) {
      const token = page.tokens[storyState.activeTokenIndex];
      const chunks = token.chunks || autoChunkFallback(token.text);
      el.storyChunkBar.textContent = `Sounding out word (${storyState.chunkRevealedCount}/${chunks.length} sounds)`;
      el.storyChunkBar.classList.remove('hidden');
    } else {
      el.storyChunkBar.classList.add('hidden');
    }

    if (storyState.pageCompleted) {
      el.storyPayoff.innerHTML = '';
      const visual = document.createElement('span');
      visual.className = 'story-payoff-visual';
      visual.textContent = page.payoff || '✓';

      const action = document.createElement('span');
      action.className = 'story-payoff-action';
      action.textContent = storyState.pageIndex < story.pages.length - 1
        ? 'Tap or Next for Page →'
        : 'Story Done · Tap to Replay →';

      el.storyPayoff.appendChild(visual);
      el.storyPayoff.appendChild(action);
      el.storyPayoff.classList.remove('hidden');
    } else {
      el.storyPayoff.classList.add('hidden');
      el.storyPayoff.innerHTML = '';
    }
  }

  function renderReport() {
    el.sessionProgress.textContent = 'Done';
    const pct = session.attempts > 0 ? Math.round((session.correct / session.attempts) * 100) : 0;
    el.reportAccuracy.textContent = `${pct}%`;
    el.reportCounts.textContent = `${session.correct} / ${session.attempts}`;

    el.reportGroups.innerHTML = '';
    for (const [group, stat] of Object.entries(session.groupStats)) {
      const li = document.createElement('li');
      const gPct = stat.attempts > 0 ? Math.round((stat.correct / stat.attempts) * 100) : 0;
      const nameSpan = document.createElement('span');
      nameSpan.textContent = GROUP_LABELS[group] || group;
      const valSpan = document.createElement('span');
      valSpan.textContent = `${stat.correct}/${stat.attempts} (${gPct}%)`;
      li.appendChild(nameSpan);
      li.appendChild(valSpan);
      el.reportGroups.appendChild(li);
    }

    el.reportMissed.innerHTML = '';
    const uniqueMissed = Array.from(new Set(session.missedWords));
    if (uniqueMissed.length === 0) {
      const none = document.createElement('span');
      none.style.color = 'var(--text-muted)';
      none.style.fontSize = '0.92rem';
      none.textContent = 'None — steady left-to-right reading!';
      el.reportMissed.appendChild(none);
    } else {
      for (const word of uniqueMissed) {
        const chip = document.createElement('span');
        chip.className = 'missed-chip';
        chip.textContent = word;
        el.reportMissed.appendChild(chip);
      }
    }

    const weakCount = getWeakWordEntries().length;
    el.reportDrillWeakBtn.classList.toggle('hidden', weakCount === 0);
  }

  // --- Guide Modal ---
  function isGuideOpen() {
    return !el.guideModal.classList.contains('hidden');
  }

  function syncGuideLangUI() {
    const isHi = settings.guideLang !== 'en';
    el.langBtns.forEach((btn) => {
      btn.classList.toggle('active', (btn.dataset.lang === 'hi') === isHi);
    });
    el.guideContentHi.classList.toggle('hidden', !isHi);
    el.guideContentEn.classList.toggle('hidden', isHi);
    if (isSpeaking) {
      el.guideSpeakLabel.textContent = isHi ? 'रोकें (Stop)' : 'Stop Audio';
    } else {
      el.guideSpeakLabel.textContent = isHi ? 'हिंदी में सुनें' : 'Listen in English';
    }
  }

  function openGuide() {
    dismissFirstHint();
    setAudioStatus('');
    syncGuideLangUI();
    el.guideBackdrop.classList.remove('hidden');
    el.guideModal.classList.remove('hidden');
  }

  function closeGuide() {
    stopSpeaking();
    setAudioStatus('');
    el.guideBackdrop.classList.add('hidden');
    el.guideModal.classList.add('hidden');
    renderWordStage();
  }

  // --- Settings Drawer UI ---
  function isDrawerOpen() {
    return !el.settingsDrawer.classList.contains('hidden');
  }

  function openDrawer() {
    setAudioStatus('');
    syncSettingsUI();
    el.drawerBackdrop.classList.remove('hidden');
    el.settingsDrawer.classList.remove('hidden');
  }

  function closeDrawer() {
    stopSpeaking();
    setAudioStatus('');
    el.drawerBackdrop.classList.add('hidden');
    el.settingsDrawer.classList.add('hidden');
  }

  function updateWeakCountUI() {
    el.weakCountLabel.textContent = String(getWeakWordEntries().length);
  }

  function syncSettingsUI() {
    updateWeakCountUI();
    const allWords = getAllDrillWords();
    el.totalLibraryCount.textContent = String(allWords.length);
    el.settingsGreetingInput.value = settings.greetingText || DEFAULT_GREETING;
    el.toggleWeakOnly.checked = Boolean(settings.weakWordsOnly);
    el.toggleChunkGaps.checked = Boolean(settings.showChunkGaps);

    el.sessionLengthBtns.forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.length) === settings.sessionLength);
    });

    el.groupToggles.innerHTML = '';
    Object.keys(GROUP_LABELS).forEach((groupKey) => {
      const count = allWords.filter((w) => w.group === groupKey).length;
      const label = document.createElement('label');
      label.className = 'group-check';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.value = groupKey;
      cb.checked = settings.activeGroups.includes(groupKey);
      cb.addEventListener('change', () => {
        if (cb.checked) {
          if (!settings.activeGroups.includes(groupKey)) {
            settings.activeGroups.push(groupKey);
          }
        } else {
          settings.activeGroups = settings.activeGroups.filter((g) => g !== groupKey);
        }
        saveJSON(STORAGE_KEYS.SETTINGS, settings);
      });

      const txt = document.createElement('span');
      txt.textContent = `${GROUP_LABELS[groupKey]} (${count})`;

      label.appendChild(cb);
      label.appendChild(txt);
      el.groupToggles.appendChild(label);
    });

    renderCustomWordsList();
    renderCustomStoriesList();
  }

  function renderCustomWordsList() {
    el.customWordsList.innerHTML = '';
    customWords.forEach((item, index) => {
      const li = document.createElement('li');
      const info = document.createElement('span');
      info.textContent = `${item.word} (${item.chunks.join('-')}) · ${GROUP_LABELS[item.group] || item.group}`;

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'delete-item-btn';
      delBtn.textContent = 'Remove';
      delBtn.addEventListener('click', () => {
        customWords.splice(index, 1);
        saveJSON(STORAGE_KEYS.CUSTOM_WORDS, customWords);
        syncSettingsUI();
      });

      li.appendChild(info);
      li.appendChild(delBtn);
      el.customWordsList.appendChild(li);
    });
  }

  function renderCustomStoriesList() {
    el.customStoriesList.innerHTML = '';
    customStories.forEach((story, index) => {
      const li = document.createElement('li');
      const info = document.createElement('span');
      info.textContent = `${story.title} (${story.pages.length} pages)`;

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'delete-item-btn';
      delBtn.textContent = 'Remove';
      delBtn.addEventListener('click', () => {
        customStories.splice(index, 1);
        saveJSON(STORAGE_KEYS.CUSTOM_STORIES, customStories);
        if (storyState.storyId === story.id) {
          storyState.storyId = PRELOADED_STORIES[0].id;
          storyState.pageIndex = 0;
          storyState.activeTokenIndex = 0;
          storyState.pageCompleted = false;
        }
        syncSettingsUI();
        if (settings.mode === 'story') {
          renderStorySelect();
          renderStoryStage();
        }
      });

      li.appendChild(info);
      li.appendChild(delBtn);
      el.customStoriesList.appendChild(li);
    });
  }

  // --- Event Listeners ---
  function updateGreetingText(rawText) {
    const cleaned = rawText.trim();
    settings.greetingText = cleaned || DEFAULT_GREETING;
    saveJSON(STORAGE_KEYS.SETTINGS, settings);
    el.greetingHeading.textContent = settings.greetingText;
    if (el.settingsGreetingInput.value !== rawText) {
      el.settingsGreetingInput.value = rawText;
    }
    if (el.greetingEditInput.value !== rawText) {
      el.greetingEditInput.value = rawText;
    }
  }

  el.greetingEditToggleBtn.addEventListener('click', () => {
    const isHidden = el.greetingEditRow.classList.contains('hidden');
    el.greetingEditRow.classList.toggle('hidden', !isHidden);
    el.greetingEditToggleBtn.textContent = isHidden ? 'Done editing' : 'Edit greeting';
    if (isHidden) {
      el.greetingEditInput.value = settings.greetingText || DEFAULT_GREETING;
    }
  });

  el.greetingEditInput.addEventListener('input', () => {
    updateGreetingText(el.greetingEditInput.value);
  });

  el.greetingEditInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      el.greetingEditRow.classList.add('hidden');
      el.greetingEditToggleBtn.textContent = 'Edit greeting';
    }
  });

  el.greetingStartBtn.addEventListener('click', () => {
    el.greetingEditRow.classList.add('hidden');
    el.greetingEditToggleBtn.textContent = 'Edit greeting';
    dismissGreeting();
    el.greetingStartBtn.blur();
  });

  el.modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      switchMode(btn.dataset.mode);
      btn.blur();
    });
  });

  el.wordTapArea.addEventListener('click', () => advanceDrillOrSlider());
  el.storyTapArea.addEventListener('click', () => advanceStory());

  el.btnReset.addEventListener('click', () => { resetCurrentWordMask(); el.btnReset.blur(); });
  el.btnHighlight.addEventListener('click', () => { toggleHighlightEnding(); el.btnHighlight.blur(); });
  el.btnMissed.addEventListener('click', () => { recordAttempt(false); el.btnMissed.blur(); });
  el.btnCorrect.addEventListener('click', () => { recordAttempt(true); el.btnCorrect.blur(); });
  el.btnAdvance.addEventListener('click', () => { advanceDrillOrSlider(); el.btnAdvance.blur(); });

  el.btnStoryPrev.addEventListener('click', () => { prevStoryPage(); el.btnStoryPrev.blur(); });
  el.btnStoryChunk.addEventListener('click', () => { triggerStoryChunkFallback(); el.btnStoryChunk.blur(); });
  el.btnStoryMissed.addEventListener('click', () => { markStoryWordMissed(); el.btnStoryMissed.blur(); });
  el.btnStoryNext.addEventListener('click', () => { advanceStory(); el.btnStoryNext.blur(); });

  el.storySelect.addEventListener('change', (e) => {
    storyState.storyId = e.target.value;
    storyState.pageIndex = 0;
    storyState.activeTokenIndex = 0;
    storyState.pageCompleted = false;
    storyState.chunking = false;
    storyState.chunkRevealedCount = 0;
    renderStoryStage();
    el.storySelect.blur();
  });

  el.reportRestartBtn.addEventListener('click', () => startNewSession());
  el.reportDrillWeakBtn.addEventListener('click', () => {
    settings.weakWordsOnly = true;
    saveJSON(STORAGE_KEYS.SETTINGS, settings);
    startNewSession();
  });

  // Voice & Parent Guide Events
  el.voiceCmdBtn.addEventListener('click', () => {
    toggleVoiceRecognition();
    el.voiceCmdBtn.blur();
  });

  el.openGuideBtn.addEventListener('click', openGuide);
  el.closeGuideBtn.addEventListener('click', closeGuide);
  el.guideBackdrop.addEventListener('click', closeGuide);
  el.guideStartBtn.addEventListener('click', closeGuide);

  el.langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      settings.guideLang = btn.dataset.lang === 'en' ? 'en' : 'hi';
      saveJSON(STORAGE_KEYS.SETTINGS, settings);
      stopSpeaking();
      syncGuideLangUI();
    });
  });

  el.guideSpeakBtn.addEventListener('click', () => speakGuide('full'));
  el.miniSpeakBtns.forEach((btn) => {
    btn.addEventListener('click', () => speakGuide(btn.dataset.speakTopic));
  });

  // Settings Drawer
  el.openSettingsBtn.addEventListener('click', openDrawer);
  el.closeSettingsBtn.addEventListener('click', closeDrawer);
  el.drawerBackdrop.addEventListener('click', closeDrawer);

  el.settingsGreetingInput.addEventListener('input', () => {
    updateGreetingText(el.settingsGreetingInput.value);
  });

  el.showGreetingBtn.addEventListener('click', () => {
    closeDrawer();
    showGreeting = true;
    render();
  });

  el.toggleWeakOnly.addEventListener('change', () => {
    settings.weakWordsOnly = el.toggleWeakOnly.checked;
    saveJSON(STORAGE_KEYS.SETTINGS, settings);
  });

  el.toggleChunkGaps.addEventListener('change', () => {
    settings.showChunkGaps = el.toggleChunkGaps.checked;
    saveJSON(STORAGE_KEYS.SETTINGS, settings);
    if (settings.mode === 'slider') renderWordStage();
  });

  el.sessionLengthBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      settings.sessionLength = Number(btn.dataset.length);
      saveJSON(STORAGE_KEYS.SETTINGS, settings);
      syncSettingsUI();
    });
  });

  el.selectAllGroupsBtn.addEventListener('click', () => {
    settings.activeGroups = Object.keys(GROUP_LABELS);
    saveJSON(STORAGE_KEYS.SETTINGS, settings);
    syncSettingsUI();
  });

  el.selectCoreGroupsBtn.addEventListener('click', () => {
    settings.activeGroups = STARTER_GROUPS.slice();
    saveJSON(STORAGE_KEYS.SETTINGS, settings);
    syncSettingsUI();
  });

  el.applyRestartBtn.addEventListener('click', () => {
    closeDrawer();
    if (settings.mode === 'story') {
      settings.mode = 'slider';
      saveJSON(STORAGE_KEYS.SETTINGS, settings);
    }
    startNewSession();
  });

  el.clearWeakBtn.addEventListener('click', () => {
    weakStats = {};
    saveJSON(STORAGE_KEYS.WEAK_STATS, weakStats);
    settings.weakWordsOnly = false;
    saveJSON(STORAGE_KEYS.SETTINGS, settings);
    syncSettingsUI();
    showFeedback('Missed list cleared');
  });

  function updateCustomWordPreview() {
    const parsedList = parseWordListInput(el.customWordInput.value);
    if (parsedList.length === 0) {
      el.customWordPreview.textContent = '';
    } else if (parsedList.length === 1) {
      el.customWordPreview.textContent = `"${parsedList[0].word}" → [${parsedList[0].chunks.join(' · ')}]`;
    } else {
      el.customWordPreview.textContent = `${parsedList.length} words ready: ${parsedList.map((p) => p.chunks.join('-')).join(', ')}`;
    }
  }

  // Easy Word Manager (Bulk + Auto-Split)
  el.customWordInput.addEventListener('input', updateCustomWordPreview);

  el.autoSplitWordBtn.addEventListener('click', () => {
    const parsedList = parseWordListInput(el.customWordInput.value);
    if (parsedList.length === 0) return;
    el.customWordInput.value = parsedList.map((p) => p.chunks.join('-')).join(', ');
    updateCustomWordPreview();
  });

  el.customWordForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const parsedList = parseWordListInput(el.customWordInput.value);
    if (parsedList.length === 0) return;

    const group = el.customWordGroup.value || 'custom';
    for (const parsed of parsedList) {
      const existingIdx = customWords.findIndex((w) => w.word === parsed.word);
      const entry = { word: parsed.word, chunks: parsed.chunks, group };
      if (existingIdx !== -1) {
        customWords[existingIdx] = entry;
      } else {
        customWords.push(entry);
      }
    }

    if (!settings.activeGroups.includes(group)) {
      settings.activeGroups.push(group);
      saveJSON(STORAGE_KEYS.SETTINGS, settings);
    }

    saveJSON(STORAGE_KEYS.CUSTOM_WORDS, customWords);
    el.customWordInput.value = '';
    el.customWordPreview.textContent = '';
    syncSettingsUI();
    startNewSession();
  });

  // Easy Story Editor (Auto-Mark Phonics)
  el.autoMarkStoryBtn.addEventListener('click', () => {
    const text = el.customStoryBody.value;
    if (!text.trim()) return;
    el.customStoryBody.value = autoMarkStoryPhonics(text);
  });

  el.customStoryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = el.customStoryTitle.value.trim();
    const body = el.customStoryBody.value.trim();
    if (!title || !body) return;

    const pages = parseStoryText(body);
    if (pages.length === 0) return;

    const newStory = {
      id: `custom-story-${Date.now()}`,
      title,
      pages
    };
    customStories.push(newStory);
    saveJSON(STORAGE_KEYS.CUSTOM_STORIES, customStories);

    storyState.storyId = newStory.id;
    storyState.pageIndex = 0;
    storyState.activeTokenIndex = 0;
    storyState.pageCompleted = false;
    storyState.chunking = false;
    storyState.chunkRevealedCount = 0;

    el.customStoryTitle.value = '';
    el.customStoryBody.value = '';
    syncSettingsUI();
    if (settings.mode === 'story') {
      renderStorySelect();
      renderStoryStage();
    }
  });

  // JSON Backup & Expansion Pack Import/Export
  el.exportLibraryBtn.addEventListener('click', () => {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      customWords,
      customStories
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'reading-library-pack.json';
    a.click();
    URL.revokeObjectURL(url);
    el.importStatus.textContent = `Exported ${customWords.length} custom words and ${customStories.length} custom stories.`;
  });

  el.importLibraryInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || '{}'));
        let addedWords = 0;
        let addedStories = 0;

        const wordArr = Array.isArray(data) ? data : (Array.isArray(data.customWords) ? data.customWords : (Array.isArray(data.words) ? data.words : []));
        for (const w of wordArr) {
          if (typeof w === 'string') {
            const parsed = parseHyphenWord(w);
            if (parsed) {
              customWords.push({ word: parsed.word, chunks: parsed.chunks, group: 'custom' });
              addedWords += 1;
            }
          } else if (w && typeof w.word === 'string') {
            const chunks = Array.isArray(w.chunks) && w.chunks.length ? w.chunks : autoChunkFallback(w.word);
            const group = w.group || 'custom';
            const cleanWord = w.word.toLowerCase().trim();
            if (!customWords.some((existing) => existing.word === cleanWord)) {
              customWords.push({ word: cleanWord, chunks, group });
              if (!settings.activeGroups.includes(group)) {
                settings.activeGroups.push(group);
              }
              addedWords += 1;
            }
          }
        }

        const storyArr = Array.isArray(data.customStories) ? data.customStories : (Array.isArray(data.stories) ? data.stories : []);
        for (const s of storyArr) {
          if (s && typeof s.title === 'string' && Array.isArray(s.pages) && s.pages.length > 0) {
            customStories.push({
              id: s.id || `imported-story-${Date.now()}-${addedStories}`,
              title: s.title,
              pages: s.pages
            });
            addedStories += 1;
          }
        }

        saveJSON(STORAGE_KEYS.CUSTOM_WORDS, customWords);
        saveJSON(STORAGE_KEYS.CUSTOM_STORIES, customStories);
        saveJSON(STORAGE_KEYS.SETTINGS, settings);
        syncSettingsUI();
        if (settings.mode === 'story') renderStorySelect();
        el.importStatus.textContent = `Imported ${addedWords} words and ${addedStories} stories.`;
      } catch {
        el.importStatus.textContent = 'Could not read JSON file. Please check the file format.';
      }
      el.importLibraryInput.value = '';
    };
    reader.readAsText(file);
  });

  // Global Keyboard Shortcuts (Isolated from inputs, guide, & settings drawer)
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key === 'Escape') {
      if (isGuideOpen()) {
        closeGuide();
        return;
      }
      if (isDrawerOpen()) {
        closeDrawer();
        return;
      }
    }

    const target = e.target;
    const isInput =
      target instanceof HTMLElement &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable);

    if (isInput || isDrawerOpen() || isGuideOpen()) return;

    if (showGreeting) {
      if (e.code === 'Space' || e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault();
        dismissGreeting();
      }
      return;
    }

    const key = e.key.toLowerCase();

    if (e.code === 'Space' || e.key === 'ArrowRight') {
      e.preventDefault();
      if (settings.mode === 'story') {
        advanceStory();
      } else {
        advanceDrillOrSlider();
      }
      return;
    }

    if (e.key === '1' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (settings.mode === 'story') {
        advanceStory();
      } else {
        recordAttempt(true);
      }
      return;
    }

    if (e.key === '2' || e.key === 'ArrowDown') {
      e.preventDefault();
      if (settings.mode === 'story') {
        markStoryWordMissed();
      } else {
        recordAttempt(false);
      }
      return;
    }

    if (key === 'h') {
      e.preventDefault();
      toggleHighlightEnding();
      return;
    }

    if (key === 'r') {
      e.preventDefault();
      resetCurrentWordMask();
      return;
    }

    if (key === 'c' && settings.mode === 'story') {
      e.preventDefault();
      triggerStoryChunkFallback();
    }
  });

  // --- Boot ---
  updateWeakCountUI();
  startNewSession();
})();
