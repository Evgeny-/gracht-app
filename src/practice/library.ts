import type { PracticeItem, PracticeLesson, PracticeTopic } from './types';

export const DOCUMENT_URL =
  'https://docs.google.com/document/d/1wWqXpMZOCuDrDPBumpbZlD_yh81TdCStvmaoHaJQcPQ/edit?tab=t.0';

export const topics: PracticeTopic[] = [
  { id: 'conversation', title: 'Conversation' },
  { id: 'work', title: 'Work' },
  { id: 'daily-life', title: 'Daily life' },
  { id: 'plans', title: 'Plans' },
  { id: 'word-choice', title: 'Word choice' },
  { id: 'past-tense', title: 'Past tense' },
  { id: 'word-order', title: 'Word order' },
  { id: 'travel', title: 'Travel and transport' },
  { id: 'shopping', title: 'Shopping and payments' },
  { id: 'pronouns-articles', title: 'Pronouns and articles' },
  { id: 'separable-verbs', title: 'Separable verbs' },
  { id: 'preferences', title: 'Opinions and preferences' },
  { id: 'prepositions', title: 'Places and prepositions' },
];

// Higher sortOrder means more recent material.
export const lessons: PracticeLesson[] = [
  { id: '2026-12-22', title: 'Signing up and adjusting plans', date: '2026-12-22', sortOrder: 2500, description: 'Sign up for a course and practise everyday phrases from the lesson.' },
  { id: '2026-12-21', title: 'Opinions, comparisons and prepositions', date: '2026-12-21', sortOrder: 2400, description: 'Agree, compare and use verbs with their prepositions.' },
  { id: 'notes-2026-12-15', title: 'Messages, groceries and news', date: null, sortOrder: 2300, description: 'Undated additions imported on 15 December 2026.' },
  { id: '2026-12-14', title: 'Plans, proposals and the past', date: '2026-12-14', sortOrder: 2200, description: 'Talk about an engagement, distinguish useful expressions and describe past actions.' },
  { id: '2026-12-08', title: 'Experiences and value', date: '2026-12-08', sortOrder: 2100, description: 'Describe an experience and talk about time and value.' },
  { id: '2026-12-07', title: 'Holidays and possessives', date: '2026-12-07', sortOrder: 2000, description: 'Talk about holidays and choose possessive words.' },
  { id: '2026-12-01', title: 'Remembering and daily routines', date: '2026-12-01', sortOrder: 1900, description: 'Remember useful replies and ask about everyday routines.' },
  { id: '2026-11-24', title: 'Getting used to er', date: '2026-11-24', sortOrder: 1800, description: 'Use er for places, amounts and everyday expressions.' },
  { id: '2026-11-23', title: 'Food and recommendations', date: '2026-11-23', sortOrder: 1700, description: 'Talk about food, recommend something and describe what you lost.' },
  { id: '2026-11-17', title: 'Requests and completed actions', date: '2026-11-17', sortOrder: 1600, description: 'Ask for help and talk about things you have done.' },
  {
    id: '2026-11-16',
    title: 'Schedules and notes',
    date: '2026-11-16',
    sortOrder: 1500,
    description: 'Useful nouns and short sentences for everyday situations.',
  },
  {
    id: '2026-11-10',
    title: 'Work and everyday explanations',
    date: '2026-11-10',
    sortOrder: 1400,
    description: 'Talk about work, ask for explanations and practise plural forms.',
  },
  {
    id: '2026-11-09',
    title: 'Remembering and explaining',
    date: '2026-11-09',
    sortOrder: 1300,
    description: 'Remember new words and describe everyday situations.',
  },
  {
    id: '2026-11-05',
    title: 'Places and responsibilities',
    date: '2026-11-05',
    sortOrder: 1200,
    description: 'Useful words for work and describing places.',
  },
  {
    id: 'notes-2026-11-03',
    title: 'At the station',
    date: null,
    sortOrder: 1100,
    description: 'Undated image heading imported on 3 November 2026.',
  },
  {
    id: '2026-10-27',
    title: 'Everyday words and replies',
    date: '2026-10-27',
    sortOrder: 1000,
    description: 'Ask for repetition, describe everyday actions and talk about your replies.',
  },
  {
    id: 'notes-2026-10-26',
    title: 'Asking about experiences',
    date: null,
    sortOrder: 900,
    description: 'Undated image notes imported on 26 October 2026.',
  },
  {
    id: '2026-10-20',
    title: 'School, home and recycling',
    date: '2026-10-20',
    sortOrder: 800,
    description: 'School vocabulary, useful things at home and sorting waste.',
  },
  {
    id: 'notes-2026-10-19',
    title: 'Visits, delays and getting help',
    date: null,
    sortOrder: 700,
    description: 'Undated teacher notes imported on 19 October 2026.',
  },
  {
    id: 'latest-additions',
    title: 'Earlier undated notes',
    date: null,
    sortOrder: 600,
    description: 'Undated vocabulary after the 5 October lesson.',
  },
  {
    id: '2026-10-05',
    title: 'Work, requests and getting together',
    date: '2026-10-05',
    sortOrder: 500,
    description: 'Interviews, useful expressions and choosing the right word.',
  },
  {
    id: '2026-09-30',
    title: 'Talking about tomorrow',
    date: '2026-09-30',
    sortOrder: 400,
    description: 'Making plans and saying what will happen.',
  },
  {
    id: '2026-09-28',
    title: 'Preferences and promises',
    date: '2026-09-28',
    sortOrder: 300,
    description: 'Saying what you prefer and what you promised.',
  },
  {
    id: '2026-09-25',
    title: 'Useful words for work',
    date: '2026-09-25',
    sortOrder: 200,
    description: 'Vocabulary that comes back in the later interview lesson.',
  },
  {
    id: '2026-09-21',
    title: 'Everyday life in the past',
    date: '2026-09-21',
    sortOrder: 100,
    description: 'Use gaan and opstaan inside sentences as the time changes.',
  },
  { id: '2026-09-22', title: 'Opinions and comparisons', date: '2026-09-22', sortOrder: 150, description: 'Give an opinion, compare things and explain your preference.' },
  { id: '2026-09-14', title: 'Questions and completed actions', date: '2026-09-14', sortOrder: 90, description: 'Ask everyday questions and talk about what you have done.' },
  { id: '2026-09-07', title: 'Work and how you feel', date: '2026-09-07', sortOrder: 80, description: 'Talk about colleagues, work and feelings.' },
  { id: '2026-09-01', title: 'Travel and holidays', date: '2026-09-01', sortOrder: 70, description: 'Describe a journey and ask about a holiday.' },
  { id: '2026-08-25', title: 'Possessions and places', date: '2026-08-25', sortOrder: 60, description: 'Choose ons or onze and describe where things are.' },
  { id: '2026-08-19', title: 'Everyday actions', date: '2026-08-19', sortOrder: 55, description: 'Solve a problem, invite someone and switch things on or off.' },
  { id: '2026-08-18', title: 'More verbs in the past', date: '2026-08-18', sortOrder: 50, description: 'Use spreken, nemen and komen in a complete sentence.' },
  { id: '2026-08-11', title: 'Swimming and separable verbs', date: '2026-08-11', sortOrder: 45, description: 'Talk about swimming, finishing work and a damaged delivery.' },
  { id: '2026-08-05', title: 'Learning and making things', date: '2026-08-05', sortOrder: 40, description: 'Say what you like doing and suggest trying something.' },
  { id: '2026-08-04', title: 'Signing up and finding work', date: '2026-08-04', sortOrder: 35, description: 'Useful language for registration, work and experience.' },
  { id: '2026-07-28', title: 'Daily routines and reasons', date: '2026-07-28', sortOrder: 30, description: 'Explain a reason and talk about getting around.' },
  { id: '2026-07-24', title: 'Questions, paying and taking away', date: '2026-07-24', sortOrder: 25, description: 'Ask for help, pay for something and connect ideas with omdat.' },
  { id: '2026-07-21', title: 'Shopping and time for yourself', date: '2026-07-21', sortOrder: 20, description: 'Talk about groceries, your neighbourhood and what you need.' },
  { id: '2026-07-20', title: 'Needs and invitations', date: '2026-07-20', sortOrder: 17, description: 'Say what you need and invite someone over.' },
  { id: '2026-07-17', title: 'De, het and pointing things out', date: '2026-07-17', sortOrder: 15, description: 'Keep articles with nouns and choose deze, die, dit or dat.' },
  { id: '2026-07-10', title: 'Work and everyday conversation', date: '2026-07-10', sortOrder: 12, description: 'Talk about working from home and ask what something means.' },
  { id: '2026-07-07', title: 'Jij or u', date: '2026-07-07', sortOrder: 11, description: 'Choose how to address someone in a conversation.' },
  { id: 'opening-notes', title: 'Getting started · undated', date: null, sortOrder: 10, description: 'Questions and pronouns from the opening notes before the first dated lesson.' },
];

const sourceLabels: Record<string, string> = {
  '2026-12-22': '22 December · teacher’s notes',
  '2026-12-21': '21 December · teacher’s notes',
  'notes-2026-12-15': 'Undated notes · imported 15 December 2026',
  '2026-12-14': '14 December · teacher’s notes',
  '2026-12-08': '8 December · teacher’s notes',
  '2026-12-07': '7 December · teacher’s notes',
  '2026-12-01': '1 December · teacher’s notes',
  '2026-11-24': '24 November · teacher’s notes',
  '2026-11-23': '23 November · teacher’s notes',
  '2026-11-17': '17 November · teacher’s notes',
  '2026-11-16': '16 November · teacher’s notes',
  '2026-11-10': '10 November · teacher’s notes',
  '2026-11-09': '9 November · teacher’s notes',
  '2026-11-05': '5 November · teacher’s notes',
  'notes-2026-11-03': 'Undated image notes · imported 3 November 2026',
  '2026-10-27': '27 October · teacher’s notes',
  'notes-2026-10-26': 'Undated image notes · imported 26 October 2026',
  '2026-10-20': '20 October · teacher’s notes',
  'notes-2026-10-19': 'Undated notes · imported 19 October 2026',
  'latest-additions': 'Earlier undated notes',
  '2026-10-05': '5 October · teacher’s notes',
  '2026-09-30': '30 September · teacher’s notes',
  '2026-09-28': '28 September · teacher’s notes',
  '2026-09-25': '25 September · teacher’s notes',
  '2026-09-21': '21 September · teacher’s notes',
  '2026-09-22': '22 September · teacher’s notes',
  '2026-09-14': '14 September · teacher’s notes',
  '2026-09-07': '7 September · teacher’s notes',
  '2026-09-01': '1 September · teacher’s notes',
  '2026-08-25': '25 August · teacher’s notes',
  '2026-08-19': '19 August · teacher’s notes',
  '2026-08-18': '18 August · teacher’s notes',
  '2026-08-11': '11 August · teacher’s notes',
  '2026-08-05': '5 August · teacher’s notes',
  '2026-08-04': '4 August · teacher’s notes',
  '2026-07-28': '28 July · teacher’s notes',
  '2026-07-24': '24 July · teacher’s notes',
  '2026-07-21': '21 July · teacher’s notes',
  '2026-07-20': '20 July · teacher’s notes',
  '2026-07-17': '17 July · teacher’s notes',
  '2026-07-10': '10 July · teacher’s notes',
  '2026-07-07': '7 July · teacher’s notes',
  'opening-notes': 'Undated opening notes',
};

const originalTopics: Record<string, string[]> = {
  'recall-uitleggen': ['conversation', 'separable-verbs'],
  'recall-onvergetelijk': ['daily-life'],
  'recall-uitnodiging': ['plans'],
  'recall-verrassing': ['plans'],
  'recall-vieren': ['plans'],
  'recall-zo-snel-mogelijk': ['plans', 'conversation'],
  'recall-merken': ['word-choice', 'daily-life'],
  'recall-tijd-doorbrengen': ['daily-life', 'separable-verbs'],
  'recall-sollicitatiegesprek': ['work'],
  'recall-koffie-zetten': ['daily-life', 'conversation'],
  'recall-wachten-op': ['conversation', 'prepositions'],
  'contrast-weten-information': ['word-choice', 'conversation'],
  'contrast-kennen-person': ['word-choice', 'conversation'],
  'contrast-krijgen-receive': ['word-choice', 'daily-life'],
  'contrast-halen-collect': ['word-choice', 'daily-life'],
  'contrast-bedoelen-intention': ['word-choice', 'conversation'],
  'contrast-betekenen-word': ['word-choice', 'conversation'],
  'contrast-take-train': ['word-choice', 'travel'],
  'contrast-take-pen-paper': ['word-choice', 'daily-life'],
  'contrast-take-break': ['word-choice', 'work'],
  'build-coffee-request': ['daily-life', 'conversation', 'word-order'],
  'build-time-busuu': ['daily-life', 'separable-verbs', 'word-order'],
  'build-three-celebrate': ['plans', 'word-order'],
  'build-online-interview': ['work', 'past-tense'],
  'build-invitation-accepted': ['plans', 'past-tense'],
  'build-tomorrow-weather': ['plans', 'word-order'],
  'build-call-tomorrow': ['plans', 'word-order'],
  'build-never-forget': ['plans', 'daily-life'],
  'recall-beloven': ['plans'],
  'contrast-graag-liever-liefst': ['preferences', 'word-choice'],
  'recall-negeren': ['work'],
};

type ItemInput = Omit<PracticeItem, 'revision' | 'kind' | 'cue' | 'source' | 'topicIds'> & {
  revision?: number;
  quote: string;
  adapted?: boolean;
  topicIds?: string[];
};

function item(
  kind: PracticeItem['kind'],
  cue: string,
  { quote, adapted = false, revision = 1, ...content }: ItemInput,
): PracticeItem {
  return {
    ...content,
    revision,
    kind,
    cue,
    topicIds: content.topicIds ?? originalTopics[content.id] ?? (content.id.startsWith('verb-opstaan-')
      ? ['past-tense', 'daily-life', 'separable-verbs']
      : content.id.startsWith('verb-gaan-') ? ['past-tense', 'travel'] : ['daily-life']),
    source: { label: sourceLabels[content.lessonId], quote, adapted },
  };
}

const recall = (content: ItemInput) => item('recall', 'Say it in Dutch', content);
const contrast = (content: ItemInput) => item('contrast', 'Say it and explain your choice', content);
const build = (content: ItemInput) => item('build', 'Put the sentence together', content);

const goReference = (plural: boolean) => [
  { label: 'Today', dutch: plural ? 'Wij gaan vandaag naar de les.' : 'Ik ga vandaag naar de les.' },
  {
    label: 'Yesterday',
    dutch: plural ? 'Wij gingen gisteren naar de les.' : 'Ik ging gisteren naar de les.',
  },
  {
    label: 'Completed',
    dutch: plural ? 'Wij zijn naar de les gegaan.' : 'Ik ben naar de les gegaan.',
  },
];

const getUpReference = (plural: boolean) => [
  {
    label: 'Today',
    dutch: plural ? 'Wij staan vandaag om zeven uur op.' : 'Ik sta vandaag om zeven uur op.',
  },
  {
    label: 'Yesterday',
    dutch: plural ? 'Wij stonden gisteren om zeven uur op.' : 'Ik stond gisteren om zeven uur op.',
  },
  {
    label: 'Completed',
    dutch: plural ? 'Wij zijn om zeven uur opgestaan.' : 'Ik ben om zeven uur opgestaan.',
  },
];

type VocabularyInput = Omit<ItemInput, 'answer' | 'prompt'> & { word: string; prompt?: string };
function vocabulary({ word, prompt, ...content }: VocabularyInput): PracticeItem {
  return recall({
    ...content,
    answer: word === content.dutch ? word : `${word} · ${content.dutch}`,
    prompt: prompt ?? (word === content.dutch
      ? `How do you say “${content.title.replace(/\?$/, '')}”?`
      : `Say “${content.title.toLowerCase()}” in Dutch. Then use it in a short sentence.`),
  });
}

type SentenceInput = Omit<ItemInput, 'answer' | 'prompt'> & { prompt?: string };
function sentence({ prompt, ...content }: SentenceInput): PracticeItem {
  return build({
    ...content,
    prompt: prompt ?? content.english,
    answer: content.dutch,
    acceptedAnswers: content.acceptedAnswers ?? [content.dutch],
  });
}

function verbPair(content: {
  verb: string; person: string; lessonId: string; quote: string; topicIds: string[];
  models: [string, string, string]; translations: [string, string]; explanations: [string, string];
}): PracticeItem[] {
  const reference = content.models.map((dutch, index) => ({ label: ['Today', 'Yesterday', 'Completed'][index], dutch }));
  return (['past', 'completed'] as const).map((form, index) => item('verb', index === 0 ? 'Change the time' : 'Make it a completed action', {
    id: `verb-${content.verb}-${form}-${content.person}`,
    lessonId: content.lessonId,
    topicIds: content.topicIds,
    title: content.translations[index],
    prompt: `${index === 0 ? content.models[0] : content.models[0].replace(' vandaag', '')} ${index === 0 ? 'Say this about yesterday.' : 'Say this as a completed action.'}`,
    answer: content.models[index + 1],
    explanation: content.explanations[index],
    dutch: content.models[index + 1],
    english: content.translations[index],
    quote: content.quote,
    adapted: true,
    reference,
  }));
}

