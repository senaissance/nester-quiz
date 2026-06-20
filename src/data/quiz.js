export const TRACKS = {
  UNDER25: 'under25',
  PLUS25: 'plus25',
};

// Seeded Fisher-Yates shuffle so each question has a stable but different order
function seededShuffle(arr, seed) {
  const a = [...arr];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    const j = Math.abs(s) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function shuffleQuestions(questions) {
  return questions.map((q, i) => ({
    ...q,
    options: seededShuffle(q.options, i * 31337 + 7),
  }));
}

export const CHARACTERS_UNDER25 = ['Designer', 'Builder', 'Technologist', 'Storyteller', 'Explorer'];
export const CHARACTERS_PLUS25 = ['Donor', 'Collaborator', 'Ambassador', 'Alum'];

export const CHARACTER_COLORS = {
  Designer: '#3799e1',
  Builder: '#ffc800',
  Technologist: '#8447d8',
  Storyteller: '#f64d8b',
  Explorer: '#45d391',
  Donor: '#ffc800',
  Collaborator: '#3799e1',
  Ambassador: '#f64d8b',
  Alum: '#8447d8',
};

export const CHARACTER_NUMBERS = {
  Designer: 'I',
  Builder: 'II',
  Technologist: 'III',
  Storyteller: 'IV',
  Explorer: 'V',
  Donor: 'I',
  Collaborator: 'II',
  Ambassador: 'III',
  Alum: 'IV',
};

export const QUESTIONS_UNDER25 = [
  {
    id: 'q1',
    text: "It's Saturday and you have an open day. What's the move?",
    options: [
      { text: 'Making something, like art, a craft, anything creative', emoji: '🎨', character: 'Designer' },
      { text: 'Tinkering with something until it finally works right', emoji: '🛠️', character: 'Builder' },
      { text: 'Figuring out how something works, just because', emoji: '🔍', character: 'Technologist' },
      { text: 'Writing, filming, or sharing something you made', emoji: '📣', character: 'Storyteller' },
      { text: 'Just vibing, low-key day with your people, no agenda', emoji: '🌿', character: 'Explorer' },
    ],
  },
  {
    id: 'q2',
    text: 'When people need something, what do they come to you for?',
    options: [
      { text: 'Making things look good', emoji: '🎨', character: 'Designer' },
      { text: 'Making things actually work', emoji: '🛠️', character: 'Builder' },
      { text: 'Figuring out why something\'s broken', emoji: '🔌', character: 'Technologist' },
      { text: 'Putting it into words, or telling the story right', emoji: '📝', character: 'Storyteller' },
      { text: 'Honestly, not sure anyone\'s come to me for anything specific, and that\'s okay', emoji: '🌱', character: 'Explorer' },
    ],
  },
  {
    id: 'q3',
    text: 'If you could level up one skill overnight, which of these would it be?',
    options: [
      { text: 'Making things that look exactly the way you imagine them', emoji: '🎨', character: 'Designer' },
      { text: 'Putting something together and watching it actually run', emoji: '⚙️', character: 'Builder' },
      { text: 'Understanding how the stuff around you actually works', emoji: '🔧', character: 'Technologist' },
      { text: 'Putting your voice or ideas out into the world', emoji: '📢', character: 'Storyteller' },
      { text: 'Not sure yet, still figuring out what clicks for me', emoji: '🤔', character: 'Explorer' },
    ],
  },
  {
    id: 'q4',
    text: 'Something breaks. What\'s your instinct?',
    options: [
      { text: 'Make it look better than before', emoji: '🎨', character: 'Designer' },
      { text: 'Start over and do it right this time', emoji: '⚙️', character: 'Builder' },
      { text: 'Diagnose exactly what went wrong first', emoji: '🧩', character: 'Technologist' },
      { text: 'Document the chaos for everyone to see', emoji: '🎬', character: 'Storyteller' },
      { text: 'Ask around, someone\'s probably dealt with this before', emoji: '💬', character: 'Explorer' },
    ],
  },
  {
    id: 'q5',
    text: 'A friend pitches you on a project. What part are you most hyped about?',
    options: [
      { text: 'How it\'s going to look and feel', emoji: '🎨', character: 'Designer' },
      { text: 'Turning the idea into something', emoji: '🛠️', character: 'Builder' },
      { text: 'Making sure it holds up and runs right', emoji: '⚡', character: 'Technologist' },
      { text: 'Getting people to know about it', emoji: '📣', character: 'Storyteller' },
      { text: 'Just being there for whatever it turns into', emoji: '🌿', character: 'Explorer' },
    ],
  },
  {
    id: 'q6',
    text: 'Pick the vibe that is most you!',
    options: [
      { text: 'Clean, intentional, color-coded', emoji: '🎯', character: 'Designer' },
      { text: 'Efficient, logical, it just works', emoji: '⚙️', character: 'Builder' },
      { text: 'Curious, hands-on, loves a good puzzle', emoji: '🧠', character: 'Technologist' },
      { text: 'Loud, expressive, main-character energy', emoji: '✨', character: 'Storyteller' },
      { text: 'Open, easygoing, taking it one step at a time', emoji: '🌿', character: 'Explorer' },
    ],
  },
];

export const QUESTIONS_PLUS25 = [
  {
    id: 'q1',
    text: 'When you think about giving back, what feels most natural to you?',
    options: [
      { text: 'Contributing resources, whether that\'s a gift or recurring support', emoji: '💰', character: 'Donor' },
      { text: 'Opening a door, a partnership, or an opportunity', emoji: '🤝', character: 'Collaborator' },
      { text: 'Telling people in your circle why this matters', emoji: '🌟', character: 'Ambassador' },
      { text: 'Reaching back to mentor or reconnect with people who came up alongside you', emoji: '🪴', character: 'Alum' },
    ],
  },
  {
    id: 'q2',
    text: 'What do you have the most of to offer right now?',
    options: [
      { text: 'Resources you\'re in a position to share', emoji: '💰', character: 'Donor' },
      { text: 'A network, business, or organization that could use professional talent', emoji: '🤝', character: 'Collaborator' },
      { text: 'Time and energy to spread the word', emoji: '🌟', character: 'Ambassador' },
      { text: 'History and experience with the NEST itself', emoji: '🪴', character: 'Alum' },
    ],
  },
  {
    id: 'q3',
    text: 'Pick how you\'d want to show up at an event.',
    options: [
      { text: 'Quietly funding it behind the scenes', emoji: '💰', character: 'Donor' },
      { text: 'Bringing a partner or sponsor along', emoji: '🤝', character: 'Collaborator' },
      { text: 'Inviting everyone you know', emoji: '🌟', character: 'Ambassador' },
      { text: 'Catching up with fellow alumni', emoji: '🪴', character: 'Alum' },
    ],
  },
  {
    id: 'q4',
    text: 'What kind of impact feels most meaningful to you?',
    options: [
      { text: 'Making sure programs stay free and well resourced', emoji: '💰', character: 'Donor' },
      { text: 'Opening career pathways through your organization', emoji: '🤝', character: 'Collaborator' },
      { text: 'Growing awareness so more people know the NEST exists', emoji: '🌟', character: 'Ambassador' },
      { text: 'Giving back to the specific community that shaped you', emoji: '🪴', character: 'Alum' },
    ],
  },
];

export const HYBRID_LINES = [
  'Turns out you\'re two things at once, and the NEST has room for both.',
  "You're not boxed into one lane here, you've got range.",
  'Some NESTers are built for more than one card.',
];

// Pre-shuffled versions used by the app
export const QUESTIONS_UNDER25_SHUFFLED = shuffleQuestions(QUESTIONS_UNDER25);
export const QUESTIONS_PLUS25_SHUFFLED = shuffleQuestions(QUESTIONS_PLUS25);