const importedPracticeItems: PracticeItem[] = [
  sentence({
    id: 'build-aanmelden-cursus', lessonId: '2026-12-22',
    topicIds: ['separable-verbs', 'prepositions', 'word-order'],
    title: 'Sign up for a course',
    prompt: 'I want to sign up for the course. Use aanmelden.',
    dutch: 'Ik wil me aanmelden voor de cursus.',
    english: 'I want to sign up for the course.',
    explanation: 'Use zich aanmelden voor. With ik, use me, and keep aanmelden together after wil.',
    quote: 'Zich aanmelden = to register', adapted: true,
    tokens: ['Ik', 'wil', 'me', 'aanmelden', 'voor de cursus'],
    acceptedAnswers: ['Ik wil me aanmelden voor de cursus.', 'Ik wil me voor de cursus aanmelden.'],
  }),
  contrast({
    id: 'contrast-vergissen-me-zich', lessonId: '2026-12-22',
    topicIds: ['pronouns-articles', 'past-tense'],
    title: 'I got the date wrong',
    prompt: 'I got the date wrong. Choose the pronoun: “Ik heb ___ in de datum vergist.”',
    choice: { options: ['zich', 'me'], correct: 'me' },
    answer: 'Ik heb me in de datum vergist.',
    dutch: 'Ik heb me in de datum vergist.', english: 'I got the date wrong.',
    explanation: 'Use me with ik and zich with hij or zij. Vergist is the past participle.',
    quote: 'Zich vergissen = to be mistaken', adapted: true,
  }),
  ...verbPair({
    verb: 'aanpassen', person: 'ik', lessonId: '2026-12-22',
    topicIds: ['plans', 'past-tense', 'separable-verbs'],
    models: ['Ik pas vandaag mijn plannen aan.', 'Ik paste gisteren mijn plannen aan.', 'Ik heb mijn plannen aangepast.'],
    translations: ['I adjusted my plans yesterday.', 'I have adjusted my plans.'],
    explanations: [
      'Aanpassen separates in the simple past: ik paste mijn plannen aan.',
      'Use hebben with aangepast. To say you adapt to something, use zich aanpassen aan.',
    ],
    quote: 'Aanpassen = to adjust / to adapt',
  }),
  recall({
    id: 'recall-in-de-toekomst', lessonId: '2026-12-22', topicIds: ['plans', 'prepositions'],
    title: 'In the future', prompt: 'Say this in Dutch.',
    answer: 'in de toekomst', dutch: 'in de toekomst', english: 'in the future',
    explanation: 'The noun takes de: de toekomst. Use in de toekomst for an unspecified time in the future.',
    quote: 'De toekomst = the future', adapted: true,
  }),
  item('recall', 'Say it in English', {
    id: 'recall-jaarafrekening', lessonId: '2026-12-22', topicIds: ['shopping', 'daily-life'],
    title: 'De jaarafrekening', prompt: 'What does this mean on an energy statement?',
    answer: 'The annual energy statement', dutch: 'de jaarafrekening', english: 'The annual energy statement',
    explanation: 'The statement compares the yearly energy costs with the payments already made.',
    label: 'Say it in English', promptLanguage: 'nl', answerLanguage: 'en',
    quote: 'Jaarafrekening', adapted: true,
  }),
  item('recall', 'Say it in English', {
    id: 'recall-zorgwekkend', lessonId: '2026-12-22', topicIds: ['conversation', 'preferences'],
    title: 'Dat is zorgwekkend.', prompt: 'What does this mean in English?',
    answer: 'That is worrying.', dutch: 'Dat is zorgwekkend.', english: 'That is worrying.',
    explanation: 'Zorgwekkend describes something that gives you reason to worry.',
    label: 'Say it in English', promptLanguage: 'nl', answerLanguage: 'en',
    quote: 'Zorgwekkend = concerning', adapted: true,
  }),
  sentence({
    id: 'build-hardly-any-flames', lessonId: '2026-12-22', topicIds: ['conversation', 'word-order'],
    title: 'You can hardly see any flames.',
    dutch: 'Je ziet bijna geen vlammen.', english: 'You can hardly see any flames.',
    explanation: 'Bijna geen means hardly any or almost no. The singular of vlammen is de vlam.',
    quote: 'Je ziet bijna geen vlammen.',
    tokens: ['Je', 'ziet', 'bijna', 'geen', 'vlammen.'],
  }),
  item("recall", "Say it in Dutch", {
  "id": "recall-inderdaad",
  "lessonId": "2026-12-21",
  "topicIds": [
    "conversation"
  ],
  "title": "Indeed",
  "prompt": "Give a short Dutch reply confirming that something is true.",
  "answer": "Inderdaad.",
  "dutch": "Inderdaad.",
  "english": "Indeed",
  "explanation": "Inderdaad means indeed or that is right. It confirms what someone has just said.",
  "quote": "Inderdaad = indeed",
  "adapted": true
}),
  item("recall", "Say it in English", {
  "id": "recall-onverwachts",
  "lessonId": "2026-12-21",
  "topicIds": [
    "conversation",
    "past-tense"
  ],
  "title": "Hij kwam onverwachts.",
  "prompt": "What does this mean in English?",
  "answer": "He came unexpectedly.",
  "dutch": "Hij kwam onverwachts.",
  "english": "He came unexpectedly.",
  "explanation": "Onverwachts describes something happening unexpectedly, often suddenly. Onverwacht also works here.",
  "quote": "Onverwachts = unexpected",
  "adapted": true,
  "promptLanguage": "nl",
  "answerLanguage": "en",
  "label": "Say it in English"
}),
  item("recall", "Say it in Dutch", {
  "id": "recall-geschiedenis",
  "lessonId": "2026-12-21",
  "topicIds": [
    "daily-life",
    "pronouns-articles"
  ],
  "title": "History",
  "prompt": "Say the Dutch noun with its article.",
  "answer": "de geschiedenis",
  "dutch": "de geschiedenis",
  "english": "History",
  "explanation": "Geschiedenis takes de. It can mean history or a particular history or story.",
  "quote": "De geschiedenis = the history",
  "adapted": true
}),
  item("recall", "Say it in Dutch", {
  "id": "recall-geluk",
  "lessonId": "2026-12-21",
  "topicIds": [
    "conversation",
    "daily-life"
  ],
  "title": "I am lucky.",
  "prompt": "Say “I am lucky”.",
  "answer": "Ik heb geluk.",
  "dutch": "Ik heb geluk.",
  "english": "I am lucky.",
  "explanation": "Het geluk means luck or happiness. For being lucky, say geluk hebben.",
  "quote": "Het geluk = luck",
  "adapted": true
}),
  item("recall", "Say it in Dutch", {
  "id": "recall-gevaar",
  "lessonId": "2026-12-21",
  "topicIds": [
    "daily-life",
    "pronouns-articles"
  ],
  "title": "The danger",
  "prompt": "Say the Dutch noun with its article.",
  "answer": "het gevaar",
  "dutch": "het gevaar",
  "english": "The danger",
  "explanation": "Gevaar takes het. The plural is gevaren.",
  "quote": "Het gevaar = the danger",
  "adapted": true
}),
  item("recall", "Say it in Dutch", {
  "id": "recall-mening",
  "lessonId": "2026-12-21",
  "topicIds": [
    "conversation",
    "preferences"
  ],
  "title": "What is your opinion?",
  "prompt": "Say “What is your opinion?”",
  "answer": "Wat is jouw mening?",
  "dutch": "Wat is jouw mening?",
  "english": "What is your opinion?",
  "explanation": "De mening means an opinion. Wat is je mening? is also natural.",
  "quote": "De mening = the opinion",
  "adapted": true
}),
  item("contrast", "Say it and explain your choice", {
  "id": "contrast-helemaal",
  "lessonId": "2026-12-21",
  "topicIds": [
    "word-choice",
    "conversation"
  ],
  "title": "Completely or not at all?",
  "prompt": "Say “I understand it completely” and “I do not understand it at all”.",
  "answer": "Ik begrijp het helemaal. Ik begrijp het helemaal niet.",
  "dutch": "Ik begrijp het helemaal. Ik begrijp het helemaal niet.",
  "english": "Completely or not at all?",
  "explanation": "Helemaal means completely. Helemaal niet means not at all; the negation changes the meaning.",
  "quote": "Helemaal = at all, totally",
  "adapted": true
}),
  item("contrast", "Say it and explain your choice", {
  "id": "contrast-eens-oneens",
  "lessonId": "2026-12-21",
  "topicIds": [
    "conversation",
    "preferences",
    "prepositions"
  ],
  "title": "Agree or disagree?",
  "prompt": "Say “I agree with you” and “I do not agree with you”.",
  "answer": "Ik ben het met je eens. Ik ben het niet met je eens.",
  "dutch": "Ik ben het met je eens. Ik ben het niet met je eens.",
  "english": "Agree or disagree?",
  "explanation": "Keep het in het met iemand eens zijn. Put niet before met je to disagree.",
  "quote": "Ik ben het (niet) met je eens = I (don’t) agree with you",
  "adapted": true
}),
  item("build", "Put the sentence together", {
  "id": "build-prepare-exam",
  "lessonId": "2026-12-21",
  "topicIds": [
    "separable-verbs",
    "prepositions",
    "past-tense"
  ],
  "title": "She has prepared well for her exam.",
  "prompt": "She has prepared well for her exam.",
  "answer": "Zij heeft zich goed voorbereid op haar examen.",
  "dutch": "Zij heeft zich goed voorbereid op haar examen.",
  "english": "She has prepared well for her exam.",
  "explanation": "For preparing yourself for something, use zich voorbereiden op. The participle is voorbereid.",
  "quote": "Zij heeft zich goed voorbereid ___ haar examen.",
  "adapted": true,
  "tokens": [
    "Zij",
    "heeft",
    "zich",
    "goed",
    "voorbereid",
    "op haar examen."
  ],
  "acceptedAnswers": [
    "Zij heeft zich goed voorbereid op haar examen.",
    "Zij heeft zich op haar examen goed voorbereid.",
    "Zij heeft zich goed op haar examen voorbereid."
  ]
}),
  item("recall", "Say it in Dutch", {
  "id": "recall-rekening-houden",
  "lessonId": "2026-12-21",
  "topicIds": [
    "plans",
    "prepositions"
  ],
  "title": "We must take the weather into account.",
  "prompt": "Say “We must take the weather into account”.",
  "answer": "We moeten rekening houden met het weer.",
  "dutch": "We moeten rekening houden met het weer.",
  "english": "We must take the weather into account.",
  "explanation": "Learn rekening houden met as a phrase. With moeten, houden stays in the infinitive.",
  "quote": "Rekening houden met = to take into account",
  "adapted": true
}),
  item("recall", "Say it in Dutch", {
  "id": "recall-trots-op",
  "lessonId": "2026-12-21",
  "topicIds": [
    "prepositions",
    "conversation"
  ],
  "title": "My parents are proud of my results.",
  "prompt": "Say “My parents are proud of my results”.",
  "answer": "Mijn ouders zijn trots op mijn resultaten.",
  "dutch": "Mijn ouders zijn trots op mijn resultaten.",
  "english": "My parents are proud of my results.",
  "explanation": "Trots combines with op when you say who or what you are proud of.",
  "quote": "Mijn ouders zijn trots ___ mijn resultaten.",
  "adapted": true
}),
  item("verb", "Change the time", {
  "id": "verb-deelnemen-past-ik",
  "lessonId": "2026-12-21",
  "topicIds": [
    "past-tense",
    "separable-verbs",
    "work",
    "prepositions"
  ],
  "title": "I took part in the meeting yesterday.",
  "prompt": "Ik neem vandaag deel aan de vergadering. Say this about yesterday.",
  "answer": "Ik nam gisteren deel aan de vergadering.",
  "dutch": "Ik nam gisteren deel aan de vergadering.",
  "english": "I took part in the meeting yesterday.",
  "explanation": "Deelnemen separates in a main clause: neem deel becomes nam deel. Use aan for the event.",
  "quote": "Deelnemen = to participate",
  "adapted": true,
  "reference": [
    {
      "label": "Today",
      "dutch": "Ik neem vandaag deel aan de vergadering."
    },
    {
      "label": "Yesterday",
      "dutch": "Ik nam gisteren deel aan de vergadering."
    },
    {
      "label": "Completed",
      "dutch": "Ik heb aan de vergadering deelgenomen."
    }
  ]
}),
  item("verb", "Change the time", {
  "id": "verb-deelnemen-completed-ik",
  "lessonId": "2026-12-21",
  "topicIds": [
    "past-tense",
    "separable-verbs",
    "work",
    "prepositions"
  ],
  "title": "I have taken part in the meeting.",
  "prompt": "Ik neem deel aan de vergadering. Say this as a completed action.",
  "answer": "Ik heb aan de vergadering deelgenomen.",
  "dutch": "Ik heb aan de vergadering deelgenomen.",
  "english": "I have taken part in the meeting.",
  "explanation": "Use hebben with deelgenomen. Nemen becomes genomen; keep deel attached in the participle.",
  "quote": "Deelnemen = to participate",
  "adapted": true,
  "reference": [
    {
      "label": "Today",
      "dutch": "Ik neem vandaag deel aan de vergadering."
    },
    {
      "label": "Yesterday",
      "dutch": "Ik nam gisteren deel aan de vergadering."
    },
    {
      "label": "Completed",
      "dutch": "Ik heb aan de vergadering deelgenomen."
    }
  ]
}),
  item("contrast", "Say it and explain your choice", {
  "id": "contrast-afhankelijk",
  "lessonId": "2026-12-21",
  "topicIds": [
    "word-choice",
    "prepositions",
    "daily-life"
  ],
  "title": "Dependent or independent?",
  "prompt": "Say “The children depend on their parents” and “I am independent”.",
  "answer": "De kinderen zijn afhankelijk van hun ouders. Ik ben onafhankelijk.",
  "dutch": "De kinderen zijn afhankelijk van hun ouders. Ik ben onafhankelijk.",
  "english": "Dependent or independent?",
  "explanation": "Afhankelijk van means dependent on. Add on- for onafhankelijk, independent.",
  "quote": "(on)Afhankelijk = (in)dependent",
  "adapted": true
}),
  item("contrast", "Say it and explain your choice", {
  "id": "contrast-als-of",
  "lessonId": "2026-12-21",
  "topicIds": [
    "word-choice",
    "word-order",
    "conversation"
  ],
  "title": "If or whether?",
  "prompt": "Say “I asked whether it was easy” and “If it is easy, I will do it”.",
  "answer": "Ik vroeg of het makkelijk was. Als het makkelijk is, doe ik het.",
  "dutch": "Ik vroeg of het makkelijk was. Als het makkelijk is, doe ik het.",
  "english": "If or whether?",
  "explanation": "Use of for an indirect yes/no question and als for a condition. Als can also mean when in other contexts.",
  "quote": "Of het makkelijk was.",
  "adapted": true
}),
  item("build", "Put the sentence together", {
  "id": "build-paris-busier",
  "lessonId": "2026-12-21",
  "topicIds": [
    "preferences",
    "word-order"
  ],
  "title": "Paris is busier than Amsterdam.",
  "prompt": "Paris is busier than Amsterdam.",
  "answer": "Parijs is drukker dan Amsterdam.",
  "dutch": "Parijs is drukker dan Amsterdam.",
  "english": "Paris is busier than Amsterdam.",
  "explanation": "Druk becomes drukker; double the k to keep the short vowel. Use dan for than.",
  "quote": "Parijs is drukker dan Amsterdam.",
  "adapted": true,
  "tokens": [
    "Parijs",
    "is",
    "drukker",
    "dan Amsterdam."
  ],
  "acceptedAnswers": [
    "Parijs is drukker dan Amsterdam."
  ]
}),
  item("contrast", "Say it and explain your choice", {
  "id": "contrast-superlative-articles",
  "lessonId": "2026-12-21",
  "topicIds": [
    "preferences",
    "pronouns-articles",
    "word-choice"
  ],
  "title": "The most beautiful city; the most interesting subject",
  "prompt": "Say “Amsterdam is the most beautiful city in the Netherlands” and “Mathematics is the most interesting subject”.",
  "answer": "Amsterdam is de mooiste stad van Nederland. Wiskunde is het interessantste vak.",
  "dutch": "Amsterdam is de mooiste stad van Nederland. Wiskunde is het interessantste vak.",
  "english": "The most beautiful city; the most interesting subject",
  "explanation": "Use de mooiste with de stad and het interessantste with het vak. The forms are mooi → mooist → mooiste and interessant → interessantst → interessantste.",
  "quote": "Wiskunde is het interessantste vak.",
  "adapted": true
}),
  item("contrast", "Say it and explain your choice", {
  "id": "contrast-vaak-vak",
  "lessonId": "2026-12-21",
  "topicIds": [
    "word-choice",
    "daily-life"
  ],
  "title": "Often or a subject?",
  "prompt": "Say “I often study Dutch” and “Mathematics is an interesting subject”.",
  "answer": "Ik leer vaak Nederlands. Wiskunde is een interessant vak.",
  "dutch": "Ik leer vaak Nederlands. Wiskunde is een interessant vak.",
  "english": "Often or a subject?",
  "explanation": "Vaak means often, with a long aa. Het vak means a subject, with a short a. An indefinite singular het-word keeps interessant without -e.",
  "quote": "Vak = subject",
  "adapted": true
}),
  item("build", "Put the sentence together", {
  "id": "build-hoe-beter",
  "lessonId": "2026-12-21",
  "topicIds": [
    "word-order",
    "conversation"
  ],
  "title": "The better you speak Dutch, the harder it gets.",
  "prompt": "The better you speak Dutch, the harder it gets.",
  "answer": "Hoe beter je Nederlands spreekt, hoe moeilijker het wordt.",
  "dutch": "Hoe beter je Nederlands spreekt, hoe moeilijker het wordt.",
  "english": "The better you speak Dutch, the harder it gets.",
  "explanation": "Hoe + comparative … hoe + comparative links two changes. In both clauses the finite verb comes at the end.",
  "quote": "Hoe beter je Nederlands spreekt, hoe moeilijker het wordt.",
  "adapted": true,
  "tokens": [
    "Hoe beter",
    "je Nederlands",
    "spreekt,",
    "hoe moeilijker",
    "het",
    "wordt."
  ],
  "acceptedAnswers": [
    "Hoe beter je Nederlands spreekt, hoe moeilijker het wordt."
  ]
}),
  item("recall", "Say it in Dutch", {
  "id": "recall-waarschuwen",
  "lessonId": "2026-12-21",
  "topicIds": [
    "prepositions",
    "past-tense"
  ],
  "title": "The teacher has warned us about the dangers of social media.",
  "prompt": "Say “The teacher has warned us about the dangers of social media”.",
  "answer": "De docent heeft ons gewaarschuwd voor de gevaren van sociale media.",
  "dutch": "De docent heeft ons gewaarschuwd voor de gevaren van sociale media.",
  "english": "The teacher has warned us about the dangers of social media.",
  "explanation": "Use iemand waarschuwen voor iets. Waarschuwen is regular: waarschuwde, heeft gewaarschuwd.",
  "quote": "De docent heeft ons gewaarschuwd ___ de gevaren van sociale media.",
  "adapted": true
}),
  item("recall", "Say it in Dutch", {
  "id": "recall-geinteresseerd",
  "lessonId": "2026-12-21",
  "topicIds": [
    "prepositions",
    "preferences"
  ],
  "title": "My brother is interested in history and politics.",
  "prompt": "Say “My brother is interested in history and politics”.",
  "answer": "Mijn broer is geïnteresseerd in geschiedenis en politiek.",
  "dutch": "Mijn broer is geïnteresseerd in geschiedenis en politiek.",
  "english": "My brother is interested in history and politics.",
  "explanation": "Use geïnteresseerd in for interested in. Keep the trema in geïnteresseerd.",
  "quote": "Mijn broer is geïnteresseerd ___ geschiedenis en politiek.",
  "adapted": true
}),
  item("recall", "Say it in Dutch", {
  "id": "recall-moeite-met",
  "lessonId": "2026-12-21",
  "topicIds": [
    "prepositions",
    "daily-life"
  ],
  "title": "He has a lot of difficulty learning Dutch.",
  "prompt": "Say “He has a lot of difficulty learning Dutch”.",
  "answer": "Hij heeft veel moeite met het leren van Nederlands.",
  "dutch": "Hij heeft veel moeite met het leren van Nederlands.",
  "english": "He has a lot of difficulty learning Dutch.",
  "explanation": "Moeite hebben met means to have difficulty with. Het leren names the activity of learning.",
  "quote": "Hij heeft veel moeite ___ het leren van Nederlands.",
  "adapted": true
}),
  item("recall", "Say it in English", {
  "id": "recall-vergist-adres",
  "lessonId": "2026-12-21",
  "topicIds": [
    "prepositions",
    "past-tense"
  ],
  "title": "Hij heeft zich vergist in het adres.",
  "prompt": "What does this mean in English?",
  "answer": "He got the address wrong.",
  "dutch": "Hij heeft zich vergist in het adres.",
  "english": "He got the address wrong.",
  "explanation": "Zich vergissen in means to be mistaken about something. The completed form uses hebben and retains zich.",
  "quote": "Hij heeft zich vergist ___ het adres.",
  "adapted": true,
  "promptLanguage": "nl",
  "answerLanguage": "en",
  "label": "Say it in English"
}),
  item("recall", "Say it in Dutch", {
  "id": "recall-concentreren-op",
  "lessonId": "2026-12-21",
  "topicIds": [
    "prepositions",
    "work"
  ],
  "title": "I cannot concentrate on my work.",
  "prompt": "Say “I cannot concentrate on my work”.",
  "answer": "Ik kan me niet concentreren op mijn werk.",
  "dutch": "Ik kan me niet concentreren op mijn werk.",
  "english": "I cannot concentrate on my work.",
  "explanation": "Use zich concentreren op. With ik, the reflexive pronoun is me or mij.",
  "quote": "Ik kan me niet concentreren ___ mijn werk.",
  "adapted": true
}),
  item("recall", "Say it in Dutch", {
  "id": "recall-werken-aan",
  "lessonId": "2026-12-21",
  "topicIds": [
    "prepositions",
    "past-tense"
  ],
  "title": "I worked on my homework for three hours yesterday.",
  "prompt": "Say “I worked on my homework for three hours yesterday”.",
  "answer": "Ik heb gisteren drie uur aan mijn huiswerk gewerkt.",
  "dutch": "Ik heb gisteren drie uur aan mijn huiswerk gewerkt.",
  "english": "I worked on my homework for three hours yesterday.",
  "explanation": "Use werken aan when naming what you are working on. Dutch can express this duration as drie uur without a separate word for for.",
  "quote": "Ik heb gisteren drie uur ___ mijn huiswerk gewerkt.",
  "adapted": true
}),
  item("recall", "Say it in Dutch", {
  "id": "recall-spreken-over",
  "lessonId": "2026-12-21",
  "topicIds": [
    "prepositions",
    "past-tense",
    "plans"
  ],
  "title": "We talked about our future plans yesterday.",
  "prompt": "Say “We talked about our future plans yesterday”.",
  "answer": "We hebben gisteren over onze toekomstplannen gesproken.",
  "dutch": "We hebben gisteren over onze toekomstplannen gesproken.",
  "english": "We talked about our future plans yesterday.",
  "explanation": "Use spreken over for speaking about a topic. The participle of spreken is gesproken.",
  "quote": "We hebben gisteren gesproken ___ onze toekomstplannen.",
  "adapted": true
}),
  item("recall", "Say it in Dutch", {
  "id": "recall-bang-voor",
  "lessonId": "2026-12-21",
  "topicIds": [
    "prepositions",
    "daily-life"
  ],
  "title": "I am afraid of dogs.",
  "prompt": "Say “I am afraid of dogs”.",
  "answer": "Ik ben bang voor honden.",
  "dutch": "Ik ben bang voor honden.",
  "english": "I am afraid of dogs.",
  "explanation": "Use bang voor for afraid of. Bang describes a feeling, so combine it with zijn.",
  "quote": "Ik ben bang ___ honden.",
  "adapted": true
}),
  contrast({
    id: 'contrast-boodschap-boodschappen', lessonId: 'notes-2026-12-15', topicIds: ['word-choice', 'shopping', 'conversation'],
    title: 'A message or groceries?',
    prompt: 'Say “I have a message for you” and “I am doing the grocery shopping”.',
    answer: 'Ik heb een boodschap voor je. Ik doe boodschappen.',
    dutch: 'Ik heb een boodschap voor je. Ik doe boodschappen.', english: 'I have a message for you. I am doing the grocery shopping.',
    explanation: 'Boodschap can mean a message. Boodschappen doen means to do the grocery shopping. Context matters: boodschappen can also mean several messages.',
    quote: 'De boodschap = the message', adapted: true,
  }),
  contrast({
    id: 'contrast-nieuw-nieuws', lessonId: 'notes-2026-12-15', topicIds: ['word-choice', 'daily-life'],
    title: 'New or news?', prompt: 'Say “My bike is new” and “I am watching the news”.',
    answer: 'Mijn fiets is nieuw. Ik kijk naar het nieuws.',
    dutch: 'Mijn fiets is nieuw. Ik kijk naar het nieuws.', english: 'My bike is new. I am watching the news.',
    explanation: 'Nieuw is the adjective new. Het nieuws is the noun news, with a final s.',
    quote: 'Het nieuws = the news', adapted: true,
  }),
  sentence({
    id: 'build-nieuws-important', lessonId: 'notes-2026-12-15', topicIds: ['word-order', 'pronouns-articles'],
    title: 'The news is important.', dutch: 'Het nieuws is belangrijk.', english: 'The news is important.',
    explanation: 'Nieuws is singular and uncountable, so use is rather than zijn. The final s does not make it plural.',
    quote: 'Het nieuws is belangrijk.', adapted: true,
    tokens: ['Het nieuws', 'is', 'belangrijk.'],
  }),
  item('recall', 'Say it in English', {
    id: 'recall-nieuwsberichten', lessonId: 'notes-2026-12-15', topicIds: ['conversation', 'pronouns-articles'],
    title: 'Twee nieuwsberichten', prompt: 'Translate this into English. What is the singular Dutch noun?',
    answer: 'Two news reports',
    dutch: 'twee nieuwsberichten', english: 'Two news reports',
    promptLanguage: 'nl', answerLanguage: 'en', label: 'Say it in English',
    explanation: 'The singular is het nieuwsbericht (a news report). The plural is de nieuwsberichten. Keep the s in nieuws- when forming the compound. Het nieuws itself stays singular.',
    quote: 'Nieuwsberichten', adapted: true,
  }),
  item("recall", "Say it in Dutch", {
    "id": "recall-dierentuin",
    "lessonId": "2026-12-14",
    "topicIds": [
        "daily-life",
        "pronouns-articles"
    ],
    "title": "The zoo",
    "prompt": "Say this in Dutch, including the article.",
    "answer": "de dierentuin",
    "dutch": "de dierentuin",
    "english": "The zoo",
    "explanation": "Dierentuin takes de. Literally, it combines dieren (animals) and tuin (garden).",
    "quote": "De dierentuin = the zoo",
    "adapted": true,
    "promptLanguage": "en",
    "answerLanguage": "nl"
}),
  item("recall", "Say it in English", {
    "id": "recall-verlovingsfeest",
    "lessonId": "2026-12-14",
    "topicIds": [
        "plans",
        "pronouns-articles"
    ],
    "title": "Het verlovingsfeest",
    "prompt": "What kind of party is this?",
    "answer": "The engagement party",
    "dutch": "het verlovingsfeest",
    "english": "The engagement party",
    "explanation": "Verloving means engagement. Het feest gives the compound its article: het verlovingsfeest.",
    "quote": "Het verlovingsfeest = the engagements party",
    "adapted": true,
    "promptLanguage": "nl",
    "answerLanguage": "en",
    "label": "Say it in English"
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-verloofd",
    "lessonId": "2026-12-14",
    "topicIds": [
        "conversation",
        "plans"
    ],
    "title": "We are engaged.",
    "prompt": "Say this in Dutch.",
    "answer": "We zijn verloofd.",
    "dutch": "We zijn verloofd.",
    "english": "We are engaged.",
    "explanation": "Verloofd describes being engaged to marry. Use zijn: we zijn verloofd.",
    "quote": "Verloofd = engaged",
    "adapted": true,
    "promptLanguage": "en",
    "answerLanguage": "nl"
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-buitenland",
    "lessonId": "2026-12-14",
    "topicIds": [
        "travel",
        "prepositions"
    ],
    "title": "Abroad",
    "prompt": "Say “We live abroad”.",
    "answer": "We wonen in het buitenland.",
    "dutch": "We wonen in het buitenland.",
    "english": "Abroad",
    "explanation": "Use in het buitenland for abroad. Buitenland takes het.",
    "quote": "Buitenland = abroad",
    "adapted": true,
    "promptLanguage": "en",
    "answerLanguage": "nl"
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-overheid",
    "lessonId": "2026-12-14",
    "topicIds": [
        "daily-life",
        "pronouns-articles"
    ],
    "title": "The government",
    "prompt": "Say this in Dutch, including the article.",
    "answer": "de overheid",
    "dutch": "de overheid",
    "english": "The government",
    "explanation": "De overheid refers to government or public authorities. De regering refers more specifically to the governing cabinet.",
    "quote": "De overheid = the government",
    "adapted": true,
    "promptLanguage": "en",
    "answerLanguage": "nl"
}),
  item("recall", "Say it in English", {
    "id": "recall-woning-krijgen",
    "lessonId": "2026-12-14",
    "topicIds": [
        "daily-life"
    ],
    "title": "Hij kan geen woning krijgen.",
    "prompt": "What does this mean in English?",
    "answer": "He cannot get a home.",
    "dutch": "Hij kan geen woning krijgen.",
    "english": "He cannot get a home.",
    "explanation": "De woning is a home or dwelling. Geen negates the noun: geen woning.",
    "quote": "Hij kan geen woning krijgen.",
    "adapted": true,
    "promptLanguage": "nl",
    "answerLanguage": "en",
    "label": "Say it in English"
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-na-after",
    "lessonId": "2026-12-14",
    "topicIds": [
        "prepositions",
        "daily-life"
    ],
    "title": "After the lesson",
    "prompt": "How do you say this short phrase?",
    "answer": "na de les",
    "dutch": "na de les",
    "english": "After the lesson",
    "explanation": "Na means after. Naar usually indicates direction, as in naar de les (to the lesson).",
    "quote": "Na = after",
    "adapted": true,
    "promptLanguage": "en",
    "answerLanguage": "nl"
}),
  item("contrast", "Say it and explain your choice", {
    "id": "contrast-weg-voorbij",
    "lessonId": "2026-12-14",
    "topicIds": [
        "word-choice",
        "daily-life"
    ],
    "title": "Gone or over?",
    "prompt": "My keys are gone. The party is over. Say both sentences.",
    "answer": "Mijn sleutels zijn weg. Het feest is voorbij.",
    "dutch": "Mijn sleutels zijn weg. Het feest is voorbij.",
    "english": "Gone or over?",
    "explanation": "Weg says something is absent. Voorbij says an event or period has ended.",
    "quote": "Het is weg = it’s gone\u000bHet is voorbij = it’s over",
    "adapted": true,
    "promptLanguage": "en",
    "answerLanguage": "nl"
}),
  item("contrast", "Say it and explain your choice", {
    "id": "contrast-anderhalf",
    "lessonId": "2026-12-14",
    "topicIds": [
        "word-choice",
        "daily-life"
    ],
    "title": "An hour and a half; a day and a half",
    "prompt": "Say “an hour and a half” and “a day and a half” in Dutch.",
    "answer": "anderhalf uur · anderhalve dag",
    "dutch": "anderhalf uur · anderhalve dag",
    "english": "An hour and a half; a day and a half",
    "explanation": "Use anderhalf with the het-word uur and anderhalve with the de-word dag. The noun stays singular.",
    "quote": "Anderhalf = 1.5",
    "adapted": true,
    "promptLanguage": "en",
    "answerLanguage": "nl"
}),
  item("contrast", "Say it and explain your choice", {
    "id": "contrast-voorstellen-marriage",
    "lessonId": "2026-12-14",
    "topicIds": [
        "word-choice",
        "separable-verbs",
        "plans"
    ],
    "title": "A suggestion or a marriage proposal?",
    "prompt": "Say “I suggest going for a bike ride” and “I proposed to her”.",
    "answer": "Ik stel voor om te gaan fietsen. Ik heb haar ten huwelijk gevraagd.",
    "dutch": "Ik stel voor om te gaan fietsen. Ik heb haar ten huwelijk gevraagd.",
    "english": "A suggestion or a marriage proposal?",
    "explanation": "Voorstellen is separable: ik stel voor. For asking someone to marry you, use iemand ten huwelijk vragen.",
    "quote": "Voorstellen = to propose",
    "adapted": true,
    "promptLanguage": "en",
    "answerLanguage": "nl"
}),
  item("build", "Put the sentence together", {
    "id": "build-were-cycling",
    "lessonId": "2026-12-14",
    "topicIds": [
        "past-tense",
        "word-order"
    ],
    "title": "We were cycling.",
    "prompt": "We were cycling.",
    "answer": "We waren aan het fietsen.",
    "dutch": "We waren aan het fietsen.",
    "english": "We were cycling.",
    "explanation": "Waren aan het + infinitive describes an action that was in progress in the past.",
    "quote": "We waren aan het fietsen = we were cycling",
    "adapted": true,
    "promptLanguage": "en",
    "answerLanguage": "nl",
    "tokens": [
        "We",
        "waren",
        "aan het",
        "fietsen."
    ],
    "acceptedAnswers": [
        "We waren aan het fietsen."
    ]
}),
  item("build", "Put the sentence together", {
    "id": "build-not-enthusiastic",
    "lessonId": "2026-12-14",
    "topicIds": [
        "conversation",
        "word-order"
    ],
    "title": "It does not sound very enthusiastic.",
    "prompt": "It does not sound very enthusiastic.",
    "answer": "Het klinkt niet heel enthousiast.",
    "dutch": "Het klinkt niet heel enthousiast.",
    "english": "It does not sound very enthusiastic.",
    "explanation": "Klinken means to sound. Niet heel enthousiast means not very enthusiastic.",
    "quote": "Het klinkt niet heel enthousiast = It doesn’t sound very enthusiastic.",
    "adapted": true,
    "promptLanguage": "en",
    "answerLanguage": "nl",
    "tokens": [
        "Het",
        "klinkt",
        "niet",
        "heel",
        "enthousiast."
    ],
    "acceptedAnswers": [
        "Het klinkt niet heel enthousiast."
    ]
}),
  item("build", "Put the sentence together", {
    "id": "build-than-expected",
    "lessonId": "2026-12-14",
    "topicIds": [
        "past-tense",
        "word-order"
    ],
    "title": "It was more expensive than I had thought.",
    "prompt": "It was more expensive than I had thought.",
    "answer": "Het was duurder dan ik had gedacht.",
    "dutch": "Het was duurder dan ik had gedacht.",
    "english": "It was more expensive than I had thought.",
    "explanation": "Use dan after a comparative such as duurder. In dan ik had gedacht, had gedacht expresses an earlier thought.",
    "quote": "Dan gedacht … = than thought",
    "adapted": true,
    "promptLanguage": "en",
    "answerLanguage": "nl",
    "tokens": [
        "Het",
        "was",
        "duurder",
        "dan",
        "ik",
        "had gedacht."
    ],
    "acceptedAnswers": [
        "Het was duurder dan ik had gedacht."
    ]
}),
  item("recall", "Say it in English", {
    "id": "recall-had-proposed",
    "lessonId": "2026-12-14",
    "topicIds": [
        "past-tense",
        "conversation"
    ],
    "title": "Ik had haar ten huwelijk gevraagd.",
    "prompt": "Translate this into English. What does had tell you about the time?",
    "answer": "I had proposed to her.",
    "dutch": "Ik had haar ten huwelijk gevraagd.",
    "english": "I had proposed to her.",
    "explanation": "Had gevraagd is past perfect: the proposal happened before another moment in the past. The simple past meaning “I proposed” would be ik vroeg haar ten huwelijk; ik heb haar ten huwelijk gevraagd is also common in conversation.",
    "quote": "Ik had haar ten huwelijk gevraagd = I proposed to her",
    "adapted": true,
    "promptLanguage": "nl",
    "answerLanguage": "en",
    "label": "Say it in English"
}),
  item("verb", "Change the time", {
    "id": "verb-bezoeken-past-ik",
    "lessonId": "2026-12-14",
    "topicIds": [
        "past-tense",
        "daily-life"
    ],
    "title": "I visited the zoo yesterday.",
    "prompt": "Ik bezoek vandaag de dierentuin. Say this about yesterday.",
    "answer": "Ik bezocht gisteren de dierentuin.",
    "dutch": "Ik bezocht gisteren de dierentuin.",
    "english": "I visited the zoo yesterday.",
    "explanation": "Bezoeken changes to bezocht in the singular past. In the plural: wij bezochten.",
    "quote": "Bezoeken = to visit",
    "adapted": true,
    "promptLanguage": "en",
    "answerLanguage": "nl",
    "reference": [
        {
            "label": "Today",
            "dutch": "Ik bezoek vandaag de dierentuin."
        },
        {
            "label": "Yesterday",
            "dutch": "Ik bezocht gisteren de dierentuin."
        },
        {
            "label": "Completed",
            "dutch": "Ik heb de dierentuin bezocht."
        }
    ]
}),
  item("verb", "Change the time", {
    "id": "verb-bezoeken-completed-ik",
    "lessonId": "2026-12-14",
    "topicIds": [
        "past-tense",
        "daily-life"
    ],
    "title": "I have visited the zoo.",
    "prompt": "Ik bezoek de dierentuin. Say this as a completed action.",
    "answer": "Ik heb de dierentuin bezocht.",
    "dutch": "Ik heb de dierentuin bezocht.",
    "english": "I have visited the zoo.",
    "explanation": "Use hebben with bezocht. Verbs beginning with the unstressed prefix be- do not add ge- to the participle.",
    "quote": "Bezoeken = to visit",
    "adapted": true,
    "promptLanguage": "en",
    "answerLanguage": "nl",
    "reference": [
        {
            "label": "Today",
            "dutch": "Ik bezoek vandaag de dierentuin."
        },
        {
            "label": "Yesterday",
            "dutch": "Ik bezocht gisteren de dierentuin."
        },
        {
            "label": "Completed",
            "dutch": "Ik heb de dierentuin bezocht."
        }
    ]
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-feestdagen",
    "lessonId": "2026-12-07",
    "topicIds": [
        "conversation"
    ],
    "title": "The holidays",
    "prompt": "Say this in Dutch.",
    "answer": "de feestdagen",
    "dutch": "de feestdagen",
    "english": "The holidays",
    "explanation": "Feestdagen are holidays or festive days, such as Christmas and New Year.",
    "quote": "De feestdagen = the holidays",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-oud-nieuw",
    "lessonId": "2026-12-07",
    "topicIds": [
        "conversation"
    ],
    "title": "New Year celebrations",
    "prompt": "Say this in Dutch.",
    "answer": "Oud en Nieuw",
    "dutch": "Oud en Nieuw",
    "english": "New Year celebrations",
    "explanation": "Oud en Nieuw refers to the celebration around the turn of the year.",
    "quote": "Oud & Nieuw = New Year's Eve / Day",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-notities",
    "lessonId": "2026-12-07",
    "topicIds": [
        "conversation"
    ],
    "title": "The notes",
    "prompt": "Say this in Dutch.",
    "answer": "de notities / de aantekeningen",
    "dutch": "de notities / de aantekeningen",
    "english": "The notes",
    "explanation": "One note is de notitie or de aantekening. Both plurals take de.",
    "quote": "De notitie(s) / de aantekening(en) = the note(s)",
    "adapted": true
}),
  item("contrast", "Know the difference", {
    "id": "contrast-uw-jouw",
    "lessonId": "2026-12-07",
    "topicIds": [
        "pronouns-articles"
    ],
    "title": "Formal or informal your",
    "prompt": "Address one person: say “your notes” formally and informally.",
    "answer": "uw aantekeningen / jouw aantekeningen",
    "dutch": "uw aantekeningen / jouw aantekeningen",
    "english": "Formal or informal your",
    "explanation": "Uw addresses someone formally; jouw or je is informal singular.",
    "quote": "U - uw",
    "adapted": true
}),
  item("contrast", "Know the difference", {
    "id": "contrast-haar-zijn",
    "lessonId": "2026-12-07",
    "topicIds": [
        "pronouns-articles"
    ],
    "title": "Her or his",
    "prompt": "Say “her book” and “his book”.",
    "answer": "haar boek / zijn boek",
    "dutch": "haar boek / zijn boek",
    "english": "Her or his",
    "explanation": "Haar refers to a female owner, zijn to a male owner. The article of boek does not change these possessives.",
    "quote": "Zij / ze - Haar",
    "adapted": true
}),
  item("contrast", "Know the difference", {
    "id": "contrast-jullie-hun",
    "lessonId": "2026-12-07",
    "topicIds": [
        "pronouns-articles"
    ],
    "title": "Your group or their group",
    "prompt": "Say “your notes” when speaking to a group, then “their notes”.",
    "answer": "jullie aantekeningen / hun aantekeningen",
    "dutch": "jullie aantekeningen / hun aantekeningen",
    "english": "Your group or their group",
    "explanation": "Jullie is your for multiple people you address. Hun means their.",
    "quote": "Jullie - jullie",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-sfeer",
    "lessonId": "2026-12-08",
    "topicIds": [
        "conversation",
        "preferences"
    ],
    "title": "The atmosphere",
    "prompt": "Say that the atmosphere was pleasant.",
    "answer": "De sfeer was prettig.",
    "dutch": "De sfeer was prettig.",
    "english": "The atmosphere",
    "explanation": "De sfeer is the atmosphere or ambiance of a place.",
    "quote": "De sfeer = the ambiance",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-ervaring",
    "lessonId": "2026-12-08",
    "topicIds": [
        "conversation",
        "preferences"
    ],
    "title": "The experience",
    "prompt": "Say “It was a good experience”.",
    "answer": "Het was een goede ervaring.",
    "dutch": "Het was een goede ervaring.",
    "english": "The experience",
    "explanation": "Ervaring can mean an individual experience or accumulated experience.",
    "quote": "De ervaring = the experience",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-uiteindelijk",
    "lessonId": "2026-12-08",
    "topicIds": [
        "conversation",
        "preferences"
    ],
    "title": "Eventually",
    "prompt": "Say “Eventually we went home”.",
    "answer": "Uiteindelijk gingen we naar huis.",
    "dutch": "Uiteindelijk gingen we naar huis.",
    "english": "Eventually",
    "explanation": "Uiteindelijk means eventually or in the end. With it first, gingen comes before we.",
    "quote": "Uiteindelijk = eventually",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-waard",
    "lessonId": "2026-12-08",
    "topicIds": [
        "conversation",
        "preferences"
    ],
    "title": "It is worth it.",
    "prompt": "Say that something is worth it.",
    "answer": "Het is het waard.",
    "dutch": "Het is het waard.",
    "english": "It is worth it.",
    "explanation": "In het is het waard, the second het refers to the effort, cost or time involved.",
    "quote": "Het is het waard = it’s worth it",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-schaal-tien",
    "lessonId": "2026-12-08",
    "topicIds": [
        "conversation",
        "preferences"
    ],
    "title": "On a scale from one to ten",
    "prompt": "Say “on a scale from one to ten”, including ten.",
    "answer": "Op een schaal van één tot en met tien.",
    "dutch": "Op een schaal van één tot en met tien.",
    "english": "On a scale from one to ten",
    "explanation": "Tot en met explicitly includes the endpoint.",
    "quote": "Op een schaal van 1 tot en met 10.",
    "adapted": true
}),
  item("recall", "Translate into English", {
    "id": "recall-prijs-kwaliteit",
    "lessonId": "2026-12-08",
    "topicIds": [
        "preferences"
    ],
    "title": "Wat vond je van de prijs-kwaliteitverhouding?",
    "prompt": "Translate into English.",
    "answer": "What did you think of the value for money?",
    "dutch": "Wat vond je van de prijs-kwaliteitverhouding?",
    "english": "Wat vond je van de prijs-kwaliteitverhouding?",
    "explanation": "Prijs-kwaliteitverhouding compares the price with the quality you receive.",
    "quote": "Wat vond je van de prijs-kwaliteitverhouding?",
    "adapted": true,
    "label": "Dutch → English",
    "promptLanguage": "nl",
    "answerLanguage": "en"
}),
  item("contrast", "Know the difference", {
    "id": "contrast-chic-chique",
    "lessonId": "2026-12-08",
    "topicIds": [
        "word-choice"
    ],
    "title": "Chic or chique",
    "prompt": "Say “The restaurant is fancy” and “a fancy restaurant”.",
    "answer": "Het restaurant is chic. / een chic restaurant",
    "dutch": "Het restaurant is chic. / een chic restaurant",
    "english": "Chic or chique",
    "explanation": "Chic is the base form. Before a de-word, use chique: een chique sfeer. Een chic restaurant has no ending because restaurant is a het-word.",
    "quote": "Chique = fancy",
    "adapted": true
}),
  item("contrast", "Know the difference", {
    "id": "contrast-jaar-jaren",
    "lessonId": "2026-12-08",
    "topicIds": [
        "word-choice"
    ],
    "title": "Two years",
    "prompt": "Say “We have been married for two years” and “They were two crazy years”.",
    "answer": "We zijn twee jaar getrouwd. / Het waren twee gekke jaren.",
    "dutch": "We zijn twee jaar getrouwd. / Het waren twee gekke jaren.",
    "english": "Two years",
    "explanation": "Use jaar after twee for a plain duration. With the adjective gekke before it, use jaren.",
    "quote": "Het waren twee gekke jaren.",
    "adapted": true
}),
  item("build", "Build a phrase", {
    "id": "build-tell-wife-yesterday",
    "lessonId": "2026-12-08",
    "topicIds": [
        "word-order",
        "conversation"
    ],
    "title": "I can tell you what my wife and I did yesterday.",
    "prompt": "I can tell you what my wife and I did yesterday.",
    "answer": "Ik kan je vertellen wat mijn vrouw en ik gisteren hebben gedaan.",
    "dutch": "Ik kan je vertellen wat mijn vrouw en ik gisteren hebben gedaan.",
    "english": "I can tell you what my wife and I did yesterday.",
    "explanation": "Mijn vrouw en ik clearly names the two people who did the activity. Hebben gedaan ends the wat clause.",
    "quote": "Ik kan je vertellen wat mijn vrouw en ik gisteren hebben gedaan.",
    "adapted": true,
    "tokens": [
        "Ik kan je vertellen",
        "wat",
        "mijn vrouw en ik",
        "gisteren",
        "hebben gedaan"
    ],
    "acceptedAnswers": [
        "Ik kan je vertellen wat mijn vrouw en ik gisteren hebben gedaan."
    ]
}),
  item("build", "Build a phrase", {
    "id": "build-waiting-two-hours",
    "lessonId": "2026-12-08",
    "topicIds": [
        "word-order",
        "conversation"
    ],
    "title": "We have been waiting for the train for two hours.",
    "prompt": "We have been waiting for the train for two hours.",
    "answer": "We wachten al twee uur op de trein.",
    "dutch": "We wachten al twee uur op de trein.",
    "english": "We have been waiting for the train for two hours.",
    "explanation": "Dutch uses the present tense with al for an action that started earlier and still continues. Uur stays singular after twee.",
    "quote": "We wachten al 2 uur op de trein.",
    "adapted": true,
    "tokens": [
        "We",
        "wachten",
        "al twee uur",
        "op de trein"
    ],
    "acceptedAnswers": [
        "We wachten al twee uur op de trein.",
        "Al twee uur wachten we op de trein."
    ]
}),
  item("build", "Build a phrase", {
    "id": "build-cant-stand-blood",
    "lessonId": "2026-12-08",
    "topicIds": [
        "word-order",
        "conversation"
    ],
    "title": "Can you not stand wounds and blood?",
    "prompt": "Can you not stand wounds and blood?",
    "answer": "Kun je niet tegen wonden en bloed?",
    "dutch": "Kun je niet tegen wonden en bloed?",
    "english": "Can you not stand wounds and blood?",
    "explanation": "Niet tegen iets kunnen means not being able to stand or tolerate something.",
    "quote": "Kun je niet tegen wonden en bloed?",
    "adapted": true,
    "tokens": [
        "Kun",
        "je",
        "niet",
        "tegen",
        "wonden en bloed"
    ],
    "acceptedAnswers": [
        "Kun je niet tegen wonden en bloed?"
    ]
}),

  item("recall", "Say it in Dutch", {
    "id": "recall-weet-niet-meer",
    "lessonId": "2026-12-01",
    "topicIds": [
        "conversation",
        "daily-life"
    ],
    "title": "I do not know anymore.",
    "prompt": "Say that you no longer know.",
    "answer": "Ik weet het niet meer.",
    "dutch": "Ik weet het niet meer.",
    "english": "I do not know anymore.",
    "explanation": "Niet meer means no longer or not anymore.",
    "quote": "Ik weet het niet meer = I don’t know (anymore)",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-herinneren",
    "lessonId": "2026-12-01",
    "topicIds": [
        "conversation",
        "daily-life"
    ],
    "title": "I cannot remember it anymore.",
    "prompt": "Say that you can no longer remember it.",
    "answer": "Ik kan het me niet meer herinneren.",
    "dutch": "Ik kan het me niet meer herinneren.",
    "english": "I cannot remember it anymore.",
    "explanation": "Use zich herinneren: with ik, use me. Herinneren comes at the end after kan.",
    "quote": "Ik kan het me niet meer herinneren = I can’t remember anymore",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-saai",
    "lessonId": "2026-12-01",
    "topicIds": [
        "conversation",
        "daily-life"
    ],
    "title": "Boring",
    "prompt": "Say “The film is boring”.",
    "answer": "De film is saai.",
    "dutch": "De film is saai.",
    "english": "Boring",
    "explanation": "Saai describes something boring. To say you feel bored, use ik verveel me.",
    "quote": "Saai = boring",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-bank-couch",
    "lessonId": "2026-12-01",
    "topicIds": [
        "conversation",
        "daily-life"
    ],
    "title": "The couch",
    "prompt": "Say “the couch”, then say you are sitting on it.",
    "answer": "de bank / Ik zit op de bank.",
    "dutch": "de bank / Ik zit op de bank.",
    "english": "The couch",
    "explanation": "For a couch or sofa, use de bank. Op de bank means on the couch.",
    "quote": "De bank = the couch",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-efficient",
    "lessonId": "2026-12-01",
    "topicIds": [
        "conversation",
        "daily-life"
    ],
    "title": "Efficient",
    "prompt": "Say “That is efficient”.",
    "answer": "Dat is efficiënt.",
    "dutch": "Dat is efficiënt.",
    "english": "Efficient",
    "explanation": "Spell efficiënt with ë. It means achieving something without wasting time or resources.",
    "quote": "Efficient = efficient",
    "adapted": true
}),
  item("contrast", "Know the difference", {
    "id": "contrast-wat-voor-waarvoor",
    "lessonId": "2026-12-01",
    "topicIds": [
        "word-choice",
        "conversation"
    ],
    "title": "What kind or what for?",
    "prompt": "Ask “What kind of book is that?” and “What do you use that for?”.",
    "answer": "Wat voor boek is dat? / Waarvoor gebruik je dat?",
    "dutch": "Wat voor boek is dat? / Waarvoor gebruik je dat?",
    "english": "What kind or what for?",
    "explanation": "Wat voor asks about a type. Waarvoor asks about a purpose.",
    "quote": "Wat voor …. = What kind of …",
    "adapted": true
}),
  item("contrast", "Know the difference", {
    "id": "contrast-al-sinds",
    "lessonId": "2026-12-01",
    "topicIds": [
        "word-choice",
        "word-order"
    ],
    "title": "For twelve years or since Monday",
    "prompt": "Say “I have lived here for twelve years” with al, and “I have lived here since Monday” with sinds.",
    "answer": "Ik woon hier al twaalf jaar. / Ik woon hier sinds maandag.",
    "dutch": "Ik woon hier al twaalf jaar. / Ik woon hier sinds maandag.",
    "english": "For twelve years or since Monday",
    "explanation": "Al with a duration is natural for how long something has continued. Sinds can introduce a starting point, such as maandag; it can also occur with a duration.",
    "quote": "Ik woon al 12 jaar hier",
    "adapted": true
}),
  item("build", "Build a phrase", {
    "id": "build-bedtime-formal",
    "lessonId": "2026-12-01",
    "topicIds": [
        "conversation",
        "word-order"
    ],
    "title": "What time do you usually go to bed?",
    "prompt": "What time do you usually go to bed? Use u.",
    "answer": "Hoe laat gaat u meestal naar bed?",
    "dutch": "Hoe laat gaat u meestal naar bed?",
    "english": "What time do you usually go to bed?",
    "explanation": "Use gaat with the formal u. Meestal means usually.",
    "quote": "Hoe laat gaat u meestal naar bed en hoe laat staat u op?",
    "adapted": true,
    "tokens": [
        "Hoe laat",
        "gaat",
        "u",
        "meestal",
        "naar bed"
    ],
    "acceptedAnswers": [
        "Hoe laat gaat u meestal naar bed?"
    ]
}),
  item("build", "Build a phrase", {
    "id": "build-wakeup-formal",
    "lessonId": "2026-12-01",
    "topicIds": [
        "conversation",
        "word-order"
    ],
    "title": "What time do you get up?",
    "prompt": "What time do you get up? Use u.",
    "answer": "Hoe laat staat u op?",
    "dutch": "Hoe laat staat u op?",
    "english": "What time do you get up?",
    "explanation": "Opstaan separates in this question: staat … op. With u, keep the t.",
    "quote": "Hoe laat gaat u meestal naar bed en hoe laat staat u op?",
    "adapted": true,
    "tokens": [
        "Hoe laat",
        "staat",
        "u",
        "op"
    ],
    "acceptedAnswers": [
        "Hoe laat staat u op?"
    ]
}),
  item("build", "Build a phrase", {
    "id": "build-not-plates-glasses",
    "lessonId": "2026-12-01",
    "topicIds": [
        "conversation",
        "word-order"
    ],
    "title": "Not for plates or glasses.",
    "prompt": "Not for plates or glasses.",
    "answer": "Niet voor borden of glazen.",
    "dutch": "Niet voor borden of glazen.",
    "english": "Not for plates or glasses.",
    "explanation": "The plurals are borden and glazen. Of means or.",
    "quote": "Niet voor borden of glazen = not for plates or glasses",
    "adapted": true,
    "tokens": [
        "Niet",
        "voor",
        "borden",
        "of",
        "glazen"
    ],
    "acceptedAnswers": [
        "Niet voor borden of glazen.",
        "Niet voor glazen of borden."
    ]
}),

  item("recall", "Say it in Dutch", {
    "id": "recall-wennen-aan",
    "lessonId": "2026-11-24",
    "topicIds": [
        "daily-life",
        "prepositions"
    ],
    "title": "Get used to",
    "prompt": "Say “I have to get used to the weather”.",
    "answer": "Ik moet aan het weer wennen.",
    "dutch": "Ik moet aan het weer wennen.",
    "english": "Get used to",
    "explanation": "Use wennen aan. After moet, the infinitive wennen comes at the end.",
    "quote": "Wennen aan = to get used to",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-ik-snap-het",
    "lessonId": "2026-11-24",
    "topicIds": [
        "conversation"
    ],
    "title": "I get it",
    "prompt": "Say that you understand: “I get it”.",
    "answer": "Ik snap het.",
    "dutch": "Ik snap het.",
    "english": "I get it",
    "explanation": "Snappen means to understand. Ik snap het is a natural everyday reply.",
    "quote": "Ik snap het = I see, I get it",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-luxeprobleem",
    "lessonId": "2026-11-24",
    "topicIds": [
        "conversation"
    ],
    "title": "A first-world problem",
    "prompt": "Say “a first-world problem”.",
    "answer": "een luxeprobleem",
    "dutch": "een luxeprobleem",
    "english": "A first-world problem",
    "explanation": "Luxeprobleem is written as one word. It describes a problem that comes from a comfortable or privileged situation.",
    "quote": "Luxe probleem",
    "adapted": true
}),
  item("recall", "Translate into English", {
    "id": "recall-er-place-utrecht",
    "lessonId": "2026-11-24",
    "topicIds": [
        "travel",
        "word-choice"
    ],
    "title": "Mijn vriend is vaak in Utrecht, maar ik kom er nooit.",
    "prompt": "Translate into English.",
    "answer": "My friend is often in Utrecht, but I never go there.",
    "dutch": "Mijn vriend is vaak in Utrecht, maar ik kom er nooit.",
    "english": "Mijn vriend is vaak in Utrecht, maar ik kom er nooit.",
    "explanation": "Er refers back to Utrecht: it means there in this sentence.",
    "quote": "Mijn vriend is vaak in Utrecht, maar ik kom er nooit.",
    "adapted": true,
    "label": "Dutch → English",
    "promptLanguage": "nl",
    "answerLanguage": "en"
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-er-quantity-books",
    "lessonId": "2026-11-24",
    "topicIds": [
        "pronouns-articles"
    ],
    "title": "Sixty of them",
    "prompt": "You are talking about books. Say “I have sixty of them”, using er.",
    "answer": "Ik heb er zestig.",
    "dutch": "Ik heb er zestig.",
    "english": "Sixty of them",
    "explanation": "Er replaces the previously mentioned plural noun boeken. Keep er with the quantity.",
    "quote": "Ik heb veel boeken. Ik heb er 60.",
    "adapted": true
}),
  item("build", "Build a phrase", {
    "id": "build-er-blij-mee",
    "lessonId": "2026-11-24",
    "topicIds": [
        "word-order",
        "conversation"
    ],
    "title": "I am happy with it.",
    "prompt": "I am happy with it.",
    "answer": "Ik ben er blij mee.",
    "dutch": "Ik ben er blij mee.",
    "english": "I am happy with it.",
    "explanation": "Blij met iets becomes er blij mee: met changes to mee.",
    "quote": "Ik ben er blij mee.",
    "adapted": true,
    "tokens": [
        "Ik",
        "ben",
        "er",
        "blij",
        "mee"
    ],
    "acceptedAnswers": [
        "Ik ben er blij mee."
    ]
}),
  item("build", "Build a phrase", {
    "id": "build-er-zin-in",
    "lessonId": "2026-11-24",
    "topicIds": [
        "word-order",
        "conversation"
    ],
    "title": "I am looking forward to it.",
    "prompt": "I am looking forward to it.",
    "answer": "Ik heb er zin in.",
    "dutch": "Ik heb er zin in.",
    "english": "I am looking forward to it.",
    "explanation": "Zin hebben in iets becomes er zin in hebben.",
    "quote": "ik heb er zin in.",
    "adapted": true,
    "tokens": [
        "Ik",
        "heb",
        "er",
        "zin",
        "in"
    ],
    "acceptedAnswers": [
        "Ik heb er zin in."
    ]
}),
  item("build", "Build a phrase", {
    "id": "build-er-dog-park",
    "lessonId": "2026-11-24",
    "topicIds": [
        "word-order",
        "conversation"
    ],
    "title": "There is a dog walking in the park.",
    "prompt": "There is a dog walking in the park.",
    "answer": "Er loopt een hond in het park.",
    "dutch": "Er loopt een hond in het park.",
    "english": "There is a dog walking in the park.",
    "explanation": "Er introduces een hond. Loopt agrees with the singular hond.",
    "quote": "Er loopt een hond in het park.",
    "adapted": true,
    "tokens": [
        "Er",
        "loopt",
        "een hond",
        "in het park"
    ],
    "acceptedAnswers": [
        "Er loopt een hond in het park.",
        "In het park loopt er een hond."
    ]
}),
  item("build", "Build a phrase", {
    "id": "build-winter-travel",
    "lessonId": "2026-11-24",
    "topicIds": [
        "word-order",
        "conversation"
    ],
    "title": "Many Dutch people travel to another country in winter.",
    "prompt": "Many Dutch people travel to another country in winter.",
    "answer": "Veel Nederlanders reizen in de winter naar een ander land.",
    "dutch": "Veel Nederlanders reizen in de winter naar een ander land.",
    "english": "Many Dutch people travel to another country in winter.",
    "explanation": "When In de winter comes first, reizen comes before Veel Nederlanders.",
    "quote": "Veel Nederlanders reizen in de winter naar een ander land.",
    "adapted": true,
    "tokens": [
        "Veel Nederlanders",
        "reizen",
        "in de winter",
        "naar een ander land"
    ],
    "acceptedAnswers": [
        "Veel Nederlanders reizen in de winter naar een ander land.",
        "In de winter reizen veel Nederlanders naar een ander land."
    ]
}),
  item("contrast", "Know the difference", {
    "id": "contrast-er-passive-no-work",
    "lessonId": "2026-11-24",
    "topicIds": [
        "word-order",
        "work"
    ],
    "title": "No work today",
    "prompt": "Say “No work is being done today”, using er wordt.",
    "answer": "Er wordt vandaag niet gewerkt.",
    "dutch": "Er wordt vandaag niet gewerkt.",
    "english": "No work today",
    "explanation": "This impersonal passive has no person as its subject. Use wordt with gewerkt.",
    "quote": "Er wordt vandaag niet gewerkt = No work is done today.",
    "adapted": true
}),
  item("contrast", "Know the difference", {
    "id": "contrast-passive-mistake",
    "revision": 2,
    "lessonId": "2026-11-24",
    "topicIds": [
        "word-order"
    ],
    "title": "A mistake is being made",
    "prompt": "Say “A mistake is being made” in Dutch. Start with er.",
    "answer": "Er wordt een fout gemaakt.",
    "dutch": "Er wordt een fout gemaakt.",
    "english": "A mistake is being made",
    "explanation": "Wordt gemaakt forms the passive. Starting with er sounds natural when introducing an unspecified mistake.",
    "quote": "Een fout wordt gemaakt.",
    "adapted": true
}),
  item("contrast", "Know the difference", {
    "id": "contrast-die-dat-objects",
    "lessonId": "2026-11-24",
    "topicIds": [
        "pronouns-articles"
    ],
    "title": "That book and that screen",
    "prompt": "Say “that book” and “that screen”.",
    "answer": "dat boek / dat scherm",
    "dutch": "dat boek / dat scherm",
    "english": "That book and that screen",
    "explanation": "Both nouns take het, so use dat. With a de-word such as de hond, use die hond.",
    "quote": "Dat - that (het)",
    "adapted": true
}),
  item("contrast", "Know the difference", {
    "id": "contrast-er-omit-bus",
    "choice": { "options": ["Yes", "No"], "correct": "No" },
    "lessonId": "2026-11-24",
    "topicIds": [
        "word-choice",
        "prepositions"
    ],
    "title": "Do you need er?",
    "prompt": "Do you need er to refer to the bus in “Wacht je al lang op de bus?”",
    "answer": "Wacht je al lang op de bus?",
    "dutch": "Wacht je al lang op de bus?",
    "english": "Do you need er?",
    "explanation": "Op de bus is already written out. No er is needed to refer to the bus in this sentence.",
    "quote": "Wacht je al lang op de bus?",
    "adapted": true
}),
  item("recall", "Translate into English", {
    "id": "recall-radio-er-naar",
    "lessonId": "2026-11-24",
    "topicIds": [
        "prepositions"
    ],
    "title": "De radio? Ik luister er nooit naar.",
    "prompt": "Translate into English.",
    "answer": "The radio? I never listen to it.",
    "dutch": "De radio? Ik luister er nooit naar.",
    "english": "De radio? Ik luister er nooit naar.",
    "explanation": "Luisteren naar de radio becomes ernaar luisteren. Er and naar can be separated by nooit.",
    "quote": "De radio? Ik luister er nooit naar.",
    "adapted": true,
    "label": "Dutch → English",
    "promptLanguage": "nl",
    "answerLanguage": "en"
}),

  item("recall", "Say it in Dutch", {
    "id": "recall-gerecht",
    "lessonId": "2026-11-23",
    "topicIds": [
        "daily-life",
        "pronouns-articles"
    ],
    "title": "The dish",
    "prompt": "Say this in Dutch, including the article.",
    "answer": "het gerecht",
    "dutch": "het gerecht",
    "english": "The dish",
    "explanation": "For a prepared dish or meal, use het gerecht.",
    "quote": "Het gerecht = the dish",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-gehakt",
    "lessonId": "2026-11-23",
    "topicIds": [
        "daily-life",
        "pronouns-articles"
    ],
    "title": "Minced meat",
    "prompt": "Say this in Dutch, including the article.",
    "answer": "het gehakt",
    "dutch": "het gehakt",
    "english": "Minced meat",
    "explanation": "Gehakt is minced meat or ground meat. Keep het with the noun.",
    "quote": "Het gehakt = minced meat",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-spitskool",
    "lessonId": "2026-11-23",
    "topicIds": [
        "daily-life",
        "pronouns-articles"
    ],
    "title": "Pointed cabbage",
    "prompt": "Say this in Dutch, including the article.",
    "answer": "de spitskool",
    "dutch": "de spitskool",
    "english": "Pointed cabbage",
    "explanation": "Spitskool is pointed cabbage. It takes de.",
    "quote": "Spitskool",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-spier",
    "lessonId": "2026-11-23",
    "topicIds": [
        "daily-life",
        "pronouns-articles"
    ],
    "title": "The muscle",
    "prompt": "Say this in Dutch, including the article.",
    "answer": "de spier",
    "dutch": "de spier",
    "english": "The muscle",
    "explanation": "The plural is de spieren.",
    "quote": "De spier = the muscle",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-lawaai",
    "lessonId": "2026-11-23",
    "topicIds": [
        "daily-life",
        "pronouns-articles"
    ],
    "title": "The noise",
    "prompt": "Say this in Dutch, including the article.",
    "answer": "het lawaai",
    "dutch": "het lawaai",
    "english": "The noise",
    "explanation": "Lawaai means noise, often loud or unpleasant noise.",
    "quote": "Het lawaai = the noise",
    "adapted": true
}),
  item("recall", "Translate into English", {
    "id": "recall-kruiden",
    "lessonId": "2026-11-23",
    "topicIds": [
        "daily-life"
    ],
    "title": "Kruiden",
    "prompt": "Give the English meaning in a cooking context.",
    "answer": "Herbs and spices",
    "dutch": "kruiden",
    "english": "Kruiden",
    "explanation": "In cooking, kruiden can refer to herbs and spices used for seasoning.",
    "quote": "Kruiden = spices",
    "adapted": true,
    "label": "Dutch → English",
    "promptLanguage": "nl",
    "answerLanguage": "en"
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-zorgen-voor",
    "lessonId": "2026-11-23",
    "topicIds": [
        "daily-life",
        "prepositions"
    ],
    "title": "Take care of",
    "prompt": "Say “I take care of my cat”.",
    "answer": "Ik zorg voor mijn kat.",
    "dutch": "Ik zorg voor mijn kat.",
    "english": "Take care of",
    "explanation": "Use zorgen voor with the person or animal you look after.",
    "quote": "Zorgen voor = to take care of",
    "adapted": true
}),
  item("recall", "Translate into English", {
    "id": "recall-ontspannen",
    "lessonId": "2026-11-23",
    "topicIds": [
        "daily-life"
    ],
    "title": "Ik wil ontspannen.",
    "prompt": "Translate into English.",
    "answer": "I want to relax.",
    "dutch": "Ik wil ontspannen.",
    "english": "Ik wil ontspannen.",
    "explanation": "After wil, use the infinitive ontspannen.",
    "quote": "Ontspannen = to relax",
    "adapted": true,
    "label": "Dutch → English",
    "promptLanguage": "nl",
    "answerLanguage": "en"
}),
  item("build", "Build a phrase", {
    "id": "build-easy-choice-faster",
    "lessonId": "2026-11-23",
    "topicIds": [
        "word-order",
        "conversation"
    ],
    "title": "It is an easy choice because it is faster.",
    "prompt": "It is an easy choice because it is faster.",
    "answer": "Het is een makkelijke keuze, want het is sneller.",
    "dutch": "Het is een makkelijke keuze, want het is sneller.",
    "english": "It is an easy choice because it is faster.",
    "explanation": "Want keeps normal main-clause order: het is sneller.",
    "quote": "Het is een makkelijke keuze want het is sneller.",
    "adapted": true,
    "tokens": [
        "Het is",
        "een makkelijke keuze",
        "want",
        "het",
        "is",
        "sneller"
    ],
    "acceptedAnswers": [
        "Het is een makkelijke keuze, want het is sneller."
    ]
}),
  item("build", "Build a phrase", {
    "id": "build-depends-lost",
    "lessonId": "2026-11-23",
    "topicIds": [
        "word-order",
        "conversation"
    ],
    "title": "It depends on what I have lost.",
    "prompt": "It depends on what I have lost.",
    "answer": "Het ligt eraan wat ik ben kwijtgeraakt.",
    "dutch": "Het ligt eraan wat ik ben kwijtgeraakt.",
    "english": "It depends on what I have lost.",
    "explanation": "Het ligt eraan means it depends. In the wat clause, ben kwijtgeraakt comes at the end.",
    "quote": "Het ligt eraan wat ik ben kwijtgeraakt = It depends",
    "adapted": true,
    "tokens": [
        "Het ligt eraan",
        "wat",
        "ik",
        "ben",
        "kwijtgeraakt"
    ],
    "acceptedAnswers": [
        "Het ligt eraan wat ik ben kwijtgeraakt."
    ]
}),
  item("build", "Build a phrase", {
    "id": "build-recommend-tool",
    "lessonId": "2026-11-23",
    "topicIds": [
        "word-order",
        "conversation"
    ],
    "title": "Then I recommend this tool.",
    "prompt": "Then I recommend this tool.",
    "answer": "Dan raad ik deze tool aan.",
    "dutch": "Dan raad ik deze tool aan.",
    "english": "Then I recommend this tool.",
    "explanation": "Aanraden separates: raad … aan. With Dan first, raad comes before ik.",
    "quote": "Dan raad ik deze tool aan. = Then I would recommend this tool.",
    "adapted": true,
    "tokens": [
        "Dan",
        "raad",
        "ik",
        "deze tool",
        "aan"
    ],
    "acceptedAnswers": [
        "Dan raad ik deze tool aan."
    ]
}),
  item("verb", "Change the sentence", {
    "id": "verb-aanraden-past-lesson",
    "lessonId": "2026-11-23",
    "topicIds": [
        "past-tense",
        "separable-verbs"
    ],
    "title": "I recommended this tool yesterday.",
    "prompt": "Ik raad vandaag deze tool aan. Say this about yesterday.",
    "answer": "Ik raadde gisteren deze tool aan.",
    "dutch": "Ik raadde gisteren deze tool aan.",
    "english": "I recommended this tool yesterday.",
    "explanation": "Use raadde … aan in the simple past.",
    "quote": "Aanraden = to recommend",
    "adapted": true,
    "reference": [
        {
            "label": "Today",
            "dutch": "Ik raad vandaag deze tool aan."
        },
        {
            "label": "Yesterday",
            "dutch": "Ik raadde gisteren deze tool aan."
        },
        {
            "label": "Completed",
            "dutch": "Ik heb deze tool aangeraden."
        }
    ]
}),
  item("verb", "Change the sentence", {
    "id": "verb-aanraden-completed-lesson",
    "lessonId": "2026-11-23",
    "topicIds": [
        "past-tense",
        "separable-verbs"
    ],
    "title": "I have recommended this tool.",
    "prompt": "Ik raad vandaag deze tool aan. Say this as a completed action.",
    "answer": "Ik heb deze tool aangeraden.",
    "dutch": "Ik heb deze tool aangeraden.",
    "english": "I have recommended this tool.",
    "explanation": "Use hebben with aangeraden. The participle ends in en.",
    "quote": "Aanraden = to recommend",
    "adapted": true,
    "reference": [
        {
            "label": "Today",
            "dutch": "Ik raad vandaag deze tool aan."
        },
        {
            "label": "Yesterday",
            "dutch": "Ik raadde gisteren deze tool aan."
        },
        {
            "label": "Completed",
            "dutch": "Ik heb deze tool aangeraden."
        }
    ]
}),
  item("verb", "Change the sentence", {
    "id": "verb-kwijtraken-past-lesson",
    "lessonId": "2026-11-23",
    "topicIds": [
        "past-tense",
        "separable-verbs"
    ],
    "title": "I lost my backpack yesterday.",
    "prompt": "Ik raak vandaag mijn rugzak kwijt. Say this about yesterday.",
    "answer": "Ik raakte gisteren mijn rugzak kwijt.",
    "dutch": "Ik raakte gisteren mijn rugzak kwijt.",
    "english": "I lost my backpack yesterday.",
    "explanation": "The simple past separates: raakte … kwijt.",
    "quote": "Kwijtraken = to lose",
    "adapted": true,
    "reference": [
        {
            "label": "Today",
            "dutch": "Ik raak vandaag mijn rugzak kwijt."
        },
        {
            "label": "Yesterday",
            "dutch": "Ik raakte gisteren mijn rugzak kwijt."
        },
        {
            "label": "Completed",
            "dutch": "Ik ben mijn rugzak kwijtgeraakt."
        }
    ]
}),
  item("verb", "Change the sentence", {
    "id": "verb-kwijtraken-completed-lesson",
    "lessonId": "2026-11-23",
    "topicIds": [
        "past-tense",
        "separable-verbs"
    ],
    "title": "I have lost my backpack.",
    "prompt": "Ik raak vandaag mijn rugzak kwijt. Say this as a completed action.",
    "answer": "Ik ben mijn rugzak kwijtgeraakt.",
    "dutch": "Ik ben mijn rugzak kwijtgeraakt.",
    "english": "I have lost my backpack.",
    "explanation": "Use zijn with kwijtgeraakt: ik ben mijn rugzak kwijtgeraakt.",
    "quote": "Kwijtraken = to lose",
    "adapted": true,
    "reference": [
        {
            "label": "Today",
            "dutch": "Ik raak vandaag mijn rugzak kwijt."
        },
        {
            "label": "Yesterday",
            "dutch": "Ik raakte gisteren mijn rugzak kwijt."
        },
        {
            "label": "Completed",
            "dutch": "Ik ben mijn rugzak kwijtgeraakt."
        }
    ]
}),

  item("recall", "Say it in Dutch", {
    "id": "recall-bestelling",
    "lessonId": "2026-11-17",
    "topicIds": [
        "shopping",
        "conversation"
    ],
    "title": "Your order",
    "prompt": "Say that you have a complaint about your order.",
    "answer": "Ik heb een klacht over mijn bestelling.",
    "dutch": "Ik heb een klacht over mijn bestelling.",
    "english": "Your order",
    "explanation": "De bestelling means the order. Use een klacht over for a complaint about something.",
    "quote": "Ik heb een klacht over mijn bestelling.",
    "adapted": true
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-indienen",
    "lessonId": "2026-11-17",
    "topicIds": [
        "shopping",
        "separable-verbs"
    ],
    "title": "File a complaint",
    "prompt": "Say “to file a complaint”.",
    "answer": "een klacht indienen",
    "dutch": "een klacht indienen",
    "english": "File a complaint",
    "explanation": "Indienen means to submit or file. It separates in a main clause: ik dien een klacht in.",
    "quote": "Indienen = to submit, to file",
    "adapted": true
}),
  item("recall", "Translate into English", {
    "id": "recall-battery-zero",
    "lessonId": "2026-11-17",
    "topicIds": [
        "daily-life"
    ],
    "title": "Mijn mobieltje heeft nul procent batterij.",
    "prompt": "Translate into English.",
    "answer": "My phone has zero percent battery.",
    "dutch": "Mijn mobieltje heeft nul procent batterij.",
    "english": "Mijn mobieltje heeft nul procent batterij.",
    "explanation": "Nul procent means zero percent. Mobieltje is a diminutive and takes het.",
    "quote": "Mijn mobieltje heeft nul procent batterij.",
    "adapted": true,
    "label": "Dutch → English",
    "promptLanguage": "nl",
    "answerLanguage": "en"
}),
  item("recall", "Translate into English", {
    "id": "recall-warranty-still",
    "lessonId": "2026-11-17",
    "topicIds": [
        "shopping"
    ],
    "title": "Is er nog steeds garantie op deze mobiel?",
    "prompt": "Translate into English.",
    "answer": "Is this phone still under warranty?",
    "dutch": "Is er nog steeds garantie op deze mobiel?",
    "english": "Is er nog steeds garantie op deze mobiel?",
    "explanation": "Nog steeds means still. Garantie op refers to warranty coverage for a product.",
    "quote": "Is er nog steeds garantie op deze mobiel?",
    "adapted": true,
    "label": "Dutch → English",
    "promptLanguage": "nl",
    "answerLanguage": "en"
}),
  item("recall", "Say it in Dutch", {
    "id": "recall-in-het-midden",
    "lessonId": "2026-11-17",
    "topicIds": [
        "prepositions"
    ],
    "title": "In the middle of",
    "prompt": "Say “in the middle of Russia”.",
    "answer": "In het midden van Rusland.",
    "dutch": "In het midden van Rusland.",
    "english": "In the middle of",
    "explanation": "Use in het midden van for in the middle of a place.",
    "quote": "In het midden van Rusland.",
    "adapted": true
}),
  item("contrast", "Know the difference", {
    "id": "contrast-surgeon-working",
    "lessonId": "2026-11-17",
    "topicIds": [
        "word-order",
        "daily-life"
    ],
    "title": "Working today",
    "prompt": "Say “The surgeon works in the hospital today”, starting with De chirurg and then Vandaag.",
    "answer": "De chirurg werkt vandaag in het ziekenhuis. / Vandaag werkt de chirurg in het ziekenhuis.",
    "dutch": "De chirurg werkt vandaag in het ziekenhuis. / Vandaag werkt de chirurg in het ziekenhuis.",
    "english": "Working today",
    "explanation": "Use werkt as the main verb. When Vandaag comes first, werkt comes before de chirurg.",
    "quote": "De chirurg werkt vandaag in het ziekenhuis.",
    "adapted": true
}),
  item("build", "Build a phrase", {
    "id": "build-see-nothing-screen",
    "lessonId": "2026-11-17",
    "topicIds": [
        "word-order",
        "daily-life"
    ],
    "title": "I cannot see anything on the screen.",
    "prompt": "I cannot see anything on the screen.",
    "answer": "Ik kan niets op het scherm zien.",
    "dutch": "Ik kan niets op het scherm zien.",
    "english": "I cannot see anything on the screen.",
    "explanation": "Niets means nothing or not anything. Zien goes at the end after kan.",
    "quote": "Ik kan niets op het scherm zien.",
    "adapted": true,
    "tokens": [
        "Ik",
        "kan",
        "niets",
        "op het scherm",
        "zien"
    ],
    "acceptedAnswers": [
        "Ik kan niets op het scherm zien.",
        "Op het scherm kan ik niets zien."
    ]
}),
  item("build", "Build a phrase", {
    "id": "build-send-next-week-schedule",
    "lessonId": "2026-11-17",
    "topicIds": [
        "work",
        "word-order"
    ],
    "title": "Can you send the schedule for next week?",
    "prompt": "Can you send the schedule for next week?",
    "answer": "Kun je het rooster voor volgende week sturen?",
    "dutch": "Kun je het rooster voor volgende week sturen?",
    "english": "Can you send the schedule for next week?",
    "explanation": "Voor volgende week describes the schedule. Kun starts the question.",
    "quote": "Kun je het rooster voor volgende week sturen??",
    "adapted": true,
    "tokens": [
        "Kun",
        "je",
        "het rooster voor volgende week",
        "sturen"
    ],
    "acceptedAnswers": [
        "Kun je het rooster voor volgende week sturen?"
    ]
}),
  item("build", "Build a phrase", {
    "id": "build-check-screen",
    "lessonId": "2026-11-17",
    "topicIds": [
        "conversation",
        "word-order"
    ],
    "title": "Can you check the screen for a moment?",
    "prompt": "Can you check the screen for a moment?",
    "answer": "Kun je het scherm even controleren?",
    "dutch": "Kun je het scherm even controleren?",
    "english": "Can you check the screen for a moment?",
    "explanation": "Controleren means to check; checken is also used. Even makes this a brief request.",
    "quote": "Kun je het scherm even checken?",
    "adapted": true,
    "tokens": [
        "Kun",
        "je",
        "het scherm",
        "even",
        "controleren"
    ],
    "acceptedAnswers": [
        "Kun je het scherm even controleren?",
        "Kun je even het scherm controleren?"
    ]
}),
  item("verb", "Change the sentence", {
    "id": "verb-vergeten-notes-past",
    "lessonId": "2026-11-17",
    "topicIds": [
        "past-tense"
    ],
    "title": "I forgot my notes at home.",
    "prompt": "Ik vergeet mijn aantekeningen thuis. Say this in the simple past.",
    "answer": "Ik vergat mijn aantekeningen thuis.",
    "dutch": "Ik vergat mijn aantekeningen thuis.",
    "english": "I forgot my notes at home.",
    "explanation": "The singular simple past of vergeten is vergat.",
    "quote": "Ik vergat mijn aantekeningen thuis.--> past simple",
    "adapted": true,
    "reference": [
        {
            "label": "Today",
            "dutch": "Ik vergeet mijn aantekeningen thuis."
        },
        {
            "label": "Yesterday",
            "dutch": "Ik vergat mijn aantekeningen thuis."
        },
        {
            "label": "Completed",
            "dutch": "Ik ben mijn aantekeningen thuis vergeten."
        }
    ]
}),
  item("verb", "Change the sentence", {
    "id": "verb-vergeten-notes-perfect",
    "lessonId": "2026-11-17",
    "topicIds": [
        "past-tense"
    ],
    "title": "I have left my notes at home.",
    "prompt": "Ik vergeet mijn aantekeningen thuis. Say this as a completed action.",
    "answer": "Ik ben mijn aantekeningen thuis vergeten.",
    "dutch": "Ik ben mijn aantekeningen thuis vergeten.",
    "english": "I have left my notes at home.",
    "explanation": "Vergeten has no extra ge-. Here both ben vergeten and heb vergeten are possible because you forgot to bring something.",
    "quote": "Ik ben mijn aantekeningen thuis vergeten. → present perfect",
    "adapted": true,
    "reference": [
        {
            "label": "Today",
            "dutch": "Ik vergeet mijn aantekeningen thuis."
        },
        {
            "label": "Yesterday",
            "dutch": "Ik vergat mijn aantekeningen thuis."
        },
        {
            "label": "Completed",
            "dutch": "Ik ben mijn aantekeningen thuis vergeten."
        }
    ]
}),
  item("verb", "Change the sentence", {
    "id": "verb-maken-notes-meeting",
    "lessonId": "2026-11-17",
    "topicIds": [
        "past-tense",
        "work"
    ],
    "title": "I made the notes during the meeting.",
    "prompt": "Ik maak de aantekeningen tijdens de meeting. Say this as a completed action.",
    "answer": "Ik heb de aantekeningen tijdens de meeting gemaakt.",
    "dutch": "Ik heb de aantekeningen tijdens de meeting gemaakt.",
    "english": "I made the notes during the meeting.",
    "explanation": "Maken becomes gemaakt with hebben. Vergadering is another word for meeting.",
    "quote": "Ik heb de aantekeningen tijdens de meeting gemaakt.",
    "adapted": true,
    "reference": [{"label": "Today", "dutch": "Ik maak de aantekeningen tijdens de meeting."}, {"label": "Yesterday", "dutch": "Ik maakte de aantekeningen tijdens de meeting."}, {"label": "Completed", "dutch": "Ik heb de aantekeningen tijdens de meeting gemaakt."}]
}),

  vocabulary({
    id: 'recall-chirurg', lessonId: '2026-11-16', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'The surgeon', word: 'de chirurg',
    prompt: 'Say “the surgeon”, then say that you have an appointment with the surgeon.',
    dutch: 'Ik heb een afspraak met de chirurg.', english: 'I have an appointment with the surgeon.',
    explanation: 'Use de with chirurg. Met de chirurg means with the surgeon.',
    quote: 'Chirurg = surgeon', adapted: true,
  }),
  vocabulary({
    id: 'recall-rooster', lessonId: '2026-11-16', topicIds: ['work', 'plans', 'pronouns-articles'],
    title: 'The schedule', word: 'het rooster',
    prompt: 'Name a schedule for work or classes, including the article.',
    dutch: 'het rooster', english: 'the schedule',
    explanation: 'Het rooster tells you when you work or have classes.',
    quote: 'Het rooster = the schedule',
  }),
  item('recall', 'Translate into English', {
    id: 'recall-scherm', lessonId: '2026-11-16', topicIds: ['daily-life', 'pronouns-articles'],
    label: 'Dutch → English', promptLanguage: 'nl', answerLanguage: 'en',
    title: 'Het scherm', prompt: 'Give the English meaning.',
    answer: 'The screen', dutch: 'het scherm', english: 'The screen',
    explanation: 'Het scherm can be the screen of a computer or phone.',
    quote: 'Het scherm = the screen',
  }),
  vocabulary({
    id: 'recall-garantie', lessonId: '2026-11-16', topicIds: ['shopping', 'pronouns-articles'],
    title: 'The warranty', word: 'de garantie',
    prompt: 'Say “the warranty”, then ask whether you have a warranty on this screen.',
    dutch: 'Heb ik garantie op dit scherm?', english: 'Do I have a warranty on this screen?',
    explanation: 'De garantie can mean a guarantee or warranty. Use garantie op when talking about a product.',
    quote: 'De garantie = the guarantee', adapted: true,
  }),
  item('recall', 'Translate into English', {
    id: 'recall-aantekeningen', lessonId: '2026-11-16', topicIds: ['conversation', 'pronouns-articles'],
    label: 'Dutch → English', promptLanguage: 'nl', answerLanguage: 'en',
    title: 'Waar zijn mijn aantekeningen?', prompt: 'Translate the question into English.',
    answer: 'Where are my notes?', dutch: 'Waar zijn mijn aantekeningen?', english: 'Where are my notes?',
    explanation: 'Aantekeningen is plural, so use zijn. One note is een aantekening.',
    quote: 'De aantekeningen = the notes', adapted: true,
  }),
  contrast({
    id: 'contrast-nul-niets', lessonId: '2026-11-16', topicIds: ['word-choice', 'daily-life'],
    title: 'Zero or nothing',
    prompt: 'Say “There is a zero on the screen” and “There is nothing on the screen”.',
    answer: 'Er staat een nul op het scherm. / Er staat niets op het scherm.',
    dutch: 'Er staat een nul op het scherm. Er staat niets op het scherm.',
    english: 'There is a zero on the screen. There is nothing on the screen.',
    explanation: 'Nul names the number 0. Niets means nothing: the screen shows no content.',
    quote: 'Nul = zero', adapted: true,
  }),
  sentence({
    id: 'build-rooster-scherm', lessonId: '2026-11-16', topicIds: ['work', 'word-order', 'prepositions'],
    title: 'The schedule is on the screen',
    dutch: 'Het rooster staat op het scherm.', english: 'The schedule is on the screen.',
    explanation: 'Use op het scherm for something displayed on the screen.',
    quote: 'Het rooster = the schedule', adapted: true,
    tokens: ['Het rooster', 'staat', 'op het scherm'],
    acceptedAnswers: ['Het rooster staat op het scherm.', 'Op het scherm staat het rooster.'],
  }),
  sentence({
    id: 'build-aantekeningen-les', lessonId: '2026-11-16', topicIds: ['conversation', 'word-order'],
    title: 'Take notes during the lesson',
    dutch: 'Ik maak aantekeningen tijdens de les.', english: 'I take notes during the lesson.',
    explanation: 'Aantekeningen maken means to take notes. Tijdens de les means during the lesson.',
    quote: 'De aantekeningen = the notes', adapted: true,
    tokens: ['Ik', 'maak', 'aantekeningen', 'tijdens de les'],
    acceptedAnswers: [
      'Ik maak aantekeningen tijdens de les.',
      'Ik maak tijdens de les aantekeningen.',
      'Tijdens de les maak ik aantekeningen.',
      'Aantekeningen maak ik tijdens de les.',
    ],
  }),
  vocabulary({
    id: 'recall-spijt-hebben', lessonId: '2026-11-10', topicIds: ['preferences', 'conversation', 'prepositions'],
    title: 'To regret', word: 'spijt hebben van',
    prompt: 'Say that you regret your choice.',
    dutch: 'Ik heb spijt van mijn keuze.', english: 'I regret my choice.',
    explanation: 'Use spijt hebben van before the thing you regret: spijt van mijn keuze.',
    quote: 'Spijt hebben = to regret', adapted: true,
  }),
  vocabulary({
    id: 'recall-duidelijk-uitleg', lessonId: '2026-11-10', topicIds: ['conversation'],
    title: 'Clear', word: 'duidelijk',
    prompt: 'Say that the teacher’s explanation is very clear.',
    dutch: 'De uitleg van de docent is heel duidelijk.', english: 'The teacher’s explanation is very clear.',
    explanation: 'Duidelijk means clear. Heel makes it very clear; van de docent means the teacher’s.',
    quote: 'De uitleg van de docent is heel duidelijk.', adapted: true,
  }),
  item('recall', 'Translate into English', {
    id: 'recall-klant-klacht-eten', lessonId: '2026-11-10', topicIds: ['shopping', 'conversation', 'prepositions'],
    label: 'Dutch → English', promptLanguage: 'nl', answerLanguage: 'en',
    title: 'De klant heeft een klacht over het eten.', prompt: 'Translate the sentence into English.',
    answer: 'The customer has a complaint about the food.',
    dutch: 'De klant heeft een klacht over het eten.', english: 'The customer has a complaint about the food.',
    explanation: 'De klant is the customer. Use een klacht over for a complaint about something.',
    quote: 'De klant heeft een klacht over het eten.',
  }),
  item('recall', 'Translate into English', {
    id: 'recall-blij-met-leven', lessonId: '2026-11-10', topicIds: ['preferences', 'conversation', 'prepositions'],
    label: 'Dutch → English', promptLanguage: 'nl', answerLanguage: 'en',
    title: 'Ben je blij met het leven in Nederland?', prompt: 'Translate the question into English.',
    answer: 'Are you happy with life in the Netherlands?',
    dutch: 'Ben je blij met het leven in Nederland?', english: 'Are you happy with life in the Netherlands?',
    explanation: 'Blij zijn met means to be happy with something. In the question, ben comes before je.',
    quote: 'Ben je blij met het leven in Nederland of heb je spijt?', adapted: true,
  }),
  recall({
    id: 'recall-plurals-heden', lessonId: '2026-11-10', topicIds: ['pronouns-articles', 'work'],
    title: 'Amounts and responsibilities', prompt: 'Make hoeveelheid and verantwoordelijkheid plural.',
    answer: 'hoeveelheden / verantwoordelijkheden',
    dutch: 'hoeveelheden / verantwoordelijkheden', english: 'amounts / responsibilities',
    explanation: 'The ending heid changes to heden in these plurals.',
    quote: '-heid → -heden', adapted: true,
  }),
  recall({
    id: 'recall-plurals-omas-fotos', lessonId: '2026-11-10', topicIds: ['pronouns-articles', 'daily-life'],
    title: 'Grandmothers and photos', prompt: 'Give the plurals of oma and foto. Remember how to spell them.',
    answer: 'oma’s / foto’s', dutch: 'oma’s / foto’s', english: 'grandmothers / photos',
    explanation: 'Add ’s to oma and foto. The apostrophe preserves the long final vowel in the spelling.',
    quote: 'Foto → foto’s', adapted: true,
  }),
  contrast({
    id: 'contrast-salaris-uitkering', lessonId: '2026-11-10', topicIds: ['work', 'word-choice', 'pronouns-articles'],
    title: 'Salary or social benefit',
    prompt: 'Name your salary from an employer and a social benefit payment. Include the Dutch articles.',
    answer: 'het salaris / de uitkering',
    dutch: 'het salaris / de uitkering', english: 'the salary / the benefit payment',
    explanation: 'Salaris is pay for your work. Uitkering can name a social benefit payment, such as unemployment benefit.',
    quote: 'Het salaris = the salary', adapted: true,
  }),
  contrast({
    id: 'contrast-vanwege-omdat', lessonId: '2026-11-10', topicIds: ['word-choice', 'word-order'],
    title: 'Because of the rain',
    prompt: 'Say “I am staying home because of the rain” with vanwege, then “I am staying home because it is raining” with omdat.',
    answer: 'Ik blijf thuis vanwege de regen. / Ik blijf thuis omdat het regent.',
    dutch: 'Ik blijf thuis vanwege de regen. Ik blijf thuis omdat het regent.',
    english: 'I am staying home because of the rain. I am staying home because it is raining.',
    explanation: 'Vanwege takes a noun phrase, such as de regen. Omdat introduces a clause: het regent.',
    quote: 'Vanwege = because of', adapted: true,
  }),
  contrast({
    id: 'contrast-alles-alle-woorden', lessonId: '2026-11-10', topicIds: ['word-choice', 'pronouns-articles'],
    title: 'Everything or all the words',
    prompt: 'Say “I understand everything” and “I understand all the words”. Use alles in one sentence and alle in the other.',
    answer: 'Ik begrijp alles. / Ik begrijp alle woorden.',
    dutch: 'Ik begrijp alles. Ik begrijp alle woorden.', english: 'I understand everything. I understand all the words.',
    explanation: 'Alles stands on its own and means everything. Alle goes before the plural noun woorden here.',
    quote: 'Alles = everything', adapted: true,
  }),
  contrast({
    id: 'contrast-heel-heel-veel', lessonId: '2026-11-10', topicIds: ['word-choice', 'conversation'],
    title: 'Very clear or a lot of words',
    prompt: 'Say “very clear” and “a lot of words”. Which phrase needs veel?',
    answer: 'heel duidelijk / heel veel woorden',
    dutch: 'heel duidelijk / heel veel woorden', english: 'very clear / a lot of words',
    explanation: 'Heel strengthens duidelijk. Heel veel describes a large quantity of words.',
    quote: 'Heel veel - very much', adapted: true,
  }),
  contrast({
    id: 'contrast-computers-pcs', lessonId: '2026-11-10', topicIds: ['word-choice', 'work'],
    title: 'Computers and PCs',
    prompt: 'Make computer and pc plural in Dutch. Which spelling needs an apostrophe?',
    answer: 'computers / pc’s', dutch: 'computers / pc’s', english: 'computers / PCs',
    explanation: 'Computer is a complete word: computers. Pc is an abbreviation pronounced as separate letters: pc’s.',
    quote: 'Computer = pc’s', adapted: true,
  }),
  sentence({
    id: 'build-parttime-russia', lessonId: '2026-11-10', topicIds: ['work', 'word-order'],
    title: 'Working part-time',
    dutch: 'In Rusland is het niet populair om parttime te werken.',
    english: 'In Russia, it is not popular to work part-time.',
    explanation: 'Om parttime te werken names the activity. With In Rusland first, is comes before het.',
    quote: 'In Rusland is het niet populair om parttime te werken',
    tokens: ['In Rusland', 'is', 'het', 'niet populair', 'om', 'parttime', 'te werken'],
    acceptedAnswers: [
      'In Rusland is het niet populair om parttime te werken.',
      'Het is in Rusland niet populair om parttime te werken.',
      'Het is niet populair in Rusland om parttime te werken.',
    ],
  }),
  sentence({
    id: 'build-question-explain-again', lessonId: '2026-11-10', topicIds: ['conversation', 'word-order', 'separable-verbs'],
    title: 'Ask for another explanation',
    dutch: 'Ik begrijp de vraag niet. Kun je deze opnieuw uitleggen?',
    english: 'I do not understand the question. Can you explain it again?',
    explanation: 'Deze refers to de vraag. After kun je, uitleggen stays together at the end.',
    quote: 'Ik begrijp de vraag niet. Kun je deze weer / opnieuw uitleggen?', adapted: true,
    tokens: ['Ik begrijp', 'de vraag', 'niet', 'Kun', 'je', 'deze', 'opnieuw', 'uitleggen'],
    acceptedAnswers: [
      'Ik begrijp de vraag niet. Kun je deze opnieuw uitleggen?',
      'Kun je deze opnieuw uitleggen? Ik begrijp de vraag niet.',
    ],
  }),
  sentence({
    id: 'build-remember-all-words', lessonId: '2026-11-10', topicIds: ['conversation', 'word-order'],
    title: 'Remember all the new words',
    dutch: 'Ik probeer alle nieuwe woorden te onthouden.', english: 'I try to remember all the new words.',
    explanation: 'Proberen takes te with the infinitive: te onthouden. Alle goes before nieuwe woorden.',
    quote: 'Ik probeer alle nieuwe woorden te onthouden.',
    tokens: ['Ik', 'probeer', 'alle nieuwe woorden', 'te onthouden'],
    acceptedAnswers: ['Ik probeer alle nieuwe woorden te onthouden.', 'Alle nieuwe woorden probeer ik te onthouden.'],
  }),
  sentence({
    id: 'build-press-green-button', lessonId: '2026-11-10', topicIds: ['daily-life', 'word-order', 'prepositions'],
    title: 'Press the green button',
    dutch: 'Je moet op de groene knop drukken.', english: 'You have to press the green button.',
    explanation: 'Moet takes the infinitive drukken without te. Use drukken op for pressing a button.',
    quote: 'Je moet op de groene knop drukken',
    tokens: ['Je', 'moet', 'op de groene knop', 'drukken'],
    acceptedAnswers: ['Je moet op de groene knop drukken.', 'Op de groene knop moet je drukken.'],
  }),
  item('verb', 'Make it a completed action', {
    id: 'verb-verbouwen-completed-ouders', lessonId: '2026-11-10', topicIds: ['past-tense', 'pronouns-articles', 'daily-life'],
    title: 'My parents have renovated their kitchen.',
    prompt: 'Mijn ouders verbouwen hun keuken. Say this as a completed action.',
    answer: 'Mijn ouders hebben hun keuken verbouwd.',
    dutch: 'Mijn ouders hebben hun keuken verbouwd.', english: 'My parents have renovated their kitchen.',
    explanation: 'Use hebben with verbouwd, without an extra ge-. Hun means their because the kitchen belongs to mijn ouders.',
    quote: 'Mijn ouders hebben hun keuken verbouwd.', adapted: true,
    reference: [
      { label: 'Today', dutch: 'Mijn ouders verbouwen hun keuken.' },
      { label: 'Yesterday', dutch: 'Mijn ouders verbouwden hun keuken.' },
      { label: 'Completed', dutch: 'Mijn ouders hebben hun keuken verbouwd.' },
    ],
  }),
  vocabulary({
    id: 'recall-deken', lessonId: '2026-11-09', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'The blanket', word: 'de deken',
    prompt: 'Say “the blanket”, including the article, then say that the blanket is warm.',
    dutch: 'De deken is warm.', english: 'The blanket is warm.',
    explanation: 'In the Netherlands, use de deken. Het deken is also correct and is common in Belgium.',
    quote: 'Het/de deken = the blanket', adapted: true,
  }),
  item('recall', 'Translate into English', {
    id: 'recall-uitleg', lessonId: '2026-11-09', topicIds: ['conversation', 'pronouns-articles'],
    label: 'Dutch → English', promptLanguage: 'nl', answerLanguage: 'en',
    title: 'Bedankt voor de uitleg.', prompt: 'Translate the sentence into English.',
    answer: 'Thanks for the explanation.',
    dutch: 'Bedankt voor de uitleg.', english: 'Thanks for the explanation.',
    explanation: 'De uitleg is the explanation. Uitleggen is the verb to explain.',
    quote: 'De uitleg = the explanation', adapted: true,
  }),
  vocabulary({
    id: 'recall-hoeveelheid', lessonId: '2026-11-09', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'The amount', word: 'de hoeveelheid',
    prompt: 'Say “the amount”, then “a small amount of water”.',
    dutch: 'een kleine hoeveelheid water', english: 'a small amount of water',
    explanation: 'De hoeveelheid means the amount or quantity. A noun can follow directly: een hoeveelheid water.',
    quote: 'De hoeveelheid = quantity', adapted: true,
  }),
  vocabulary({
    id: 'recall-klacht-klachten', lessonId: '2026-11-09', topicIds: ['conversation', 'pronouns-articles'],
    title: 'The complaint and the complaints', word: 'de klacht / de klachten',
    prompt: 'Give the singular and plural, including the articles.',
    dutch: 'de klacht / de klachten', english: 'the complaint / the complaints',
    explanation: 'The plural adds en: klacht → klachten. Both forms take de.',
    quote: 'De klacht(en) = the complaint(s)', adapted: true,
  }),
  recall({
    id: 'recall-drukken-knop', lessonId: '2026-11-09', topicIds: ['daily-life', 'prepositions'],
    title: 'Press the button', prompt: 'Tell someone to press the button.',
    answer: 'Druk op de knop.',
    dutch: 'Druk op de knop.', english: 'Press the button.',
    explanation: 'Use drukken op for pressing a button. The command uses the stem druk.',
    quote: 'Drukken = to press / push', adapted: true,
  }),
  item('recall', 'Translate into English', {
    id: 'recall-opnieuw-beginnen', lessonId: '2026-11-09', topicIds: ['conversation', 'daily-life'],
    label: 'Dutch → English', promptLanguage: 'nl', answerLanguage: 'en',
    title: 'We beginnen opnieuw.', prompt: 'Translate the sentence into English.',
    answer: 'We are starting again.',
    dutch: 'We beginnen opnieuw.', english: 'We are starting again.',
    explanation: 'Opnieuw means again or anew. Opnieuw beginnen means to start again or start over.',
    quote: 'Opnieuw = all over again', adapted: true,
  }),
  contrast({
    id: 'contrast-verbouwd-verbouwde', lessonId: '2026-11-09', topicIds: ['word-choice', 'daily-life'],
    title: 'Describe a renovated building',
    prompt: 'Say “the renovated building”, then “The building has been renovated”.',
    answer: 'het verbouwde gebouw / Het gebouw is verbouwd.',
    explanation: 'Use verbouwde before the noun in het verbouwde gebouw. After is, use verbouwd.',
    dutch: 'het verbouwde gebouw / Het gebouw is verbouwd.',
    english: 'the renovated building / The building has been renovated.',
    quote: 'Verbouwde … = renovated …', adapted: true,
  }),
  sentence({
    id: 'build-half-hour-dark', lessonId: '2026-11-09', topicIds: ['plans', 'word-order'],
    title: 'In half an hour',
    dutch: 'Over een half uur wordt het donker.', english: 'In half an hour it will get dark.',
    explanation: 'Over een half uur means half an hour from now. With that phrase first, wordt comes before het.',
    quote: 'over een half uur wordt het donker.', adapted: true,
    tokens: ['Over een half uur', 'wordt', 'het', 'donker'],
    acceptedAnswers: ['Over een half uur wordt het donker.', 'Het wordt over een half uur donker.', 'Het wordt donker over een half uur.'],
  }),
  sentence({
    id: 'build-think-it-better', lessonId: '2026-11-09', topicIds: ['conversation', 'word-order', 'preferences'],
    title: 'I think it is better',
    dutch: 'Ik denk dat het beter is.', english: 'I think it is better.',
    explanation: 'Het is beter becomes dat het beter is after ik denk. Is moves to the end of the dat clause.',
    quote: 'Ik denk dat het beter is.',
    tokens: ['Ik', 'denk', 'dat', 'het', 'beter', 'is'],
  }),
  sentence({
    id: 'build-no-need-restart', lessonId: '2026-11-09', topicIds: ['conversation', 'word-order'],
    title: 'No need to start again',
    dutch: 'Je hoeft niet opnieuw te beginnen.', english: 'You do not have to start again.',
    explanation: 'Hoeft niet … te beginnen means starting is unnecessary. Opnieuw means again.',
    quote: 'Hoeven = to need / to have to', adapted: true,
    tokens: ['Je', 'hoeft', 'niet', 'opnieuw', 'te beginnen'],
  }),
  ...verbPair({
    verb: 'onthouden', person: 'ik', lessonId: '2026-11-09', topicIds: ['past-tense', 'daily-life'],
    models: ['Ik onthoud vandaag de nieuwe woorden.', 'Ik onthield gisteren de nieuwe woorden.', 'Ik heb de nieuwe woorden onthouden.'],
    translations: ['I remembered the new words yesterday.', 'I have remembered the new words.'],
    explanations: [
      'The singular past form is onthield. The present form can be ik onthoud or ik onthou.',
      'Use hebben with onthouden: ik heb … onthouden. The participle has no extra ge-.',
    ],
    quote: 'Onthouden = to remember',
  }),
  vocabulary({
    id: 'recall-gebouw', lessonId: '2026-11-05', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'The building', word: 'het gebouw',
    prompt: 'Say “the building”, including the article, then say that the building is new.',
    dutch: 'Het gebouw is nieuw.', english: 'The building is new.',
    explanation: 'Gebouw takes het: het gebouw.',
    quote: 'Het gebouw = the building', adapted: true,
  }),
  vocabulary({
    id: 'recall-kleedkamer', lessonId: '2026-11-05', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'The changing room', word: 'de kleedkamer',
    prompt: 'At the sports hall, ask where the changing room is.',
    dutch: 'Waar is de kleedkamer?', english: 'Where is the changing room?',
    explanation: 'De kleedkamer is the room where you change clothes.',
    quote: 'De kleedkamer = the dressing room', adapted: true,
  }),
  vocabulary({
    id: 'recall-wedstrijd', lessonId: '2026-11-05', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'The match', word: 'de wedstrijd',
    prompt: 'Name a sports match in Dutch, then say that the match starts at eight.',
    dutch: 'De wedstrijd begint om acht uur.', english: 'The match starts at eight.',
    explanation: 'De wedstrijd can mean a match, game or contest, depending on the sport.',
    quote: 'De wedstrijd = the game', adapted: true,
  }),
  vocabulary({
    id: 'recall-voorkant', lessonId: '2026-11-05', topicIds: ['prepositions', 'daily-life', 'pronouns-articles'],
    title: 'The front', word: 'de voorkant',
    prompt: 'Say “the front”, then say that you are standing at the front of the building.',
    dutch: 'Ik sta aan de voorkant van het gebouw.', english: 'I am standing at the front of the building.',
    explanation: 'Aan de voorkant van means at the front of.',
    quote: 'De voorkant = the front', adapted: true,
  }),
  item('recall', 'Translate into English', {
    id: 'recall-leeg-kleedkamer', lessonId: '2026-11-05', topicIds: ['daily-life'],
    label: 'Dutch → English', promptLanguage: 'nl', answerLanguage: 'en',
    title: 'De kleedkamer is leeg.', prompt: 'Translate the sentence into English.',
    answer: 'The changing room is empty.',
    dutch: 'De kleedkamer is leeg.', english: 'The changing room is empty.',
    explanation: 'Leeg means empty.',
    quote: 'Leeg = empty', adapted: true,
  }),
  item('recall', 'Translate into English', {
    id: 'recall-spullen', lessonId: '2026-11-05', topicIds: ['daily-life', 'pronouns-articles'],
    label: 'Dutch → English', promptLanguage: 'nl', answerLanguage: 'en',
    title: 'Waar zijn mijn spullen?', prompt: 'Translate the question into English.',
    answer: 'Where are my things?',
    dutch: 'Waar zijn mijn spullen?', english: 'Where are my things?',
    explanation: 'Spullen means things or belongings. It is plural, so use zijn here.',
    quote: 'De spullen = the stuff', adapted: true,
  }),
  vocabulary({
    id: 'recall-verbouwing', lessonId: '2026-11-05', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'The renovation', word: 'de verbouwing',
    prompt: 'Say “the renovation”, then say that the renovation takes two weeks.',
    dutch: 'De verbouwing duurt twee weken.', english: 'The renovation takes two weeks.',
    explanation: 'De verbouwing refers to work that alters a building or part of it.',
    quote: 'De verbouwing = the renovation', adapted: true,
  }),
  vocabulary({
    id: 'recall-tijdelijk', lessonId: '2026-11-05', topicIds: ['daily-life', 'work'],
    title: 'Temporary', word: 'tijdelijk',
    prompt: 'Say “temporary”, then say “This is a temporary solution”.',
    dutch: 'Dit is een tijdelijke oplossing.', english: 'This is a temporary solution.',
    explanation: 'Before oplossing, the adjective takes an e: een tijdelijke oplossing.',
    quote: 'Tijdelijk = temporary', adapted: true,
  }),
  vocabulary({
    id: 'recall-ergens', lessonId: '2026-11-05', topicIds: ['prepositions', 'daily-life'],
    title: 'Somewhere', word: 'ergens',
    prompt: 'Say “somewhere”, then say that you have put your things somewhere.',
    dutch: 'Ik heb mijn spullen ergens neergezet.', english: 'I have put my things somewhere.',
    explanation: 'Ergens means somewhere, without naming a particular place.',
    quote: 'Ergens = somewhere', adapted: true,
  }),
  item('recall', 'Translate into English', {
    id: 'recall-medestudent', lessonId: '2026-11-05', topicIds: ['conversation', 'word-choice'],
    label: 'Dutch → English', promptLanguage: 'nl', answerLanguage: 'en',
    title: 'Een medestudent', prompt: 'Give the English meaning.',
    answer: 'A fellow student', dutch: 'een medestudent', english: 'A fellow student',
    explanation: 'In medestudent, mede- means fellow.',
    quote: 'Mede- = fellow -', adapted: true,
  }),
  item('recall', 'Translate into English', {
    id: 'recall-verantwoord-choice', lessonId: '2026-11-05', topicIds: ['word-choice', 'work'],
    label: 'Dutch → English', promptLanguage: 'nl', answerLanguage: 'en',
    title: 'Dat is een verantwoorde keuze.', prompt: 'Translate the sentence into English.',
    answer: 'That is a sensible choice.',
    dutch: 'Dat is een verantwoorde keuze.', english: 'That is a sensible choice.',
    explanation: 'Verantwoord describes something sensible or justifiable here. Before keuze, use verantwoorde.',
    quote: 'Verantwoord = safe, justified', adapted: true,
  }),
  vocabulary({
    id: 'recall-verantwoording-afleggen', lessonId: '2026-11-05', topicIds: ['work', 'conversation'],
    title: 'To account for your actions', word: 'verantwoording afleggen',
    prompt: 'Use verantwoording to say that you have to account for your work.',
    dutch: 'Ik moet verantwoording afleggen over mijn werk.', english: 'I have to account for my work.',
    explanation: 'Verantwoording afleggen means explaining or justifying what you have done.',
    quote: 'Verantwoording = accountability', adapted: true,
  }),
  contrast({
    id: 'contrast-verantwoordelijkheid-verantwoordelijk', lessonId: '2026-11-05', topicIds: ['word-choice', 'work'],
    title: 'Responsibility or responsible',
    prompt: 'Say “I have a lot of responsibility” and “I am responsible for the building”.',
    answer: 'Ik heb veel verantwoordelijkheid. / Ik ben verantwoordelijk voor het gebouw.',
    explanation: 'Verantwoordelijkheid is the noun responsibility. Verantwoordelijk voor means responsible for.',
    dutch: 'Ik heb veel verantwoordelijkheid. Ik ben verantwoordelijk voor het gebouw.',
    english: 'I have a lot of responsibility. I am responsible for the building.',
    quote: 'Verantwoordelijkheid = responsibility', adapted: true,
  }),
  contrast({
    id: 'contrast-volgen-volgens', lessonId: '2026-11-05', topicIds: ['word-choice', 'conversation'],
    title: 'Follow or according to',
    prompt: 'Say “I follow the teacher” and “According to the teacher, the room is empty”.',
    answer: 'Ik volg de docent. / Volgens de docent is de kamer leeg.',
    explanation: 'Volgen is an action. Volgens introduces a source of information, such as de docent.',
    dutch: 'Ik volg de docent. Volgens de docent is de kamer leeg.',
    english: 'I follow the teacher. According to the teacher, the room is empty.',
    quote: 'Volgen = to follow', adapted: true,
  }),
  contrast({
    id: 'contrast-nog-still-yet', lessonId: '2026-11-05', topicIds: ['word-choice', 'conversation'],
    title: 'Still or not yet', answerLanguage: 'en',
    prompt: 'Translate “Ik werk nog” and “Ik ben nog niet klaar”.',
    answer: 'I am still working. / I am not ready yet.',
    explanation: 'Nog means still in the first sentence. Nog niet means not yet in the second.',
    dutch: 'Ik werk nog. Ik ben nog niet klaar.', english: 'I am still working. I am not ready yet.',
    quote: 'Nog = yet, still', adapted: true,
  }),
  contrast({
    id: 'contrast-weer-weather-again', lessonId: '2026-11-05', topicIds: ['word-choice', 'daily-life'],
    title: 'Weather or again', answerLanguage: 'en',
    prompt: 'Translate “Het weer is weer slecht”. What does each weer mean?',
    answer: 'The weather is bad again.',
    explanation: 'Het weer means the weather. The second weer means again.',
    dutch: 'Het weer is weer slecht.', english: 'The weather is bad again.',
    quote: 'Het weer is weer slecht.',
  }),
  contrast({
    id: 'contrast-kijken-bekijken', lessonId: '2026-11-05', topicIds: ['word-choice', 'daily-life'],
    title: 'Watch a film or look at a photo',
    prompt: 'Say “watch a film” with kijken and “look at a photo” with bekijken.',
    answer: 'een film kijken / een foto bekijken',
    explanation: 'Een film bekijken is also correct. Bekijken takes its object directly, as in een foto bekijken.',
    dutch: 'Ik kijk een film. Ik bekijk een foto.', english: 'I am watching a film. I am looking at a photo.',
    quote: 'Een film kijken', adapted: true,
  }),
  sentence({
    id: 'build-need-time-let-me-know', lessonId: '2026-11-05', topicIds: ['conversation', 'word-order'],
    title: 'Let me know if you need time',
    dutch: 'Als je tijd nodig hebt, laat het me weten.', english: 'If you need time, let me know.',
    explanation: 'Laat het me weten means let me know. After als, hebt comes at the end of its clause.',
    quote: 'Als je tijd nodig hebt, laat het me weten.', adapted: true,
    tokens: ['Als', 'je', 'tijd', 'nodig hebt', 'laat', 'het', 'me', 'weten'],
    acceptedAnswers: ['Als je tijd nodig hebt, laat het me weten.', 'Laat het me weten als je tijd nodig hebt.'],
  }),
  sentence({
    id: 'build-according-teacher-changing-room', lessonId: '2026-11-05', topicIds: ['conversation', 'word-order', 'daily-life'],
    title: 'Pass on information',
    dutch: 'Volgens de docent is de kleedkamer tijdelijk dicht.',
    english: 'According to the teacher, the changing room is temporarily closed.',
    explanation: 'After the opening phrase Volgens de docent, is comes before de kleedkamer.',
    quote: 'Volgens het / de = according to', adapted: true,
    tokens: ['Volgens de docent', 'is', 'de kleedkamer', 'tijdelijk', 'dicht'],
    acceptedAnswers: [
      'Volgens de docent is de kleedkamer tijdelijk dicht.',
      'De kleedkamer is volgens de docent tijdelijk dicht.',
      'De kleedkamer is tijdelijk dicht volgens de docent.',
    ],
  }),
  ...verbPair({
    verb: 'toevoegen', person: 'ik', lessonId: '2026-11-05', topicIds: ['past-tense', 'separable-verbs', 'daily-life'],
    models: ['Ik voeg vandaag een foto toe.', 'Ik voegde gisteren een foto toe.', 'Ik heb een foto toegevoegd.'],
    translations: ['I added a photo yesterday.', 'I have added a photo.'],
    explanations: [
      'Toevoegen splits in this sentence: ik voegde … toe.',
      'The participle is toegevoegd. Use hebben: ik heb een foto toegevoegd.',
    ],
    quote: 'Toevoegen = to add',
  }),
  ...verbPair({
    verb: 'neerzetten', person: 'wij', lessonId: '2026-11-05', topicIds: ['past-tense', 'separable-verbs', 'daily-life'],
    models: ['Wij zetten vandaag de spullen hier neer.', 'Wij zetten gisteren de spullen hier neer.', 'Wij hebben de spullen hier neergezet.'],
    translations: ['We put the things down here yesterday.', 'We have put the things down here.'],
    explanations: [
      'With wij, zetten is also the past form. Gisteren makes the time clear; with ik, the past form is zette.',
      'The participle is neergezet: wij hebben de spullen hier neergezet.',
    ],
    quote: 'Neerzetten = to place down',
  }),
  item('recall', 'Translate into English', {
    id: 'recall-omroepbericht-station', lessonId: 'notes-2026-11-03',
    topicIds: ['travel', 'conversation'],
    label: 'Dutch → English', promptLanguage: 'nl', answerLanguage: 'en',
    title: 'Omroepbericht op het station', prompt: 'Translate the heading into English.',
    answer: 'An announcement at the station',
    dutch: 'Omroepbericht op het station', english: 'An announcement at the station',
    explanation: 'Het omroepbericht means an announcement over loudspeakers.',
    quote: 'Omroepbericht op het station', adapted: true,
  }),
  vocabulary({
    id: 'recall-nog-een-keer', lessonId: '2026-10-27', topicIds: ['conversation'],
    title: 'One more time', word: 'nog een keer',
    prompt: 'Say “one more time”, then ask someone to say something one more time.',
    dutch: 'Kun je dat nog een keer zeggen?', english: 'Can you say that one more time?',
    explanation: 'Nog een keer means again or one more time.',
    quote: 'Nog een keer = again / one more time', adapted: true,
  }),
  item('recall', 'Translate into English', {
    id: 'recall-vernieuwen', lessonId: '2026-10-27', topicIds: ['word-choice', 'daily-life'],
    label: 'Dutch → English', promptLanguage: 'nl', answerLanguage: 'en',
    title: 'Vernieuwen', prompt: 'Give the English meaning.',
    answer: 'to renew', dutch: 'vernieuwen', english: 'to renew',
    explanation: 'Depending on the object, vernieuwen can also mean to renovate or update.',
    quote: 'Vernieuwen = to renew',
  }),
  item('recall', 'Translate into English', {
    id: 'recall-van-alles', lessonId: '2026-10-27', topicIds: ['conversation', 'daily-life'],
    label: 'Dutch → English', promptLanguage: 'nl', answerLanguage: 'en',
    title: 'Ik doe van alles.', prompt: 'Translate the sentence into English.',
    answer: 'I do all sorts of things.',
    dutch: 'Ik doe van alles.', english: 'I do all sorts of things.',
    explanation: 'Van alles means all sorts of things.',
    quote: 'Ik doe van alles = I do all sorts of things', adapted: true,
  }),
  vocabulary({
    id: 'recall-vroeg-early', lessonId: '2026-10-27', topicIds: ['daily-life', 'plans'],
    title: 'Early', word: 'vroeg', prompt: 'Say “early”, then say that you are early today.',
    dutch: 'Ik ben vandaag vroeg.', english: 'I am early today.',
    explanation: 'Vroeg describes an early time here; laat means late.',
    quote: 'Vroeg = early', adapted: true,
  }),
  vocabulary({
    id: 'recall-rennen', lessonId: '2026-10-27', topicIds: ['daily-life'],
    title: 'To run', word: 'rennen',
    prompt: 'Say “to run”, then say that the children are running outside.',
    dutch: 'De kinderen rennen buiten.', english: 'The children are running outside.',
    explanation: 'Rennen describes running: ik ren, wij rennen.',
    quote: 'Rennen = to run', adapted: true,
  }),
  item('recall', 'Translate into English', {
    id: 'recall-vies-hands', lessonId: '2026-10-27', topicIds: ['daily-life'],
    label: 'Dutch → English', promptLanguage: 'nl', answerLanguage: 'en',
    title: 'Mijn handen zijn vies.', prompt: 'Translate the sentence into English.',
    answer: 'My hands are dirty.',
    dutch: 'Mijn handen zijn vies.', english: 'My hands are dirty.',
    explanation: 'Vies means dirty in this sentence.',
    quote: 'Vies = dirty', adapted: true,
  }),
  vocabulary({
    id: 'recall-bericht', lessonId: '2026-10-27', topicIds: ['conversation', 'pronouns-articles'],
    title: 'The message', word: 'het bericht',
    prompt: 'Say “the message”, including the article, then say “I’ll send you a message”.',
    dutch: 'Ik stuur je een bericht.', english: 'I will send you a message.',
    explanation: 'Bericht takes het. The plural is de berichten.',
    quote: 'Het bericht = the message', adapted: true,
  }),
  item('recall', 'Expand the abbreviation', {
    id: 'recall-zsm-abbreviation', lessonId: '2026-10-27', topicIds: ['conversation', 'plans'],
    label: 'Read an abbreviation', promptLanguage: 'nl', answerLanguage: 'nl',
    title: 'ZSM', prompt: 'Give the full Dutch phrase and its English meaning.',
    answer: 'zo snel mogelijk', dutch: 'zo snel mogelijk', english: 'as soon as possible',
    explanation: 'ZSM is the Dutch equivalent of ASAP. In messages, you may also see zsm or z.s.m.',
    quote: 'ZSM', adapted: true,
  }),
  contrast({
    id: 'contrast-vernieuwen-veranderen', lessonId: '2026-10-27', topicIds: ['word-choice', 'daily-life'],
    title: 'Renew or change',
    prompt: 'What do vernieuwen and veranderen mean? Use each in a sentence.',
    answer: 'vernieuwen = to renew / veranderen = to change',
    explanation: 'Vernieuwen makes something new or up to date. Veranderen means making or becoming different.',
    dutch: 'We vernieuwen de website. Ik verander mijn plannen.',
    english: 'We are updating the website. I am changing my plans.',
    quote: 'Veranderen = to change', adapted: true,
  }),
  contrast({
    id: 'contrast-meest-meeste', lessonId: '2026-10-27', topicIds: ['word-choice', 'pronouns-articles'],
    title: 'The most or most people',
    prompt: 'Say “I read the most” and “Most people read”.',
    answer: 'Ik lees het meest. / De meeste mensen lezen.',
    explanation: 'De meeste comes before the plural noun mensen. For “I read the most”, ik lees het meeste is also correct.',
    dutch: 'Ik lees het meest. De meeste mensen lezen.',
    english: 'I read the most. Most people read.',
    quote: 'Meest(e) = most', adapted: true,
  }),
  sentence({
    id: 'build-explain-chatgpt-practice', lessonId: '2026-10-27', topicIds: ['conversation', 'word-order', 'past-tense'],
    title: 'Explain why',
    dutch: 'Ik denk dat het komt omdat ik met ChatGPT heb gepraat.',
    english: 'I think it is because I talked to ChatGPT.',
    explanation: 'Dat introduces what you think; omdat gives the reason. Both heb gepraat and gepraat heb work at the end.',
    quote: 'Ik denk dat het komt omdat ik met ChatGPT heb gepraat.',
    tokens: ['Ik', 'denk', 'dat', 'het', 'komt', 'omdat', 'ik', 'met ChatGPT', 'heb', 'gepraat'],
    acceptedAnswers: [
      'Ik denk dat het komt omdat ik met ChatGPT heb gepraat.',
      'Ik denk dat het komt omdat ik met ChatGPT gepraat heb.',
    ],
  }),
  sentence({
    id: 'build-answer-in-dutch', lessonId: '2026-10-27', topicIds: ['conversation', 'word-order', 'past-tense'],
    title: 'Reply in Dutch',
    dutch: 'Ik heb in het Nederlands geantwoord.', english: 'I answered in Dutch.',
    explanation: 'In het Nederlands means in Dutch. Antwoorden has the participle geantwoord.',
    quote: 'Ik heb in het Nederlands geantwoord.',
    tokens: ['Ik', 'heb', 'in het Nederlands', 'geantwoord.'],
    acceptedAnswers: ['Ik heb in het Nederlands geantwoord.', 'In het Nederlands heb ik geantwoord.'],
  }),
  ...verbPair({
    verb: 'wassen', person: 'ik', lessonId: '2026-10-27', topicIds: ['past-tense', 'daily-life'],
    models: ['Ik was vandaag mijn handen.', 'Ik waste gisteren mijn handen.', 'Ik heb mijn handen gewassen.'],
    translations: ['I washed my hands yesterday.', 'I have washed my hands.'],
    explanations: [
      'For washing, the past form is waste with ik and wasten with wij.',
      'Wassen has the participle gewassen: ik heb mijn handen gewassen.',
    ],
    quote: 'Wassen = to wash',
  }),
  item('verb', 'Make it a completed action', {
    id: 'verb-veranderen-completed-ik', lessonId: '2026-10-27', topicIds: ['past-tense', 'plans'],
    title: 'I have changed my plans.',
    prompt: 'Ik verander mijn plannen. Say this as a completed action.',
    answer: 'Ik heb mijn plannen veranderd.',
    dutch: 'Ik heb mijn plannen veranderd.', english: 'I have changed my plans.',
    explanation: 'Use hebben when you change something: ik heb mijn plannen veranderd. Veranderd has no extra ge-.',
    quote: 'Veranderen = to change', adapted: true,
    reference: [
      { label: 'Today', dutch: 'Ik verander vandaag mijn plannen.' },
      { label: 'Yesterday', dutch: 'Ik veranderde gisteren mijn plannen.' },
      { label: 'Completed', dutch: 'Ik heb mijn plannen veranderd.' },
    ],
  }),
  ...verbPair({
    verb: 'antwoorden', person: 'wij', lessonId: '2026-10-27', topicIds: ['past-tense', 'conversation'],
    models: ['Wij antwoorden vandaag in het Nederlands.', 'Wij antwoordden gisteren in het Nederlands.', 'Wij hebben in het Nederlands geantwoord.'],
    translations: ['We answered in Dutch yesterday.', 'We have answered in Dutch.'],
    explanations: [
      'With wij, the past form is antwoordden. The double d comes from antwoord + den.',
      'The participle is geantwoord; wij takes hebben.',
    ],
    quote: 'Ik heb in het Nederlands geantwoord.',
  }),
  item('recall', 'Translate into English', {
    id: 'recall-weleens-experience', lessonId: 'notes-2026-10-26',
    topicIds: ['conversation', 'travel', 'word-choice'],
    label: 'Dutch → English', promptLanguage: 'nl', answerLanguage: 'en',
    title: 'Heb je weleens alleen gereisd?',
    prompt: 'Translate the question into English.',
    answer: 'Have you ever travelled alone?',
    explanation: 'Weleens means ever in this question: it asks whether you have had this experience at least once.',
    dutch: 'Heb je weleens alleen gereisd?', english: 'Have you ever travelled alone?',
    quote: 'Heb je weleens alleen gereisd?',
  }),
  item('recall', 'Translate into English', {
    id: 'recall-ooit-experience', lessonId: 'notes-2026-10-26',
    topicIds: ['conversation', 'travel', 'word-choice'],
    label: 'Dutch → English', promptLanguage: 'nl', answerLanguage: 'en',
    title: 'Ben je ooit naar het Van Gogh Museum geweest?',
    prompt: 'Translate the question into English.',
    answer: 'Have you ever been to the Van Gogh Museum?',
    explanation: 'Ooit means ever here. You can also use weleens to ask whether someone has had this experience.',
    dutch: 'Ben je ooit naar het Van Gogh Museum geweest?',
    english: 'Have you ever been to the Van Gogh Museum?',
    quote: 'Ben je ooit naar het Van Gogh museum geweest?', adapted: true,
  }),
  sentence({
    id: 'build-ever-travelled-alone', lessonId: 'notes-2026-10-26',
    topicIds: ['conversation', 'travel', 'past-tense', 'word-order'],
    title: 'Ask about travelling alone',
    prompt: 'Have you ever travelled alone? Use weleens.',
    dutch: 'Heb je weleens alleen gereisd?', english: 'Have you ever travelled alone?',
    explanation: 'Start the question with heb je. The participle gereisd comes at the end.',
    quote: 'Heb je weleens alleen gereisd?',
    tokens: ['Heb', 'je', 'weleens', 'alleen', 'gereisd?'],
  }),
  sentence({
    id: 'build-ever-been-museum', lessonId: 'notes-2026-10-26',
    topicIds: ['conversation', 'travel', 'past-tense', 'word-order'],
    title: 'Ask about a museum visit',
    prompt: 'Have you ever been to the Van Gogh Museum? Use ooit.',
    dutch: 'Ben je ooit naar het Van Gogh Museum geweest?',
    english: 'Have you ever been to the Van Gogh Museum?',
    explanation: 'Use zijn with geweest: ben je … geweest? Naar het introduces the place visited.',
    quote: 'Ben je ooit naar het Van Gogh museum geweest?', adapted: true,
    tokens: ['Ben', 'je', 'ooit', 'naar het Van Gogh Museum', 'geweest?'],
  }),
  item('verb', 'Make it a completed action', {
    id: 'verb-reizen-completed-ik', lessonId: 'notes-2026-10-26',
    topicIds: ['past-tense', 'travel', 'conversation'],
    title: 'I have travelled alone.',
    prompt: 'Ik reis alleen. Say this as a completed experience.',
    answer: 'Ik heb alleen gereisd.',
    explanation: 'Use hebben for the activity here: ik heb gereisd. Reizen can take zijn when movement to a destination is the focus.',
    dutch: 'Ik heb alleen gereisd.', english: 'I have travelled alone.',
    quote: 'Heb je weleens alleen gereisd?', adapted: true,
    reference: [
      { label: 'Today', dutch: 'Ik reis vandaag alleen.' },
      { label: 'Yesterday', dutch: 'Ik reisde gisteren alleen.' },
      { label: 'Completed', dutch: 'Ik heb alleen gereisd.' },
    ],
  }),
  recall({
    id: 'recall-bureau-bureaustoel', lessonId: '2026-10-20', topicIds: ['daily-life', 'work', 'pronouns-articles'],
    title: 'The desk and the desk chair',
    prompt: 'Name both objects in Dutch, including their articles.',
    answer: 'het bureau / de bureaustoel',
    explanation: 'Bureau takes het; bureaustoel takes de, like de stoel.',
    dutch: 'De bureaustoel staat bij het bureau.', english: 'The desk chair is by the desk.',
    quote: 'Het bureau = the desk', adapted: true,
  }),
  vocabulary({
    id: 'recall-stofzuiger', lessonId: '2026-10-20', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'The vacuum cleaner', word: 'de stofzuiger',
    prompt: 'Say “the vacuum cleaner”, then ask where it is.',
    dutch: 'Waar is de stofzuiger?', english: 'Where is the vacuum cleaner?',
    explanation: 'The appliance is de stofzuiger; the verb is stofzuigen.',
    quote: 'De stofzuiger = the vacuum cleaner', adapted: true,
  }),
  vocabulary({
    id: 'recall-zinvol', lessonId: '2026-10-20', topicIds: ['preferences', 'daily-life'],
    title: 'Meaningful', word: 'zinvol',
    prompt: 'Say “meaningful”, then say that you find your work meaningful.',
    dutch: 'Ik vind mijn werk zinvol.', english: 'I find my work meaningful.',
    explanation: 'Zinvol describes something that has a useful purpose or meaning.',
    quote: 'Zinvol = meaningful', adapted: true,
  }),
  vocabulary({
    id: 'recall-leerling', lessonId: '2026-10-20', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'The pupil', word: 'de leerling',
    prompt: 'Name one school pupil in Dutch, then say “The pupils are in the sports hall”.',
    dutch: 'De leerlingen zijn in de gymzaal.', english: 'The pupils are in the sports hall.',
    explanation: 'One pupil is de leerling; the plural is de leerlingen.',
    quote: 'De leerling(en) = the student(s)', adapted: true,
  }),
  recall({
    id: 'recall-jongere-jongeren', lessonId: '2026-10-20', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'A young person and young people',
    prompt: 'Give the singular and plural in Dutch.',
    answer: 'een jongere / jongeren',
    explanation: 'De jongere refers to one young person; de jongeren refers to several.',
    dutch: 'De jongeren sporten samen.', english: 'The young people play sports together.',
    quote: 'De jongere(n) = the young people', adapted: true,
  }),
  vocabulary({
    id: 'recall-gymzaal', lessonId: '2026-10-20', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'The sports hall', word: 'de gymzaal',
    prompt: 'Name the room where pupils have PE, including the article.',
    dutch: 'De gymzaal is groot.', english: 'The sports hall is large.',
    explanation: 'De gymzaal is an indoor hall used for PE and sports.',
    quote: 'De gymzaal = the gym ‘’room’’', adapted: true,
  }),
  vocabulary({
    id: 'recall-touw', lessonId: '2026-10-20', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'The rope', word: 'het touw',
    prompt: 'Say “the rope”, then say that the rope is long.',
    dutch: 'Het touw is lang.', english: 'The rope is long.',
    explanation: 'Touw takes het: het touw.',
    quote: 'Het touw = the rope', adapted: true,
  }),
  vocabulary({
    id: 'recall-recyclebaar', lessonId: '2026-10-20', topicIds: ['daily-life'],
    title: 'Recyclable', word: 'recyclebaar',
    prompt: 'Say “recyclable”, then say “This waste is recyclable”.',
    dutch: 'Dit afval is recyclebaar.', english: 'This waste is recyclable.',
    explanation: 'Recyclebaar describes material that can be recycled.',
    quote: 'Recyclebaar = recyclable', adapted: true,
  }),
  vocabulary({
    id: 'recall-verminderen', lessonId: '2026-10-20', topicIds: ['daily-life'],
    title: 'To reduce', word: 'verminderen',
    prompt: 'Say “to reduce”, then say that you want to reduce the amount of waste.',
    dutch: 'Ik wil de hoeveelheid afval verminderen.', english: 'I want to reduce the amount of waste.',
    explanation: 'Verminderen means to make something smaller or less.',
    quote: 'To reduce = verminderen', adapted: true,
  }),
  vocabulary({
    id: 'recall-thermometer', lessonId: '2026-10-20', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'The thermometer', word: 'de thermometer',
    prompt: 'Say “the thermometer”, including the article, then ask where it is.',
    dutch: 'Waar is de thermometer?', english: 'Where is the thermometer?',
    explanation: 'Thermometer takes de: de thermometer.',
    quote: 'De thermometer = the thermometer', adapted: true,
  }),
  vocabulary({
    id: 'recall-schaar', lessonId: '2026-10-20', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'The scissors', word: 'de schaar',
    prompt: 'Say “the scissors”, then ask “Do you have a pair of scissors?”',
    dutch: 'Heb je een schaar?', english: 'Do you have a pair of scissors?',
    explanation: 'Dutch uses a singular noun: een schaar is a pair of scissors.',
    quote: 'De schaar = the scissors', adapted: true,
  }),
  vocabulary({
    id: 'recall-plank-shelf', lessonId: '2026-10-20', topicIds: ['daily-life', 'prepositions', 'pronouns-articles'],
    title: 'The shelf', word: 'de plank',
    prompt: 'Say “the shelf”, then say that the book is on the shelf.',
    dutch: 'Het boek ligt op de plank.', english: 'The book is on the shelf.',
    explanation: 'A shelf is de plank; op de plank means on the shelf.',
    quote: 'De plank = the shelve', adapted: true,
  }),
  recall({
    id: 'recall-ehbo', lessonId: '2026-10-20', topicIds: ['daily-life'],
    title: 'First aid',
    prompt: 'Give the Dutch abbreviation and the words it stands for.',
    answer: 'EHBO · eerste hulp bij ongelukken',
    explanation: 'EHBO is the Dutch abbreviation for first aid.',
    dutch: 'Ik volg een EHBO-cursus.', english: 'I am taking a first-aid course.',
    quote: 'EHBO = Eerste Hulp Bij Ongelukken', adapted: true,
  }),
  contrast({
    id: 'contrast-boven-beneden', lessonId: '2026-10-20', topicIds: ['prepositions', 'daily-life', 'word-choice'],
    title: 'Upstairs or downstairs',
    prompt: 'Say “The desk is upstairs” and “The vacuum cleaner is downstairs”.',
    answer: 'Het bureau staat boven. / De stofzuiger staat beneden.',
    explanation: 'Inside a house, boven can mean upstairs and beneden can mean downstairs.',
    dutch: 'Het bureau staat boven en de stofzuiger staat beneden.',
    english: 'The desk is upstairs and the vacuum cleaner is downstairs.',
    quote: 'Boven = upstairs\u000bBeneden = downstairs', adapted: true,
  }),
  contrast({
    id: 'contrast-gooien-weggooien', lessonId: '2026-10-20', topicIds: ['daily-life', 'word-choice', 'separable-verbs'],
    title: 'Throw or throw away',
    prompt: 'Say “I throw the ball” and “I throw the rubbish away”. What does weg add?',
    answer: 'Ik gooi de bal. / Ik gooi het afval weg.',
    explanation: 'Weggooien means to discard something. In ik gooi het afval weg, weg moves to the end.',
    dutch: 'Ik gooi het afval weg.', english: 'I throw the rubbish away.',
    quote: 'Weggooien = to throw away\u000bGooien = to throw', adapted: true,
  }),
  contrast({
    id: 'contrast-scheiden-sorteren', lessonId: '2026-10-20', topicIds: ['daily-life', 'word-choice'],
    title: 'Separate or sort',
    prompt: 'What do scheiden and sorteren mean? Use each in a sentence.',
    answer: 'scheiden = to separate / sorteren = to sort',
    explanation: 'Scheiden focuses on keeping things apart; sorteren groups things by type. Both can describe sorting waste.',
    dutch: 'Ik scheid het afval. Ik sorteer de boeken op kleur.',
    english: 'I separate the waste. I sort the books by colour.',
    quote: 'Scheiden = to separate \u000bSorteren = to sort', adapted: true,
  }),
  contrast({
    id: 'contrast-verband-pleister', lessonId: '2026-10-20', topicIds: ['daily-life', 'word-choice', 'pronouns-articles'],
    title: 'A bandage or an adhesive plaster',
    prompt: 'Name a roll of bandage and an adhesive plaster in Dutch.',
    answer: 'een rol verband / een pleister',
    explanation: 'Het verband is a dressing or bandage. De pleister is an adhesive dressing, so it is a type of verband.',
    dutch: 'Ik heb een rol verband en een pleister.',
    english: 'I have a roll of bandage and an adhesive plaster.',
    quote: 'Het verband = the bandage \u000bDe pleister = the plaster', adapted: true,
  }),
  sentence({
    id: 'build-sport-at-school', lessonId: '2026-10-20', topicIds: ['preferences', 'daily-life', 'word-order'],
    title: 'Sport at school',
    dutch: 'Ik vind sport op school soms leuk en soms niet.',
    english: 'Sometimes I enjoy sport at school and sometimes I don’t.',
    explanation: 'Ik vind … leuk expresses that you enjoy something; soms means sometimes.',
    quote: 'Ik vind sport op school soms leuk en soms niet.',
    tokens: ['Ik', 'vind', 'sport', 'op school', 'soms leuk', 'en soms niet.'],
    acceptedAnswers: [
      'Ik vind sport op school soms leuk en soms niet.',
      'Op school vind ik sport soms leuk en soms niet.',
    ],
  }),
  sentence({
    id: 'build-als-cleaning', lessonId: '2026-10-20', topicIds: ['daily-life', 'word-order', 'separable-verbs'],
    title: 'If you don’t clean',
    dutch: 'Als je niet schoonmaakt, dan heb je veel afval.',
    english: 'If you don’t clean, you have a lot of rubbish.',
    explanation: 'After als, schoonmaakt comes at the end of its clause. The next clause starts dan heb je.',
    quote: 'Als je niet schoonmaakt, dan heb je veel afval.',
    tokens: ['Als', 'je', 'niet', 'schoonmaakt,', 'dan', 'heb', 'je', 'veel afval.'],
  }),
  sentence({
    id: 'build-reduce-waste-purpose', lessonId: '2026-10-20', topicIds: ['daily-life', 'word-order'],
    title: 'Reduce waste',
    dutch: 'Om afval te verminderen, moet je recyclebaar afval scheiden.',
    english: 'To reduce waste, you must separate recyclable waste.',
    explanation: 'Om … te introduces the purpose. After this opening phrase, the main clause begins moet je.',
    quote: 'Om afval te verminderen, moet je recyclebaar afval scheiden.',
    tokens: ['Om', 'afval', 'te verminderen,', 'moet', 'je', 'recyclebaar afval', 'scheiden.'],
    acceptedAnswers: [
      'Om afval te verminderen, moet je recyclebaar afval scheiden.',
      'Je moet recyclebaar afval scheiden om afval te verminderen.',
    ],
  }),
  sentence({
    id: 'build-het-scheiden-van-afval', lessonId: '2026-10-20', topicIds: ['daily-life', 'word-order', 'pronouns-articles'],
    title: 'Separating waste',
    prompt: 'Name the activity “separating waste”, beginning with het.',
    dutch: 'Het scheiden van afval.', english: 'Separating waste.',
    explanation: 'Afval scheiden names an action. Het scheiden van afval names that activity as a noun phrase.',
    quote: 'Het scheiden van afval.',
    tokens: ['Het', 'scheiden', 'van', 'afval.'],
  }),
  sentence({
    id: 'build-scissors-rope-purpose', lessonId: '2026-10-20', topicIds: ['daily-life', 'word-order', 'separable-verbs'],
    title: 'Use scissors',
    dutch: 'Ik gebruik de schaar om het touw door te knippen.',
    english: 'I use the scissors to cut through the rope.',
    explanation: 'Doorknippen separates around te: door te knippen.',
    quote: 'De schaar = the scissors', adapted: true,
    tokens: ['Ik', 'gebruik', 'de schaar', 'om', 'het touw', 'door te knippen.'],
    acceptedAnswers: [
      'Ik gebruik de schaar om het touw door te knippen.',
      'Om het touw door te knippen gebruik ik de schaar.',
    ],
  }),
  ...verbPair({
    verb: 'klimmen', person: 'ik', lessonId: '2026-10-20',
    topicIds: ['past-tense', 'daily-life', 'prepositions'],
    models: ['Ik klim vandaag naar boven.', 'Ik klom gisteren naar boven.', 'Ik ben naar boven geklommen.'],
    translations: ['I climbed up yesterday.', 'I have climbed up.'],
    explanations: [
      'Klimmen becomes klom with ik in the past. With wij, the past form is klommen.',
      'Use zijn here because naar boven describes movement to another place: ik ben naar boven geklommen.',
    ],
    quote: 'Klimmen = to climb',
  }),
  ...verbPair({
    verb: 'springen', person: 'wij', lessonId: '2026-10-20',
    topicIds: ['past-tense', 'daily-life'],
    models: ['Wij springen vandaag tien keer.', 'Wij sprongen gisteren tien keer.', 'Wij hebben tien keer gesprongen.'],
    translations: ['We jumped ten times yesterday.', 'We have jumped ten times.'],
    explanations: [
      'With wij, the past form is sprongen. With ik, it is sprong.',
      'Use hebben for the repeated activity here. Springen can take zijn when movement to another place is the focus.',
    ],
    quote: 'Springen = to jump',
  }),
  vocabulary({
    id: 'recall-op-bezoek', lessonId: 'notes-2026-10-19', topicIds: ['plans', 'conversation', 'prepositions'],
    title: 'To visit someone', word: 'op bezoek gaan',
    prompt: 'Use op bezoek to say that you are going to visit her.',
    dutch: 'Ik ga bij haar op bezoek.', english: 'I am going to visit her.',
    explanation: 'Bij tells you who you are visiting: bij haar op bezoek gaan.',
    quote: 'Op bezoek = to visit', adapted: true,
  }),
  vocabulary({
    id: 'recall-horen', lessonId: 'notes-2026-10-19', topicIds: ['conversation'],
    title: 'To hear', word: 'horen', prompt: 'Say “to hear”, then “I can’t hear you”.',
    dutch: 'Ik hoor je niet.', english: 'I cannot hear you.',
    explanation: 'Ik hoor je niet is a natural way to say you cannot hear someone.',
    quote: 'Horen = to hear', adapted: true,
  }),
  vocabulary({
    id: 'recall-reden', lessonId: 'notes-2026-10-19', topicIds: ['conversation', 'pronouns-articles'],
    title: 'The reason', word: 'de reden', prompt: 'Say “the reason”, then ask “What is the reason?”',
    dutch: 'Wat is de reden?', english: 'What is the reason?',
    explanation: 'Reden is a de-word: de reden.',
    quote: 'De reden = the reason', adapted: true,
  }),
  vocabulary({
    id: 'recall-hulp', lessonId: 'notes-2026-10-19', topicIds: ['conversation', 'daily-life'],
    title: 'Help', word: 'de hulp',
    prompt: 'Give the Dutch noun for “help”, including its article. Then say that you need help.',
    dutch: 'Ik heb hulp nodig.', english: 'I need help.',
    explanation: 'In ik heb hulp nodig, hulp is used without an article.',
    quote: 'De hulp = the help', adapted: true,
  }),
  vocabulary({
    id: 'recall-recept-prescription', lessonId: 'notes-2026-10-19', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'The prescription', word: 'het recept',
    prompt: 'At the pharmacy, how do you say “the prescription”? Then say that you have a prescription.',
    dutch: 'Ik heb een recept.', english: 'I have a prescription.',
    explanation: 'In a pharmacy, het recept means the prescription. In cooking, it means the recipe.',
    quote: 'Roos geeft het recept aan apotheker.', adapted: true,
  }),
  vocabulary({
    id: 'recall-apotheker', lessonId: 'notes-2026-10-19', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'The pharmacist', word: 'de apotheker',
    prompt: 'Say “the pharmacist”, including the article. Then say that the pharmacist gives you the medicine.',
    dutch: 'De apotheker geeft mij het medicijn.', english: 'The pharmacist gives me the medicine.',
    explanation: 'De apotheker is the person; de apotheek is the pharmacy.',
    quote: 'De apotheker geeft het medicijn aan de cliënt.', adapted: true,
  }),
  contrast({
    id: 'contrast-zijn-z-n', lessonId: 'notes-2026-10-19', topicIds: ['pronouns-articles', 'conversation'],
    title: 'Z’n or zijn', prompt: 'In “Z’n afspraak is morgen”, what does z’n stand for? Say the sentence with the full form.',
    answer: 'Zijn afspraak is morgen.',
    explanation: 'Z’n is the unstressed form of the possessive zijn, meaning his here.',
    dutch: 'Zijn afspraak is morgen.', english: 'His appointment is tomorrow.',
    quote: 'Z’n = Zijn', adapted: true,
  }),
  contrast({
    id: 'contrast-hem-m', lessonId: 'notes-2026-10-19', topicIds: ['pronouns-articles', 'conversation'],
    title: '’m or hem', prompt: 'In “Ik hoor ’m”, what does ’m stand for? Say the full sentence and its meaning.',
    answer: 'Ik hoor hem. · I hear him.',
    explanation: '’m is the unstressed form of hem. Here, hem refers to the person you hear.',
    dutch: 'Ik hoor hem.', english: 'I hear him.',
    quote: '‘M = hem', adapted: true,
  }),
  contrast({
    id: 'contrast-kwart-voor-over-vier', lessonId: 'notes-2026-10-19', topicIds: ['plans', 'word-choice'],
    title: 'A quarter to or past four', prompt: 'Say 15:45 and 16:15 in words, using kwart. What changes?',
    answer: 'kwart voor vier / kwart over vier',
    explanation: 'Voor means before the next hour; over means past the hour. Kwart voor vier is 3:45.',
    dutch: 'Ik kom om kwart voor vier.', english: 'I will come at a quarter to four.',
    quote: 'om kwart voor vier', adapted: true,
  }),
  contrast({
    id: 'contrast-recept-medicijn', lessonId: 'notes-2026-10-19', topicIds: ['daily-life', 'word-choice', 'pronouns-articles'],
    title: 'Prescription or medicine', prompt: 'What is the difference between het recept and het medicijn at a pharmacy?',
    answer: 'het recept = the prescription / het medicijn = the medicine',
    explanation: 'The prescription tells the pharmacist which medicine was prescribed.',
    dutch: 'Ik geef het recept aan de apotheker en krijg het medicijn.',
    english: 'I give the prescription to the pharmacist and receive the medicine.',
    quote: 'De apotheker geeft het medicijn aan de cliënt.', adapted: true,
  }),
  sentence({
    id: 'build-cancel-sick', lessonId: 'notes-2026-10-19', topicIds: ['plans', 'conversation', 'word-order'],
    title: 'Cancel because you are ill',
    dutch: 'Ik kan morgen niet komen, want ik ben ziek.', english: 'I cannot come tomorrow because I am ill.',
    prompt: 'I cannot come tomorrow because I am ill. Use want.',
    explanation: 'After want, the subject ik comes before ben.',
    quote: 'Ik kan morgen niet komen want ik ben ziek.', adapted: true,
    tokens: ['Ik', 'kan', 'morgen', 'niet komen,', 'want', 'ik ben ziek.'],
    acceptedAnswers: ['Ik kan morgen niet komen, want ik ben ziek.', 'Morgen kan ik niet komen, want ik ben ziek.'],
  }),
  sentence({
    id: 'build-visit-thursday', lessonId: 'notes-2026-10-19', topicIds: ['plans', 'conversation', 'word-order'],
    title: 'Arrange a visit',
    dutch: 'Misschien kan ik u op donderdag om kwart voor vier bezoeken.',
    english: 'Perhaps I can visit you on Thursday at 3:45 p.m.',
    prompt: 'Perhaps I can visit you on Thursday at 3:45 p.m. Use u.',
    explanation: 'Kwart voor vier means a quarter to four. U is the formal form of you.',
    quote: 'Misschien kan ik u op donderdag om kwart voor vier bezoeken.',
    tokens: ['Misschien', 'kan', 'ik u', 'op donderdag', 'om kwart voor vier', 'bezoeken.'],
    acceptedAnswers: [
      'Misschien kan ik u op donderdag om kwart voor vier bezoeken.',
      'Op donderdag kan ik u misschien om kwart voor vier bezoeken.',
    ],
  }),
  sentence({
    id: 'build-ask-arrival-time', lessonId: 'notes-2026-10-19', topicIds: ['plans', 'conversation', 'travel'],
    title: 'Ask when someone will arrive', dutch: 'Hoe laat kom je hier?', english: 'What time will you be here?',
    explanation: 'Hoe laat asks for a clock time.', quote: 'Hoe laat kom je hier?',
    tokens: ['Hoe laat', 'kom', 'je', 'hier?'],
  }),
  sentence({
    id: 'build-train-delay', lessonId: 'notes-2026-10-19', topicIds: ['travel', 'conversation', 'word-order'],
    title: 'Explain a delay',
    dutch: 'Ik ben vandaag later, want de trein had vertraging.',
    english: 'I will be later today because the train was delayed.',
    prompt: 'I will be later today because the train was delayed. Use want.',
    explanation: 'De trein had vertraging means the train was delayed.',
    quote: 'Ik ben vandaag later, want de trein had een vertraging.', adapted: true,
    tokens: ['Ik', 'ben', 'vandaag', 'later,', 'want', 'de trein had vertraging.'],
    acceptedAnswers: ['Ik ben vandaag later, want de trein had vertraging.', 'Vandaag ben ik later, want de trein had vertraging.'],
  }),
  sentence({
    id: 'build-arrive-work', lessonId: 'notes-2026-10-19', topicIds: ['work', 'travel', 'separable-verbs', 'word-order'],
    title: 'Give your arrival time',
    dutch: 'Ik kom om twaalf uur op het werk aan.', english: 'I will arrive at work at twelve.',
    explanation: 'Aankomen separates into kom … aan. Op het werk means at work.',
    quote: 'Ik kom om 12 uur op werk aan.', adapted: true,
    tokens: ['Ik', 'kom', 'om twaalf uur', 'op het werk', 'aan.'],
    acceptedAnswers: [
      'Ik kom om twaalf uur op het werk aan.',
      'Om twaalf uur kom ik op het werk aan.',
      'Ik kom op het werk om twaalf uur aan.',
      'Op het werk kom ik om twaalf uur aan.',
    ],
  }),
  sentence({
    id: 'build-give-prescription', lessonId: 'notes-2026-10-19', topicIds: ['daily-life', 'word-order', 'pronouns-articles'],
    title: 'At the pharmacy',
    dutch: 'Roos geeft het recept aan de apotheker.', english: 'Roos gives the prescription to the pharmacist.',
    explanation: 'Aan introduces the person who receives the prescription.',
    quote: 'Roos geeft het recept aan apotheker.', adapted: true,
    tokens: ['Roos', 'geeft', 'het recept', 'aan de apotheker.'],
    acceptedAnswers: ['Roos geeft het recept aan de apotheker.', 'Roos geeft aan de apotheker het recept.'],
  }),
  ...verbPair({
    verb: 'aankomen', person: 'ik', lessonId: 'notes-2026-10-19', topicIds: ['travel', 'work', 'past-tense', 'separable-verbs'],
    quote: 'To arrive = aankomen',
    models: [
      'Ik kom vandaag om twaalf uur op het werk aan.',
      'Ik kwam gisteren om twaalf uur op het werk aan.',
      'Ik ben om twaalf uur op het werk aangekomen.',
    ],
    translations: ['I arrived at work at twelve yesterday.', 'I arrived at work at twelve.'],
    explanations: [
      'Aankomen separates in the simple past: kwam … aan.',
      'Use zijn: ik ben … aangekomen. Aan joins the participle gekomen.',
    ],
  }),
];

const earlierPracticeItems: PracticeItem[] = [
  sentence({
    id: 'build-ask-name', lessonId: 'opening-notes', topicIds: ['conversation', 'word-order'],
    title: 'Ask someone’s name', dutch: 'Hoe heet jij?', english: 'What is your name?',
    explanation: 'Hoe asks “how”; heten is the Dutch verb used for someone’s name.',
    quote: 'Hoe heet jij?', tokens: ['Hoe', 'heet', 'jij?'],
  }),
  sentence({
    id: 'build-ask-country', lessonId: 'opening-notes', topicIds: ['conversation', 'prepositions'],
    title: 'Ask where someone is from', dutch: 'Uit welk land kom je?', english: 'Which country are you from?',
    explanation: 'Uit introduces the country someone comes from.',
    quote: 'Uit welk land kom je?', tokens: ['Uit welk land', 'kom', 'je?'],
  }),
  vocabulary({
    id: 'recall-language', lessonId: 'opening-notes', topicIds: ['conversation', 'pronouns-articles'],
    title: 'The language', word: 'de taal', dutch: 'Welke taal spreek je?', english: 'What language do you speak?',
    explanation: 'Taal is a de-word. Welke taal asks which language someone speaks.',
    quote: 'Welke taal spreek je?',
  }),
  contrast({
    id: 'contrast-jij-u', lessonId: '2026-07-07', topicIds: ['conversation', 'pronouns-articles'],
    title: 'Addressing someone', prompt: 'Ask a friend their name. Then ask the same question using the formal form u.',
    answer: 'Hoe heet jij? / Hoe heet u?', explanation: 'Jij is informal. U is a polite or formal way to address someone; follow the situation and the person’s preference.',
    dutch: 'Hoe heet u?', english: 'What is your name? (formal)', quote: 'Wanneer zeg je u/jij', adapted: true,
  }),
  sentence({
    id: 'build-work-from-home', lessonId: '2026-07-10', topicIds: ['work', 'prepositions'],
    title: 'Working from home', dutch: 'Ik werk vanuit huis.', english: 'I work from home.',
    explanation: 'Vanuit huis describes working from home.', quote: 'Ik werk vanuit huis',
    tokens: ['Ik', 'werk', 'vanuit huis.'], acceptedAnswers: ['Ik werk vanuit huis.', 'Vanuit huis werk ik.'],
  }),
  vocabulary({
    id: 'recall-handig', lessonId: '2026-07-10', topicIds: ['daily-life', 'conversation'],
    title: 'Handy or useful', word: 'handig', dutch: 'Dit is handig.', english: 'This is useful.',
    explanation: 'Handig can describe something practical or useful.', quote: 'Dit is handig',
  }),
  contrast({
    id: 'contrast-niemand-niets', lessonId: '2026-07-10', topicIds: ['word-choice', 'pronouns-articles'],
    title: 'Nobody or nothing', prompt: 'Say “Nobody is home”, then “There is nothing”. Which word refers to people?',
    answer: 'Niemand is thuis. / Er is niets.', explanation: 'Niemand means nobody. Niets and niks mean nothing.',
    dutch: 'Niemand is thuis.', english: 'Nobody is home.', quote: 'Niemand = no one', adapted: true,
  }),
  sentence({
    id: 'build-what-means-that', lessonId: '2026-07-10', topicIds: ['conversation', 'word-choice'],
    title: 'Ask about meaning', dutch: 'Wat betekent dat?', english: 'What does that mean?',
    explanation: 'Betekent is the form used with dat in this question.', quote: 'Wat betekent dat?', tokens: ['Wat', 'betekent', 'dat?'],
  }),
  vocabulary({
    id: 'recall-waarheid', lessonId: '2026-07-17', topicIds: ['pronouns-articles', 'conversation'],
    title: 'The truth', word: 'de waarheid', dutch: 'Dat is de waarheid.', english: 'That is the truth.',
    explanation: 'Keep de with waarheid.', quote: 'De waarheid = the truth', adapted: true,
  }),
  vocabulary({
    id: 'recall-gebied', lessonId: '2026-07-17', topicIds: ['pronouns-articles', 'prepositions'],
    title: 'The area', word: 'het gebied', dutch: 'Ik ken dit gebied.', english: 'I know this area.',
    explanation: 'Gebied is a het-word, so “this area” is dit gebied.', quote: 'Het gebied = the area', adapted: true,
  }),
  contrast({
    id: 'contrast-deze-dit', lessonId: '2026-07-17', topicIds: ['pronouns-articles', 'word-choice'],
    title: 'This car, this house', prompt: 'Point to something nearby: say “this car” and “this house”.',
    answer: 'deze auto / dit huis', explanation: 'Use deze with a singular de-word, and dit with a singular het-word.',
    dutch: 'Deze auto staat bij dit huis.', english: 'This car is by this house.',
    quote: 'De → die(far) / deze (close)', adapted: true,
  }),
  contrast({
    id: 'contrast-die-dat', lessonId: '2026-07-17', topicIds: ['pronouns-articles', 'word-choice'],
    title: 'That car, that house', prompt: 'Point to something further away: say “that car” and “that house”.',
    answer: 'die auto / dat huis', explanation: 'Use die with a singular de-word, and dat with a singular het-word.',
    dutch: 'Die auto staat bij dat huis.', english: 'That car is by that house.',
    quote: 'Het → dit (close) / dat (far)', adapted: true,
  }),
  sentence({
    id: 'build-need-car', lessonId: '2026-07-20', topicIds: ['daily-life', 'travel', 'word-order'],
    title: 'Say what you need', dutch: 'Ik heb een auto nodig.', english: 'I need a car.',
    explanation: 'Dutch uses hebben with nodig: ik heb … nodig.', quote: 'Ik heb een auto nodig',
    tokens: ['Ik', 'heb', 'een auto', 'nodig.'], acceptedAnswers: ['Ik heb een auto nodig.', 'Een auto heb ik nodig.'],
  }),
  vocabulary({
    id: 'recall-uitnodigen', lessonId: '2026-07-20', topicIds: ['plans', 'separable-verbs'],
    title: 'To invite', word: 'uitnodigen', dutch: 'Ik nodig je uit.', english: 'I invite you.',
    explanation: 'Uitnodigen separates into nodig … uit in this statement.', quote: 'To invite = uitnodigen', adapted: true,
  }),
  sentence({
    id: 'build-invite-dinner', lessonId: '2026-07-20', topicIds: ['plans', 'conversation', 'word-order'],
    title: 'Invite someone for dinner', dutch: 'Ik wil je uitnodigen om zaterdag bij ons te komen eten.', english: 'I want to invite you to come and eat at our place on Saturday.',
    explanation: 'Om … te introduces what you are inviting the person to do.',
    quote: 'Daarom wil ik je uitnodigen om komende zaterdag bij ons te komen eten', adapted: true,
    tokens: ['Ik wil', 'je uitnodigen', 'om', 'zaterdag', 'bij ons', 'te komen eten.'],
    acceptedAnswers: ['Ik wil je uitnodigen om zaterdag bij ons te komen eten.', 'Ik wil je uitnodigen om bij ons zaterdag te komen eten.'],
  }),
  vocabulary({
    id: 'recall-boodschappen', lessonId: '2026-07-21', topicIds: ['shopping', 'daily-life'],
    title: 'Groceries', word: 'de boodschappen', dutch: 'Ik doe boodschappen.', english: 'I am doing the grocery shopping.',
    explanation: 'Boodschappen doen is the everyday expression for grocery shopping.', quote: 'Boodschappen = groceries', adapted: true,
  }),
  sentence({
    id: 'build-depends-buy', lessonId: '2026-07-21', topicIds: ['shopping', 'word-order', 'conversation'],
    title: 'It depends', dutch: 'Het hangt ervan af wat ik wil kopen.', english: 'It depends on what I want to buy.',
    explanation: 'Het hangt ervan af is a complete expression. Wat introduces the thing it depends on.',
    quote: 'Het hangt ervan af wat ik wil kopen',
    tokens: ['Het hangt', 'ervan af', 'wat ik', 'wil kopen.'],
  }),
  vocabulary({
    id: 'recall-buurt', lessonId: '2026-07-21', topicIds: ['daily-life', 'prepositions'],
    title: 'The neighbourhood', word: 'de buurt', dutch: 'Ik woon in deze buurt.', english: 'I live in this neighbourhood.',
    explanation: 'Keep de with buurt. In deze buurt means in this neighbourhood.', quote: 'Buurt = neighbourhood', adapted: true,
  }),
  sentence({
    id: 'build-time-for-myself', lessonId: '2026-07-21', topicIds: ['daily-life', 'word-order'],
    title: 'Time for yourself', dutch: 'Ik heb tijd voor mezelf nodig.', english: 'I need time for myself.',
    explanation: 'Tijd voor mezelf names what you need; nodig belongs with heb.',
    quote: 'Ik heb tijd voor mezelf nodig', tokens: ['Ik', 'heb', 'tijd voor mezelf', 'nodig.'],
    acceptedAnswers: ['Ik heb tijd voor mezelf nodig.', 'Tijd voor mezelf heb ik nodig.'],
  }),
  vocabulary({
    id: 'recall-repeat-question', lessonId: '2026-07-24', topicIds: ['conversation'],
    title: 'Can you repeat your question?', word: 'Kun je je vraag herhalen?', dutch: 'Kun je je vraag herhalen?', english: 'Can you repeat your question?',
    explanation: 'The first je means you; the second je means your.', quote: 'Kun je je vraag herhalen',
  }),
  sentence({
    id: 'build-pay-card', lessonId: '2026-07-24', topicIds: ['shopping', 'conversation'],
    title: 'Pay by card', dutch: 'Ik wil pinnen, alsjeblieft.', english: 'I would like to pay by card, please.',
    explanation: 'Pinnen means paying by card in this situation.', quote: 'Ik wil pinnen, alsjeblieft.',
    tokens: ['Ik', 'wil', 'pinnen,', 'alsjeblieft.'], acceptedAnswers: ['Ik wil pinnen, alsjeblieft.', 'Alsjeblieft, ik wil pinnen.'],
  }),
  sentence({
    id: 'build-pay-cash', lessonId: '2026-07-24', topicIds: ['shopping', 'conversation'],
    title: 'Pay cash', dutch: 'Ik wil contant betalen, alsjeblieft.', english: 'I would like to pay cash, please.',
    explanation: 'Contant betalen means paying with cash.', quote: 'Ik wil contant betalen, alsjeblieft.',
    tokens: ['Ik', 'wil', 'contant betalen,', 'alsjeblieft.'],
    acceptedAnswers: ['Ik wil contant betalen, alsjeblieft.', 'Alsjeblieft, ik wil contant betalen.'],
  }),
  contrast({
    id: 'contrast-want-omdat', lessonId: '2026-07-24', topicIds: ['word-order', 'word-choice'],
    title: 'Giving a reason', prompt: 'Say “I want to walk because I like walking” with want, then with omdat. What changes?',
    answer: 'Ik wil lopen, want ik loop graag. / Ik wil lopen, omdat ik graag loop.',
    explanation: 'After want, the clause keeps ik loop. After omdat, the single finite verb loop goes at the end.',
    dutch: 'Ik wil lopen, omdat ik graag loop.', english: 'I want to walk because I like walking.',
    quote: 'Dat weet ik niet, omdat ik dat niet gedaan heb / Dat weet ik niet, omdat ik dat niet heb gedaan.', adapted: true,
  }),
  vocabulary({
    id: 'recall-meenemen', lessonId: '2026-07-24', topicIds: ['shopping', 'separable-verbs', 'word-choice'],
    title: 'To take with you', word: 'meenemen', dutch: 'Ik wil het meenemen.', english: 'I want to take it with me.',
    explanation: 'After wil, meenemen stays together. Compare: Ik neem het mee.', quote: 'Ik wil het meenemen',
  }),
  vocabulary({
    id: 'recall-ready', lessonId: '2026-07-28', topicIds: ['conversation', 'plans'],
    title: 'Are you ready?', word: 'Ben je er klaar voor?', dutch: 'Ben je er klaar voor?', english: 'Are you ready?',
    explanation: 'Learn er klaar voor zijn as an expression for being ready.', quote: 'Ben je er klaar voor?',
  }),
  sentence({
    id: 'build-by-bike', lessonId: '2026-07-28', topicIds: ['travel', 'prepositions'],
    title: 'Going by bike', dutch: 'Ik ga met de fiets.', english: 'I go by bike.',
    explanation: 'Met de fiets describes the means of transport.', quote: 'Ik ga met de fiets',
    tokens: ['Ik', 'ga', 'met de fiets.'], acceptedAnswers: ['Ik ga met de fiets.', 'Met de fiets ga ik.'],
  }),
  sentence({
    id: 'build-walking-reason', lessonId: '2026-07-28', topicIds: ['daily-life', 'word-order'],
    title: 'Explain why you walk', dutch: 'Ik wil lopen, want ik loop graag.', english: 'I want to walk because I like walking. Use want.',
    explanation: 'After want, ik remains before loop.', quote: 'Ik wil lopen, want ik loop graag.',
    tokens: ['Ik wil lopen,', 'want', 'ik', 'loop', 'graag.'],
  }),
  contrast({
    id: 'contrast-ongoing-duration', lessonId: '2026-07-28', topicIds: ['work', 'word-choice'],
    title: 'Work that is still continuing', prompt: 'You started this work fourteen years ago and still do it. Say how long you have been doing it.',
    answer: 'Ik doe dit werk al veertien jaar.', explanation: 'Use the present with al for a situation continuing until now. No voor is needed before veertien jaar here.',
    dutch: 'Ik doe dit werk al veertien jaar.', english: 'I have been doing this work for fourteen years.',
    quote: 'Ik doe het al 14 jaar.', adapted: true,
  }),
  vocabulary({
    id: 'recall-identiteitsbewijs', lessonId: '2026-08-04', topicIds: ['daily-life', 'pronouns-articles'],
    title: 'The identity document', word: 'het identiteitsbewijs', dutch: 'Ik ben mijn identiteitsbewijs kwijt.', english: 'I have lost my identity document.',
    explanation: 'Keep het with identiteitsbewijs. Kwijt zijn means having lost something.', quote: 'Identiteitsbewijs = ID', adapted: true,
  }),
  vocabulary({
    id: 'recall-uitzendbureau', lessonId: '2026-08-04', topicIds: ['work', 'pronouns-articles'],
    title: 'The employment agency', word: 'het uitzendbureau', dutch: 'Ik zoek werk via een uitzendbureau.', english: 'I am looking for work through an employment agency.',
    explanation: 'Uitzendbureau is a het-word.', quote: 'Uitzendbureau = employment agency', adapted: true,
  }),
  vocabulary({
    id: 'recall-inschrijven', lessonId: '2026-08-04', topicIds: ['work', 'separable-verbs'],
    title: 'To register', word: 'inschrijven', dutch: 'Ik wil me inschrijven.', english: 'I want to register.',
    explanation: 'Use me when you are registering yourself: ik schrijf me in.', quote: 'Inschrijven = to sign up', adapted: true,
  }),
  sentence({
    id: 'build-experience-not-required', lessonId: '2026-08-04', topicIds: ['work', 'word-order'],
    title: 'Experience helps', dutch: 'Het is fijn als je ervaring hebt, maar het hoeft niet.', english: 'It is nice if you have experience, but it is not required.',
    explanation: 'Als puts hebt after ervaring. Het hoeft niet means it is not necessary.',
    quote: 'Het is fijn als je ervaring hebt, maar het hoeft niet',
    tokens: ['Het is fijn', 'als je', 'ervaring hebt,', 'maar', 'het hoeft niet.'],
  }),
  sentence({
    id: 'build-learn-library', lessonId: '2026-08-05', topicIds: ['preferences', 'prepositions', 'word-order'],
    title: 'Where you like learning', dutch: 'Ik vind het fijn om in de bibliotheek te leren.', english: 'I like learning in the library.',
    explanation: 'Ik vind het fijn om … te gives the activity you enjoy.', quote: 'Ik vind het fijn om in de bibliotheek te leren.',
    tokens: ['Ik vind', 'het fijn', 'om', 'in de bibliotheek', 'te leren.'],
  }),
  vocabulary({
    id: 'recall-overleggen', lessonId: '2026-08-05', topicIds: ['work', 'conversation'],
    title: 'To discuss together', word: 'overleggen', dutch: 'Zullen we even overleggen?', english: 'Shall we discuss it for a moment?',
    explanation: 'Overleggen is useful when you want to consult or discuss something together.', quote: 'Overleggen = to discuss', adapted: true,
  }),
  sentence({
    id: 'build-lets-try', lessonId: '2026-08-05', topicIds: ['conversation', 'plans'],
    title: 'Suggest trying', dutch: 'Laten we het proberen.', english: 'Let’s try it.',
    explanation: 'Laten we … introduces a suggestion for something to do together.', quote: 'Laten we het proberen',
    tokens: ['Laten', 'we', 'het', 'proberen.'],
  }),
  vocabulary({
    id: 'recall-do-with-hands', lessonId: '2026-08-05', topicIds: ['daily-life', 'preferences'],
    title: 'To do things with your hands', word: 'dingen met je handen doen', dutch: 'Ik doe graag dingen met mijn handen.', english: 'I like doing things with my hands.',
    explanation: 'Change je to mijn when speaking about your own hands.', quote: 'Ik doe graag dingen met mijn handen',
  }),
  ...verbPair({
    verb: 'zwemmen', person: 'ik', lessonId: '2026-08-11', topicIds: ['past-tense', 'daily-life'],
    quote: 'Ik zwem - Ik zwom - Ik heb gezwommen',
    models: ['Ik zwem vandaag een halfuur.', 'Ik zwom gisteren een halfuur.', 'Ik heb een halfuur gezwommen.'],
    translations: ['I swam for half an hour yesterday.', 'I have swum for half an hour.'],
    explanations: ['The past form with ik is zwom.', 'For this swimming activity, use heb with gezwommen.'],
  }),
  sentence({
    id: 'build-finish-work', lessonId: '2026-08-11', topicIds: ['work', 'separable-verbs'],
    title: 'Finish your work', dutch: 'We maken ons werk af.', english: 'We finish our work.',
    explanation: 'Afmaken separates into maken … af.', quote: 'We maken ons werk af.',
    tokens: ['We', 'maken', 'ons werk', 'af.'], acceptedAnswers: ['We maken ons werk af.', 'Ons werk maken we af.'],
  }),
  contrast({
    id: 'contrast-afmaken-modal', lessonId: '2026-08-11', topicIds: ['work', 'separable-verbs', 'word-order'],
    title: 'When a verb stays together', prompt: 'Say “We finish our work”, then “We are going to finish our work”. What happens to afmaken?',
    answer: 'We maken ons werk af. / We gaan ons werk afmaken.',
    explanation: 'As the finite verb, maken separates from af. After gaan, the infinitive afmaken stays together.',
    dutch: 'We gaan ons werk afmaken.', english: 'We are going to finish our work.', quote: 'We gaan ons werk afmaken.',
  }),
  vocabulary({
    id: 'recall-beschadigd', lessonId: '2026-08-11', topicIds: ['shopping', 'daily-life'],
    title: 'Damaged', word: 'beschadigd', dutch: 'Het pakketje is beschadigd.', english: 'The parcel is damaged.',
    explanation: 'Beschadigd describes something that has been damaged.', quote: 'Beschadigd = damaged', adapted: true,
  }),
  vocabulary({
    id: 'recall-waarschijnlijk', lessonId: '2026-08-11', topicIds: ['plans', 'conversation'],
    title: 'Probably', word: 'waarschijnlijk', dutch: 'Ik kom waarschijnlijk morgen.', english: 'I will probably come tomorrow.',
    explanation: 'Waarschijnlijk expresses that something is probable.', quote: 'Waarschijnlijk = probably', adapted: true,
  }),
  sentence({
    id: 'build-damaged-parcel-question', lessonId: '2026-08-11', topicIds: ['shopping', 'word-order', 'conversation'],
    title: 'Ask what someone would do', dutch: 'Wat zou jij doen als je een beschadigd pakketje ontvangt?', english: 'What would you do if you received a damaged parcel?',
    explanation: 'Zou … doen asks about an imagined action. After als, ontvangt comes at the end.',
    quote: 'Wat zou jij doen, als je een pakketje ontvangt dat beschadigd is?', adapted: true,
    tokens: ['Wat zou jij doen', 'als je', 'een beschadigd pakketje', 'ontvangt?'],
  }),
  ...verbPair({
    verb: 'spreken', person: 'ik', lessonId: '2026-08-18', topicIds: ['past-tense', 'conversation'],
    quote: 'Spreken - spraken - gesproken',
    models: ['Ik spreek vandaag Nederlands.', 'Ik sprak gisteren Nederlands.', 'Ik heb Nederlands gesproken.'],
    translations: ['I spoke Dutch yesterday.', 'I have spoken Dutch.'],
    explanations: ['With ik, the past form is sprak. With wij, it is spraken.', 'Use heb with the past participle gesproken.'],
  }),
  ...verbPair({
    verb: 'nemen', person: 'ik', lessonId: '2026-08-18', topicIds: ['past-tense', 'travel'],
    quote: 'Nemen - namen - genomen',
    models: ['Ik neem vandaag de trein.', 'Ik nam gisteren de trein.', 'Ik heb de trein genomen.'],
    translations: ['I took the train yesterday.', 'I have taken the train.'],
    explanations: ['With ik, the past form is nam. With wij, it is namen.', 'Use heb with genomen in this sentence.'],
  }),
  ...verbPair({
    verb: 'komen', person: 'wij', lessonId: '2026-08-18', topicIds: ['past-tense', 'travel'],
    quote: 'Komen - kwamen - gekomen',
    models: ['Wij komen vandaag naar de les.', 'Wij kwamen gisteren naar de les.', 'Wij zijn naar de les gekomen.'],
    translations: ['We came to the lesson yesterday.', 'We have come to the lesson.'],
    explanations: ['With wij, the past form is kwamen.', 'Use zijn with gekomen to describe coming to a destination.'],
  }),
  vocabulary({
    id: 'recall-oplossen', lessonId: '2026-08-19', topicIds: ['work', 'separable-verbs'],
    title: 'To solve', word: 'oplossen', dutch: 'We lossen het probleem op.', english: 'We solve the problem.',
    explanation: 'Oplossen separates into lossen … op here.', quote: 'Oplossen = to solve', adapted: true,
  }),
  contrast({
    id: 'contrast-aanzetten-uitzetten', lessonId: '2026-08-19', topicIds: ['daily-life', 'word-choice', 'separable-verbs'],
    title: 'Switching on and off', prompt: 'Say “I turn the heating on”, then “I turn the heating off”.',
    answer: 'Ik zet de verwarming aan. / Ik zet de verwarming uit.',
    explanation: 'Aanzetten means turn on. Uitzetten means turn off. Both separate in these sentences.',
    dutch: 'Ik zet de verwarming aan.', english: 'I turn the heating on.', quote: 'Uitzetten = to turn off', adapted: true,
  }),
  sentence({
    id: 'build-invited-you', lessonId: '2026-08-19', topicIds: ['plans', 'past-tense', 'separable-verbs'],
    title: 'An invitation already sent', dutch: 'Ik heb je uitgenodigd.', english: 'I have invited you.',
    explanation: 'The completed form of uitnodigen is uitgenodigd.',
    quote: 'Nodigen (uit)  - Nodigden (uit) - Uitgenodigd', adapted: true,
    tokens: ['Ik', 'heb', 'je', 'uitgenodigd.'],
  }),
  vocabulary({
    id: 'recall-nodig-hebben', lessonId: '2026-08-19', topicIds: ['conversation', 'daily-life'],
    title: 'To need', word: 'nodig hebben', dutch: 'Ik heb hulp nodig.', english: 'I need help.',
    explanation: 'The thing you need goes between heb and nodig in this example.', quote: 'Nodig hebben = to need', adapted: true,
  }),
  contrast({
    id: 'contrast-ons-onze', lessonId: '2026-08-25', topicIds: ['pronouns-articles', 'word-choice'],
    title: 'Our house, our car', prompt: 'Say “our house” and “our car”. Explain why the word for our changes.',
    answer: 'ons huis / onze auto',
    explanation: 'Use ons before a singular het-word. Use onze before de-words and plural nouns.',
    dutch: 'Ons huis en onze auto.', english: 'Our house and our car.', quote: 'Wij → ons/onze', adapted: true,
  }),
  contrast({
    id: 'contrast-zijn-haar', lessonId: '2026-08-25', topicIds: ['pronouns-articles', 'word-choice'],
    title: 'His and her', prompt: 'Say “his car”, then “her car”. Does the Dutch possessive agree with the owner or with the thing they own?',
    answer: 'zijn auto / haar auto', explanation: 'Zijn means his here; haar means her. These words refer to the owner, while auto remains the same.',
    dutch: 'Zijn auto staat naast haar auto.', english: 'His car is beside her car.', quote: 'Hij → zijn', adapted: true,
  }),
  sentence({
    id: 'build-at-table', lessonId: '2026-08-25', topicIds: ['prepositions', 'daily-life'],
    title: 'At the table', dutch: 'Ik zit aan tafel.', english: 'I am sitting at the table.',
    explanation: 'Aan tafel is the usual expression for sitting at the table.', quote: 'Ik zit aan tafel.',
    tokens: ['Ik', 'zit', 'aan tafel.'], acceptedAnswers: ['Ik zit aan tafel.', 'Aan tafel zit ik.'],
  }),
  sentence({
    id: 'build-through-park', lessonId: '2026-08-25', topicIds: ['prepositions', 'daily-life'],
    title: 'Through the park', dutch: 'Ik loop door het park.', english: 'I walk through the park.',
    explanation: 'Door describes moving through a place.', quote: 'Ik loop door het park.',
    tokens: ['Ik', 'loop', 'door het park.'], acceptedAnswers: ['Ik loop door het park.', 'Door het park loop ik.'],
  }),
  contrast({
    id: 'contrast-time-prepositions', lessonId: '2026-08-25', topicIds: ['prepositions', 'plans'],
    title: 'Days, times and months', prompt: 'Say “on Monday”, “at eight o’clock” and “in October”.',
    answer: 'op maandag / om acht uur / in oktober', explanation: 'Use op with a day, om with a clock time and in with a month.',
    dutch: 'Ik kom op maandag om acht uur.', english: 'I come on Monday at eight o’clock.', quote: 'Dagen = op', adapted: true,
  }),
  sentence({
    id: 'build-bus-after-flight', lessonId: '2026-09-01', topicIds: ['travel', 'past-tense', 'word-order'],
    title: 'After the flight', dutch: 'Na de vlucht hebben we de bus naar het hotel genomen.', english: 'After the flight, we took the bus to the hotel.',
    explanation: 'After the opening time phrase, hebben comes before we. Genomen is the completed form of nemen.',
    quote: 'Na de vlucht, hebben we de bus naar het hotel genomen/gepakt', adapted: true,
    tokens: ['Na de vlucht', 'hebben', 'we', 'de bus', 'naar het hotel', 'genomen.'],
    acceptedAnswers: ['Na de vlucht hebben we de bus naar het hotel genomen.', 'We hebben na de vlucht de bus naar het hotel genomen.', 'We hebben de bus na de vlucht naar het hotel genomen.'],
  }),
  vocabulary({
    id: 'recall-niets-bijzonders', lessonId: '2026-09-01', topicIds: ['conversation', 'daily-life'],
    title: 'Nothing special', word: 'niets bijzonders', dutch: 'We hebben niets bijzonders gedaan.', english: 'We did nothing special.',
    explanation: 'After niets, bijzonder takes an s: niets bijzonders.', quote: 'Niks/niets', adapted: true,
  }),
  sentence({
    id: 'build-wait-others', lessonId: '2026-09-01', topicIds: ['travel', 'past-tense', 'prepositions'],
    title: 'Waiting for the others', dutch: 'We moesten op de andere mensen wachten.', english: 'We had to wait for the other people.',
    explanation: 'Moesten is the past form of moeten. Wachten op stays together in meaning even when other words come between them.',
    quote: 'we moesten op de andere mensen wachten.', adapted: true,
    tokens: ['We', 'moesten', 'op de andere mensen', 'wachten.'],
    acceptedAnswers: ['We moesten op de andere mensen wachten.', 'Op de andere mensen moesten we wachten.'],
  }),
  contrast({
    id: 'contrast-laatste-keer-tijd', lessonId: '2026-09-01', topicIds: ['word-choice', 'conversation'],
    title: 'Last time or lately', prompt: 'Say “the last time” and “lately”. Which expression is about one occasion?',
    answer: 'de laatste keer / de laatste tijd', explanation: 'De laatste keer refers to one occasion. De laatste tijd refers to a recent period.',
    dutch: 'De laatste tijd ben ik druk.', english: 'I have been busy lately.', quote: 'De laatste keer = last time', adapted: true,
  }),
  contrast({
    id: 'contrast-werkgever-werknemer', lessonId: '2026-09-07', topicIds: ['work', 'word-choice', 'pronouns-articles'],
    title: 'Employer and employee', prompt: 'Say “the employer” and “the employee”. Explain which one works for the other.',
    answer: 'de werkgever = the employer / de werknemer = the employee',
    explanation: 'A werknemer works for a werkgever. Keep de with both nouns.',
    dutch: 'De werknemer werkt voor de werkgever.', english: 'The employee works for the employer.',
    quote: 'Twee weken geleden hadden we 160 werknemers', adapted: true,
  }),
  vocabulary({
    id: 'recall-vergadering', lessonId: '2026-09-07', topicIds: ['work', 'pronouns-articles'],
    title: 'The meeting', word: 'de vergadering', dutch: 'De vergadering begint om negen uur.', english: 'The meeting starts at nine.',
    explanation: 'Keep de with vergadering.', quote: 'De vergadering = the meeting', adapted: true,
  }),
  sentence({
    id: 'build-how-feel', lessonId: '2026-09-07', topicIds: ['conversation', 'daily-life'],
    title: 'Ask how someone feels', dutch: 'Hoe voel jij je?', english: 'How do you feel?',
    explanation: 'Use je with voelen when asking how someone feels.', quote: 'Hoe voel jij je?',
    tokens: ['Hoe', 'voel', 'jij', 'je?'],
  }),
  sentence({
    id: 'build-what-doing', lessonId: '2026-09-14', topicIds: ['conversation', 'daily-life'],
    title: 'Ask what someone is doing', dutch: 'Wat ben je aan het doen?', english: 'What are you doing?',
    explanation: 'Aan het doen describes an action that is happening now.', quote: 'Wat ben je aan het doen?',
    tokens: ['Wat', 'ben', 'je', 'aan het doen?'],
  }),
  sentence({
    id: 'build-may-ask', lessonId: '2026-09-14', topicIds: ['conversation'],
    title: 'Ask permission to ask', dutch: 'Mag ik je iets vragen?', english: 'May I ask you something?',
    explanation: 'Mag ik … is a useful way to ask permission.', quote: 'Mag ik (je) iets vragen?', adapted: true,
    tokens: ['Mag', 'ik', 'je', 'iets', 'vragen?'],
  }),
  sentence({
    id: 'build-studied-all-day', lessonId: '2026-09-14', topicIds: ['past-tense', 'daily-life'],
    title: 'A day of studying', dutch: 'Ik heb de hele dag gestudeerd.', english: 'I studied all day.',
    explanation: 'Studeren forms this completed action with hebben, so use ik heb.', quote: 'Ik heb de hele dag gestudeerd',
    tokens: ['Ik', 'heb', 'de hele dag', 'gestudeerd.'], acceptedAnswers: ['Ik heb de hele dag gestudeerd.', 'De hele dag heb ik gestudeerd.'],
  }),
  contrast({
    id: 'contrast-geweest-gegaan', lessonId: '2026-09-14', topicIds: ['past-tense', 'travel', 'word-choice'],
    title: 'Been somewhere or gone somewhere', prompt: 'Say “I have been to the hospital”, then “I have gone home”. Explain the verb difference.',
    answer: 'Ik ben naar het ziekenhuis geweest. / Ik ben naar huis gegaan.',
    explanation: 'Geweest is the past participle of zijn. Gegaan is from gaan and describes going. Both use ben in these examples.',
    dutch: 'Ik ben naar het ziekenhuis geweest.', english: 'I have been to the hospital.',
    quote: 'Ik ben naar het ziekenhuis geweest', adapted: true,
  }),
  vocabulary({
    id: 'recall-volgens-mij', lessonId: '2026-09-22', topicIds: ['preferences', 'conversation'],
    title: 'In my opinion', word: 'volgens mij', dutch: 'Volgens mij is dat een goed idee.', english: 'In my opinion, that is a good idea.',
    explanation: 'Volgens mij introduces your view. The finite verb follows this opening phrase.', quote: 'Volgens mij', adapted: true,
  }),
  sentence({
    id: 'build-coffee-comparison', lessonId: '2026-09-22', topicIds: ['preferences', 'word-order'],
    title: 'Compare two drinks', dutch: 'Koffie is lekkerder dan thee.', english: 'Coffee tastes better than tea.',
    explanation: 'Lekkerder dan compares how enjoyable the two drinks taste.', quote: 'Koffie is lekkerder dan thee.',
    tokens: ['Koffie', 'is', 'lekkerder', 'dan thee.'],
  }),
  sentence({
    id: 'build-more-happier', lessonId: '2026-09-22', topicIds: ['preferences', 'word-order'],
    title: 'The more, the happier', dutch: 'Hoe meer geld je hebt, hoe gelukkiger je bent.', english: 'The more money you have, the happier you are.',
    explanation: 'The pattern is hoe meer …, hoe … . Each part places its finite verb at the end here.',
    quote: 'Hoe meer geld je hebt, hoe gelukkiger je bent.',
    tokens: ['Hoe meer geld', 'je hebt,', 'hoe gelukkiger', 'je bent.'],
  }),
  contrast({
    id: 'contrast-klaar-met-voor', lessonId: '2026-09-21', topicIds: ['word-choice', 'prepositions', 'conversation'],
    title: 'Finished or ready', prompt: 'Say “I am finished with my work”, then “I am ready for the lesson”. Which preposition changes?',
    answer: 'Ik ben klaar met mijn werk. / Ik ben klaar voor de les.',
    explanation: 'Klaar met means finished with. Klaar voor means ready for.', dutch: 'Ik ben klaar voor de les.',
    english: 'I am ready for the lesson.', quote: 'Klaar met = finished (with)', adapted: true,
  }),
  sentence({
    id: 'build-try-enough-water', lessonId: '2026-09-21', topicIds: ['daily-life', 'word-order'],
    title: 'An everyday intention', dutch: 'Ik probeer elke dag genoeg water te drinken.', english: 'I try to drink enough water every day.',
    explanation: 'Proberen is followed here by te with the infinitive drinken.', quote: 'Ik probeer elke dag genoeg water te drinken.',
    tokens: ['Ik probeer', 'elke dag', 'genoeg water', 'te drinken.'],
    acceptedAnswers: ['Ik probeer elke dag genoeg water te drinken.', 'Ik probeer genoeg water elke dag te drinken.'],
  }),
  sentence({
    id: 'build-knife-purpose', lessonId: '2026-10-05', topicIds: ['daily-life', 'word-order'],
    title: 'Explain what you need it for', dutch: 'Ik heb een mes nodig om de appels te snijden.', english: 'I need a knife to cut the apples.',
    explanation: 'Om … te gives the purpose: what you need the knife for.', quote: 'Ik heb een mes nodig om de appels te snijden',
    tokens: ['Ik heb', 'een mes', 'nodig', 'om', 'de appels', 'te snijden.'],
    acceptedAnswers: ['Ik heb een mes nodig om de appels te snijden.', 'Ik heb een mes om de appels te snijden nodig.'],
  }),
  contrast({
    id: 'contrast-hoeven-niet', lessonId: '2026-09-28', topicIds: ['word-choice', 'conversation', 'word-order'],
    title: 'You do not have to', prompt: 'Someone is trying to persuade you, but you already agree. Say “You don’t have to persuade me”. Does it mean that they are forbidden to?',
    answer: 'Je hoeft me niet over te halen.',
    explanation: 'Niet hoeven te means not having to do something. It expresses that it is unnecessary, rather than forbidden.',
    dutch: 'Je hoeft me niet over te halen.', english: 'You do not have to persuade me.',
    quote: 'Je hoeft me niet over te halen, want ik ben al overgehaald.', adapted: true,
  }),
  contrast({
    id: 'contrast-hen-hun-gift', lessonId: '2026-10-05', topicIds: ['pronouns-articles', 'word-choice'],
    title: 'Giving something to them', prompt: 'Say “I give the gift to them” with aan hen. Then say it without aan, using hun.',
    answer: 'Ik geef het cadeau aan hen. / Ik geef hun het cadeau.',
    explanation: 'In formal written Dutch, use hen after aan. Without the preposition, hun can be the indirect object meaning them.',
    dutch: 'Ik geef het cadeau aan hen.', english: 'I give the gift to them.',
    quote: 'Ik geef het cadeau aan hen.',
  }),
];

// Keep IDs tied to the expression or transformation, so weekly additions preserve history.
const recentPracticeItems: PracticeItem[] = [
  recall({
    id: 'recall-uitleggen',
    lessonId: 'latest-additions',
    title: 'To explain',
    prompt: 'How do you say “to explain”? Then ask someone to explain that.',
    answer: 'uitleggen · Kun je dat uitleggen?',
    explanation: 'Uitleggen separates in a simple statement: Ik leg het uit.',
    dutch: 'Kun je dat uitleggen?',
    english: 'Can you explain that?',
    quote: 'Uitleggen = to explain',
    adapted: true,
  }),
  recall({
    id: 'recall-onvergetelijk',
    lessonId: 'latest-additions',
    title: 'Unforgettable',
    prompt: 'Say “unforgettable”. Use it to describe a day.',
    answer: 'onvergetelijk · Het was een onvergetelijke dag.',
    explanation: 'Before de dag, the adjective takes an e: een onvergetelijke dag.',
    dutch: 'Het was een onvergetelijke dag.',
    english: 'It was an unforgettable day.',
    quote: 'Onvergetelijk = unforgettable',
    adapted: true,
  }),
  recall({
    id: 'recall-uitnodiging',
    lessonId: '2026-10-05',
    title: 'The invitation',
    prompt: 'Say “the invitation”, including its article. Then thank someone for it.',
    answer: 'de uitnodiging · Bedankt voor de uitnodiging.',
    explanation: 'Keep de with uitnodiging. Voor introduces what you are thanking someone for.',
    dutch: 'Bedankt voor de uitnodiging.',
    english: 'Thanks for the invitation.',
    quote: 'Niemand heeft de uitnodiging geaccepteerd',
    adapted: true,
  }),
  recall({
    id: 'recall-verrassing',
    lessonId: '2026-10-05',
    title: 'The surprise',
    prompt: 'Say “the surprise”, including its article. Then say “It’s a surprise”.',
    answer: 'de verrassing · Het is een verrassing.',
    explanation: 'Verrassing is a de-word. The article becomes een when you say “a surprise”.',
    dutch: 'Het is een verrassing.',
    english: 'It is a surprise.',
    quote: 'The surprise = de verrassing',
    adapted: true,
  }),
  recall({
    id: 'recall-vieren',
    lessonId: '2026-10-05',
    title: 'To celebrate',
    prompt: 'Say “to celebrate”. Then say that you want to celebrate your birthday.',
    answer: 'vieren · Ik wil mijn verjaardag vieren.',
    explanation: 'After wil, vieren stays in its infinitive form at the end.',
    dutch: 'Ik wil mijn verjaardag vieren.',
    english: 'I want to celebrate my birthday.',
    quote: 'To celebrate = vieren',
    adapted: true,
  }),
  recall({
    id: 'recall-zo-snel-mogelijk',
    lessonId: '2026-10-05',
    title: 'As soon as possible',
    prompt: 'Say “as soon as possible”. Then ask someone to reply as soon as possible.',
    answer: 'zo snel mogelijk · Kun je zo snel mogelijk reageren?',
    explanation: 'Learn zo snel mogelijk as a complete expression. Zsm is its written abbreviation.',
    dutch: 'Kun je zo snel mogelijk reageren?',
    english: 'Can you reply as soon as possible?',
    quote: 'Zo snel mogelijk (zsm) =  asap',
    adapted: true,
  }),
  recall({
    id: 'recall-merken',
    lessonId: '2026-10-05',
    title: 'To notice',
    prompt: 'Say “to notice”, then “I notice it”.',
    answer: 'merken · Ik merk het.',
    explanation: 'With ik, merken becomes merk. Here it means noticing something.',
    dutch: 'Ik merk het.',
    english: 'I notice it.',
    quote: 'Merken = to notice',
  }),
  recall({
    id: 'recall-tijd-doorbrengen',
    lessonId: '2026-10-05',
    title: 'To spend time',
    prompt: 'How do you say “to spend time”? Say that you spend a lot of time on Busuu.',
    answer: 'tijd doorbrengen · Ik breng veel tijd door op Busuu.',
    explanation: 'Doorbrengen separates here: breng … door. Keep tijd with the expression.',
    dutch: 'Ik breng veel tijd door op Busuu.',
    english: 'I spend a lot of time on Busuu.',
    quote: 'Ik breng veel tijd door op Busuu.',
  }),
  recall({
    id: 'recall-sollicitatiegesprek',
    lessonId: '2026-10-05',
    title: 'The job interview',
    prompt: 'Say “the job interview”, including its article. Then say you had one online.',
    answer: 'het sollicitatiegesprek · Ik heb een online sollicitatiegesprek gehad.',
    explanation: 'Gesprek is a het-word, and the compound sollicitatiegesprek keeps het.',
    dutch: 'Ik heb een online sollicitatiegesprek gehad.',
    english: 'I had an online job interview.',
    quote: 'Ik heb een online sollicitatiegesprek gehad.',
  }),
  recall({
    id: 'recall-koffie-zetten',
    lessonId: '2026-10-05',
    title: 'To make coffee',
    prompt: 'Say “to make coffee”. Then ask someone to make coffee for us.',
    answer: 'koffie zetten · Kun jij koffie voor ons zetten?',
    explanation: 'Learn zetten together with koffie for the action of making coffee.',
    dutch: 'Kun jij koffie voor ons zetten?',
    english: 'Can you make us some coffee?',
    quote: 'Eugene, kun jij koffie voor ons zetten?',
    adapted: true,
  }),
  recall({
    id: 'recall-wachten-op',
    lessonId: '2026-10-05',
    title: 'To wait for',
    prompt: 'Say “to wait for”. Then say that you are waiting for a reply.',
    answer: 'wachten op · Ik wacht op een antwoord.',
    explanation: 'Use op with wachten when you name the person or thing you are waiting for.',
    dutch: 'Ik wacht op een antwoord.',
    english: 'I am waiting for a reply.',
    quote: 'Waiting for = wachten op',
    adapted: true,
  }),
  contrast({
    id: 'contrast-weten-information',
    choice: { options: ['weet', 'ken'], correct: 'weet' },
    lessonId: '2026-10-05',
    title: 'Knowing information',
    prompt: 'Choose the verb that fits: “Ik ___ niet of wij morgen les hebben.”',
    answer: 'Ik weet niet of wij morgen les hebben.',
    explanation: 'Weten introduces information: here, whether a lesson is happening. Kennen describes familiarity with someone or something.',
    dutch: 'Ik weet niet of wij morgen les hebben.',
    english: 'I do not know whether we have a lesson tomorrow.',
    quote: 'Ik weet niet of wij morgen les hebben.',
  }),
  contrast({
    id: 'contrast-kennen-person',
    choice: { options: ['weet', 'ken'], correct: 'ken' },
    lessonId: '2026-10-05',
    title: 'Knowing a person',
    prompt: 'Choose the verb that fits: “Ik ___ deze vrouw niet.”',
    answer: 'Ik ken deze vrouw niet.',
    explanation: 'Kennen expresses familiarity with a person. Compare: Ik weet niet wie zij is, which asks about information.',
    dutch: 'Ik ken deze vrouw niet.',
    english: 'I do not know this woman.',
    quote: 'Ik ken deze vrouw niet.',
  }),
  contrast({
    id: 'contrast-krijgen-receive',
    choice: { options: ['haal', 'krijg'], correct: 'krijg' },
    lessonId: '2026-10-05',
    title: 'Getting something from someone',
    prompt: 'Someone gives you the money. Choose the verb that fits: “Ik ___ het geld.”',
    answer: 'Ik krijg het geld.',
    explanation: 'Krijgen fits receiving the money. Halen describes going to get or collect it yourself.',
    dutch: 'Ik krijg het geld.',
    english: 'I receive the money.',
    quote: 'Ik haal het geld, mijn vrouw krijgt het geld.',
    adapted: true,
  }),
  contrast({
    id: 'contrast-halen-collect',
    choice: { options: ['haal', 'krijg'], correct: 'haal' },
    lessonId: '2026-10-05',
    title: 'Going to get something',
    prompt: 'You go to collect the money yourself. Choose the verb that fits: “Ik ___ het geld.”',
    answer: 'Ik haal het geld.',
    explanation: 'Halen describes fetching or collecting something. Krijgen would focus on receiving it.',
    dutch: 'Ik haal het geld.',
    english: 'I will get the money.',
    quote: 'Ik haal het geld, mijn vrouw krijgt het geld.',
    adapted: true,
  }),
  contrast({
    id: 'contrast-bedoelen-intention',
    choice: { options: ['bedoel', 'beteken'], correct: 'bedoel' },
    lessonId: '2026-10-05',
    title: 'What someone means',
    prompt: 'Ask someone what they mean. Choose the verb that fits: “Wat ___ je daarmee?”',
    answer: 'Wat bedoel je daarmee?',
    explanation: 'Bedoelen asks what someone intends to express. Betekenen concerns the meaning or significance of something.',
    dutch: 'Wat bedoel je daarmee?',
    english: 'What do you mean by that?',
    quote: 'Bedoelen',
    adapted: true,
  }),
  contrast({
    id: 'contrast-betekenen-word',
    choice: { options: ['bedoelt', 'betekent'], correct: 'betekent' },
    lessonId: '2026-10-05',
    title: 'What a word means',
    prompt: 'Ask what a word means. Choose the verb that fits: “Wat ___ dit woord?”',
    answer: 'Wat betekent dit woord?',
    explanation: 'Betekenen asks about meaning. Wat bedoel je? asks about the intention behind what someone says.',
    dutch: 'Wat betekent dit woord?',
    english: 'What does this word mean?',
    quote: 'Ik weet niet wat deze woorden betekenen.',
    adapted: true,
  }),
  // Schrijfwijzer accepts nemen and pakken for transport and physical objects:
  // https://www.schrijfwijzer.nl/taalvragen/verwarwoordenboek/verwarwoord/729/nemen-pakken
  // The source document's touch/no-touch rule is not a valid distinction.
  contrast({
    id: 'contrast-take-train',
    choice: { options: ['Only nemen', 'Only pakken', 'Both nemen and pakken'], correct: 'Both nemen and pakken' },
    lessonId: '2026-10-05',
    title: 'Taking the train',
    prompt: 'Which verbs work for “I take the train” in everyday Dutch?',
    answer: 'Ik neem de trein. / Ik pak de trein.',
    explanation: 'Both work. Nemen and pakken overlap in this expression. Pakken often sounds more conversational. Touching something is not the distinction.',
    dutch: 'Ik neem de trein. / Ik pak de trein.',
    english: 'I take the train.',
    quote: 'Nemen',
    adapted: true,
  }),
  contrast({
    id: 'contrast-take-pen-paper',
    lessonId: '2026-10-05',
    title: 'Taking something to use',
    prompt: 'Ask someone to take pen and paper. Say it with pakken, then with nemen.',
    answer: 'Pak pen en papier. / Neem pen en papier.',
    explanation: 'Both are natural here. Pakken often presents the action as taking something to use it. Nemen can also refer to physical objects.',
    dutch: 'Pak pen en papier. / Neem pen en papier.',
    english: 'Take pen and paper.',
    quote: 'Pakken',
    adapted: true,
  }),
  contrast({
    id: 'contrast-take-break',
    lessonId: '2026-10-05',
    title: 'Taking a break',
    prompt: 'Say “I’m taking a break” in Dutch. One natural expression is enough.',
    answer: 'Ik neem een pauze. / Ik houd pauze.',
    explanation: 'Een pauze nemen and pauze houden are useful expressions. Learn the whole phrase: English take changes with the situation.',
    dutch: 'Ik neem een pauze.',
    english: 'I am taking a break.',
    quote: 'Nemen',
    adapted: true,
  }),
  build({
    id: 'build-coffee-request',
    lessonId: '2026-10-05',
    title: 'Ask for coffee',
    prompt: 'Can you make us some coffee?',
    answer: 'Kun jij koffie voor ons zetten?',
    explanation: 'Kun opens the question. Zetten stays at the end of this version of the request.',
    dutch: 'Kun jij koffie voor ons zetten?',
    english: 'Can you make us some coffee?',
    quote: 'Eugene, kun jij koffie voor ons zetten?',
    adapted: true,
    tokens: ['Kun jij', 'koffie', 'voor ons', 'zetten?'],
    acceptedAnswers: [
      'Kun jij koffie voor ons zetten?',
      'Kun jij voor ons koffie zetten?',
      'Kun jij koffie zetten voor ons?',
    ],
  }),
  build({
    id: 'build-time-busuu',
    lessonId: '2026-10-05',
    title: 'Talk about your time',
    prompt: 'I spend a lot of time on Busuu.',
    answer: 'Ik breng veel tijd door op Busuu.',
    explanation: 'Doorbrengen separates into breng … door. The place can also come before veel tijd.',
    dutch: 'Ik breng veel tijd door op Busuu.',
    english: 'I spend a lot of time on Busuu.',
    quote: 'Ik breng veel tijd door op Busuu.',
    tokens: ['Ik', 'breng', 'veel tijd', 'door', 'op Busuu.'],
    acceptedAnswers: [
      'Ik breng veel tijd door op Busuu.',
      'Ik breng veel tijd op Busuu door.',
      'Ik breng op Busuu veel tijd door.',
      'Op Busuu breng ik veel tijd door.',
      'Veel tijd breng ik door op Busuu.',
      'Veel tijd breng ik op Busuu door.',
    ],
  }),
  build({
    id: 'build-three-celebrate',
    lessonId: '2026-10-05',
    title: 'Talk about the celebration',
    prompt: 'I thought the three of us would celebrate it together.',
    answer: 'Ik dacht dat we het met z’n drieën zouden vieren.',
    explanation: 'Dat introduces what you thought. Zouden vieren goes at the end of that clause.',
    dutch: 'Ik dacht dat we het met z’n drieën zouden vieren.',
    english: 'I thought the three of us would celebrate it together.',
    quote: 'Ik dacht dat we het met z’n drieën zouden vieren.',
    tokens: ['Ik dacht', 'dat we', 'het', 'met z’n drieën', 'zouden vieren.'],
    acceptedAnswers: [
      'Ik dacht dat we het met z’n drieën zouden vieren.',
      'Ik dacht dat we met z’n drieën het zouden vieren.',
      'Ik dacht dat we het zouden vieren met z’n drieën.',
    ],
  }),
  build({
    id: 'build-online-interview',
    lessonId: '2026-10-05',
    title: 'Describe your interview',
    prompt: 'I had an online job interview.',
    answer: 'Ik heb een online sollicitatiegesprek gehad.',
    explanation: 'Heb and gehad form the completed sentence. Een online sollicitatiegesprek names what you had.',
    dutch: 'Ik heb een online sollicitatiegesprek gehad.',
    english: 'I had an online job interview.',
    quote: 'Ik heb een online sollicitatiegesprek gehad.',
    tokens: ['Ik', 'heb', 'een online sollicitatiegesprek', 'gehad.'],
    acceptedAnswers: [
      'Ik heb een online sollicitatiegesprek gehad.',
      'Een online sollicitatiegesprek heb ik gehad.',
    ],
  }),
  build({
    id: 'build-invitation-accepted',
    lessonId: '2026-10-05',
    title: 'What happened to the invitation?',
    prompt: 'Nobody accepted the invitation.',
    answer: 'Niemand heeft de uitnodiging geaccepteerd.',
    explanation: 'Niemand is the subject in the model. Heeft stays in second position in a statement.',
    dutch: 'Niemand heeft de uitnodiging geaccepteerd.',
    english: 'Nobody accepted the invitation.',
    quote: 'Niemand heeft de uitnodiging geaccepteerd',
    tokens: ['Niemand', 'heeft', 'de uitnodiging', 'geaccepteerd.'],
    acceptedAnswers: [
      'Niemand heeft de uitnodiging geaccepteerd.',
      'De uitnodiging heeft niemand geaccepteerd.',
    ],
  }),
  build({
    id: 'build-tomorrow-weather',
    lessonId: '2026-09-30',
    title: 'Tomorrow’s weather',
    prompt: 'The weather will probably be better tomorrow.',
    answer: 'Morgen wordt het weer waarschijnlijk beter.',
    explanation: 'When morgen opens the sentence, wordt comes before the subject het weer.',
    dutch: 'Morgen wordt het weer waarschijnlijk beter.',
    english: 'The weather will probably be better tomorrow.',
    quote: 'Morgen wordt het weer waarschijnlijk beter',
    tokens: ['Morgen', 'wordt', 'het weer', 'waarschijnlijk', 'beter.'],
    acceptedAnswers: [
      'Morgen wordt het weer waarschijnlijk beter.',
      'Het weer wordt morgen waarschijnlijk beter.',
      'Waarschijnlijk wordt het weer morgen beter.',
    ],
  }),
  build({
    id: 'build-call-tomorrow',
    lessonId: '2026-09-30',
    title: 'Promise a call',
    prompt: 'I will call you tomorrow. Use zullen.',
    answer: 'Ik zal je morgen bellen.',
    explanation: 'Zal is the form of zullen with ik. Bellen stays in the infinitive.',
    dutch: 'Ik zal je morgen bellen.',
    english: 'I will call you tomorrow.',
    quote: 'Ik zal je morgen bellen.',
    tokens: ['Ik', 'zal', 'je', 'morgen', 'bellen.'],
    acceptedAnswers: ['Ik zal je morgen bellen.', 'Morgen zal ik je bellen.'],
  }),
  build({
    id: 'build-never-forget',
    lessonId: '2026-09-30',
    title: 'Keep a memory',
    prompt: 'I will never forget it.',
    answer: 'Ik vergeet het nooit meer.',
    explanation: 'The present form vergeet can express this future intention. Nooit meer means never again.',
    dutch: 'Ik vergeet het nooit meer.',
    english: 'I will never forget it.',
    quote: 'Ik vergeet het nooit meer.',
    tokens: ['Ik', 'vergeet', 'het', 'nooit meer.'],
    acceptedAnswers: ['Ik vergeet het nooit meer.', 'Nooit meer vergeet ik het.'],
  }),
  recall({
    id: 'recall-beloven',
    lessonId: '2026-09-28',
    title: 'To promise',
    prompt: 'Say “to promise”. Then say “I promised her something”.',
    answer: 'beloven · Ik heb haar iets beloofd.',
    explanation: 'The completed form is beloofd, with heb in this sentence.',
    dutch: 'Ik heb haar iets beloofd.',
    english: 'I promised her something.',
    quote: 'Ik heb haar iets beloofd = I promised her something.',
  }),
  contrast({
    id: 'contrast-graag-liever-liefst',
    lessonId: '2026-09-28',
    title: 'Like, prefer and prefer most',
    prompt: 'Say “I like drinking tea”, then “I prefer drinking coffee”. How would you say coffee is your favourite choice?',
    answer: 'Ik drink graag thee. Ik drink liever koffie. Ik drink het liefst koffie.',
    explanation: 'Graag says you enjoy it. Liever compares preferences. Het liefst gives your strongest preference.',
    dutch: 'Ik drink graag thee, maar ik drink liever koffie.',
    english: 'I like drinking tea, but I prefer drinking coffee.',
    quote: 'graag, liever, het liefst - gladly, rather, preferably (the most?)',
    adapted: true,
  }),
  recall({
    id: 'recall-negeren',
    lessonId: '2026-09-25',
    title: 'To ignore',
    prompt: 'Say “to ignore”. Then say “They ignore my question”.',
    answer: 'negeren · Ze negeren mijn vraag.',
    explanation: 'This word returns in your October notes about companies ignoring you.',
    dutch: 'Ze negeren mijn vraag.',
    english: 'They ignore my question.',
    quote: 'Negeren = to ignore',
    adapted: true,
  }),
  ...(['ik', 'wij'] as const).flatMap((person) => {
    const plural = person === 'wij';
    const subject = plural ? 'Wij' : 'Ik';
    const past = plural ? 'gingen' : 'ging';
    const aux = plural ? 'zijn' : 'ben';
    return [
      item('verb', 'Change the time', {
        id: `verb-gaan-past-${person}`,
        lessonId: '2026-09-21',
        title: plural ? 'We went yesterday' : 'I went yesterday',
        prompt: `${subject} ${plural ? 'gaan' : 'ga'} vandaag naar de les. Change today to yesterday.`,
        answer: `${subject} ${past} gisteren naar de les.`,
        explanation: `With ${person}, the past form is ${past}. Keep naar de les as the destination.`,
        dutch: `${subject} ${past} gisteren naar de les.`,
        english: `${plural ? 'We' : 'I'} went to the lesson yesterday.`,
        quote: 'Gaan - ging - gingen - gegaan.',
        adapted: true,
        reference: goReference(plural),
      }),
      item('verb', 'Make it a completed action', {
        id: `verb-gaan-completed-${person}`,
        lessonId: '2026-09-21',
        title: plural ? 'We have gone' : 'I have gone',
        prompt: `${subject} ${plural ? 'gaan' : 'ga'} naar de les. Say it as a completed action, using the auxiliary and past participle.`,
        answer: `${subject} ${aux} naar de les gegaan.`,
        explanation: `Gaan uses zijn here: ${aux} with ${person}, plus gegaan at the end.`,
        dutch: `${subject} ${aux} naar de les gegaan.`,
        english: `${plural ? 'We have' : 'I have'} gone to the lesson.`,
        quote: 'Gaan - ging - gingen - gegaan.',
        adapted: true,
        reference: goReference(plural),
      }),
    ];
  }),
  ...(['ik', 'wij'] as const).flatMap((person) => {
    const plural = person === 'wij';
    const subject = plural ? 'Wij' : 'Ik';
    const past = plural ? 'stonden' : 'stond';
    const aux = plural ? 'zijn' : 'ben';
    return [
      item('verb', 'Change the time', {
        id: `verb-opstaan-past-${person}`,
        lessonId: '2026-09-21',
        title: plural ? 'We got up yesterday' : 'I got up yesterday',
        prompt: `${subject} ${plural ? 'staan' : 'sta'} vandaag om zeven uur op. Change today to yesterday.`,
        answer: `${subject} ${past} gisteren om zeven uur op.`,
        explanation: `The past form is ${past} with ${person}. Op remains separate at the end.`,
        dutch: `${subject} ${past} gisteren om zeven uur op.`,
        english: `${plural ? 'We' : 'I'} got up at seven yesterday.`,
        quote: 'Ik sta elke dag om 7 uur op.',
        adapted: true,
        reference: getUpReference(plural),
      }),
      item('verb', 'Make it a completed action', {
        id: `verb-opstaan-completed-${person}`,
        lessonId: '2026-09-21',
        title: plural ? 'We have got up' : 'I have got up',
        prompt: `${subject} ${plural ? 'staan' : 'sta'} om zeven uur op. Say it as a completed action, using the auxiliary and past participle.`,
        answer: `${subject} ${aux} om zeven uur opgestaan.`,
        explanation: `Use ${aux} with ${person}. Op joins the participle to form opgestaan.`,
        dutch: `${subject} ${aux} om zeven uur opgestaan.`,
        english: `${plural ? 'We' : 'I'} got up at seven.`,
        quote: 'Ik sta elke dag om 7 uur op.',
        adapted: true,
        reference: getUpReference(plural),
      }),
    ];
  }),
];

export const practiceItems: PracticeItem[] = [...importedPracticeItems, ...recentPracticeItems, ...earlierPracticeItems];
