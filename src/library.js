// Written answers for common questions. They are used before the AI.
// Each entry: [topic, question, answer, other ways to ask...].
// CHECKED holds the questions a teacher has read and approved. It is empty until that happens,
// and the page tells the learner which kind of answer they are reading.
export const CHECKED = new Set([]);

export const LIBRARY = [
  // Science
  ['Science', 'Why is the sky blue?', 'Sunlight has all the colours in it. When it passes through the air, blue light gets scattered around more than red light. So blue reaches your eyes from every part of the sky.', 'What makes the sky blue?'],
  ['Science', 'What causes rain?', 'The sun warms water in seas, rivers and lakes. Some of it becomes water vapour, a gas you cannot see, and rises. High up it cools and turns into tiny drops, which make clouds. When the drops join and get heavy, they fall as rain.', 'Why does it rain?', 'How does rain form?', 'What is rain?'],
  ['Science', 'What is the difference between weather and climate?', 'Weather is what is happening outside now or today, such as rain or sun. Climate is the usual weather of a place over many years.'],
  ['Science', 'What is photosynthesis?', 'Photosynthesis is how green plants make their own food. They use sunlight, water and carbon dioxide from the air. They make sugar for food and give out oxygen.', 'What does photosynthesis mean?', 'How do plants make food?', 'How do plants make their own food?'],
  ['Science', 'Why do we need to breathe?', 'Your body needs oxygen from the air to get energy from food. When you breathe in, you take in oxygen. When you breathe out, you get rid of carbon dioxide.', 'Why do we breathe?'],
  ['Science', 'What does the heart do?', 'Your heart is a strong muscle that pumps blood around your body. The blood carries oxygen and food to every part of you.', 'What is the heart?', 'What does my heart do?'],
  ['Science', 'What are the three states of matter?', 'The three common states are solid, liquid and gas. Ice is a solid, water is a liquid and water vapour is a gas. They are all the same stuff: water.', 'What is matter?', 'What are solids, liquids and gases?'],
  ['Science', 'What is gravity?', 'Gravity is a force that pulls things towards each other. The Earth is so big that it pulls everything down towards it. That is why a ball falls when you let it go.', 'Why do things fall?', 'Why do things fall down?'],
  ['Science', 'Why do we have day and night?', 'The Earth spins like a top. It takes about 24 hours to turn once. When your side faces the sun it is day. When it turns away it is night.', 'What causes day and night?'],
  ['Science', 'How many planets are there?', 'There are eight planets that go around our sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.', 'What are the planets?', 'How many planets are in the solar system?', 'Name the planets'],
  ['Science', 'What is the biggest planet?', 'Jupiter is the biggest planet that goes around our sun.', 'Which planet is the biggest?', 'What is the largest planet?', 'Which planet is the largest?'],
  ['Science', 'What is the sun?', 'The sun is a star. It looks bigger than other stars because it is much closer to us. It gives the Earth light and heat. Never look straight at it, because it can hurt your eyes.', 'Is the sun a star?'],
  ['Science', 'Why does the moon change shape?', 'The moon does not really change shape. The sun lights one half of it. As the moon goes around the Earth, we see different amounts of the lit half.'],
  ['Science', 'What is electricity?', 'Electricity is a kind of energy. It flows through wires and makes lights, fans and phones work. Electricity from sockets and wires can hurt or kill, so never touch bare wires.'],
  ['Science', 'What is a food chain?', 'A food chain shows who eats what. For example, grass is eaten by a goat, and the goat is eaten by a lion. Most food chains start with a plant.'],
  ['Science', 'What is a mammal?', 'A mammal is an animal that feeds its babies with milk. Mammals have hair or fur. Goats, dogs, whales, bats and people are mammals.', 'What are mammals?'],
  ['Science', 'Is a whale a fish?', 'No. A whale is a mammal. It breathes air and feeds its baby with milk.'],
  ['Science', 'What do plants need to grow?', 'Plants need light, water, air, space and the right warmth. They also take minerals from the soil.'],
  ['Science', 'Why do we wash our hands?', 'Hands pick up germs that are too small to see. Some germs can make you sick. Washing with soap and water removes them. Wash before eating and after using the toilet.', 'Why should we wash our hands?', 'Why is it important to wash your hands?'],
  ['Science', 'How do people catch malaria?', 'Malaria is spread by the bite of some mosquitoes. Sleeping under a treated net helps to stop bites. If someone has a fever, they should see a health worker quickly.', 'What causes malaria?', 'How do you get malaria?', 'What is malaria?'],
  ['Science', 'What is the water cycle?', 'Water keeps moving around the Earth. The sun turns water into vapour, vapour cools into clouds, and rain falls back down. Then it starts again.'],
  ['Science', 'Why do we have bones?', 'Bones hold your body up and help you move. They also protect soft parts. Your skull protects your brain, and your ribs protect your heart and lungs.', 'What do bones do?'],
  ['Science', 'What are the five senses?', 'The five senses are sight, hearing, smell, taste and touch. You use your eyes, ears, nose, tongue and skin.', 'What are our senses?'],
  ['Science', 'Why does ice float?', 'When water freezes it spreads out and takes up more space. So ice is lighter than the same amount of water, and it floats.', 'Why does ice float on water?'],
  ['Science', 'What is a volcano?', 'A volcano is an opening in the ground where very hot melted rock, ash and gas can come out. Melted rock under the ground is called magma. When it comes out it is called lava.'],
  ['Science', 'What is a computer?', 'A computer is a machine that follows instructions very fast. The instructions are called a program. Phones and laptops are both computers.'],
  ['Science', 'What is artificial intelligence?', 'Artificial intelligence, or AI, is a computer program that learns patterns from many examples. It can write and answer questions, but it does not think or feel like a person, and it can make mistakes.', 'What is AI?'],
  // Our world
  ['Our world', 'What is the capital of Nigeria?', 'Abuja is the capital of Nigeria. Before December 1991 the capital was Lagos.'],
  ['Our world', 'How many states are in Nigeria?', 'Nigeria has 36 states, and the Federal Capital Territory, where Abuja is.', 'How many states does Nigeria have?', 'How many states are there in Nigeria?'],
  ['Our world', 'Who was the first president of Nigeria?', 'Nnamdi Azikiwe was the first president of Nigeria. He became president in 1963.', 'Who is the first president of Nigeria?'],
  ['Our world', 'When did Nigeria become independent?', 'Nigeria became independent from Britain on 1 October 1960.', 'When did Nigeria gain independence?', 'When did Nigeria get independence?', 'When is Nigeria independence day?'],
  ['Our world', 'What do the colours of the Nigerian flag mean?', 'The flag is green, white and green. Green stands for the rich land and farming. White stands for peace and unity.', 'What are the colours of the Nigerian flag?', 'What does the Nigerian flag mean?'],
  ['Our world', 'Who designed the Nigerian flag?', 'Taiwo Akinkunmi designed the Nigerian flag.', 'Who made the Nigerian flag?'],
  ['Our world', 'What are the two main rivers in Nigeria?', 'They are the River Niger and the River Benue. They meet at Lokoja.', 'What are the biggest rivers in Nigeria?'],
  ['Our world', 'How many continents are there?', 'Most schools teach seven: Africa, Antarctica, Asia, Europe, North America, South America and Australia, which is also called Oceania.', 'What are the continents?', 'What are the seven continents?', 'Name the continents'],
  ['Our world', 'What is the biggest continent?', 'Asia is the biggest continent. Africa is the second biggest.', 'What is the largest continent?', 'Which continent is the biggest?', 'Which continent is the largest?'],
  ['Our world', 'How many countries are in Africa?', 'There are 54 countries in Africa that are members of the United Nations.', 'How many countries are there in Africa?', 'How many countries does Africa have?'],
  ['Our world', 'What is the longest river in Africa?', 'The Nile is the longest river in Africa. It flows north to the Mediterranean Sea.', 'Which river is the longest in Africa?'],
  ['Our world', 'What is the highest mountain in Africa?', 'Mount Kilimanjaro, in Tanzania, is the highest mountain in Africa.', 'What is the tallest mountain in Africa?'],
  ['Our world', 'What is the highest mountain in the world?', 'Mount Everest is the highest mountain above sea level. It is on the border of Nepal and China.', 'What is the tallest mountain in the world?'],
  ['Our world', 'What are the oceans?', 'There are five oceans: the Pacific, Atlantic, Indian, Southern and Arctic. The Pacific is the biggest.', 'How many oceans are there?', 'Name the oceans'],
  ['Our world', 'What is the biggest ocean?', 'The Pacific Ocean is the biggest ocean.', 'What is the largest ocean?', 'Which ocean is the biggest?'],
  ['Our world', 'What is a desert?', 'A desert is a place where very little rain falls. The Sahara in Africa is the biggest hot desert in the world.'],
  ['Our world', 'What is the equator?', 'The equator is a line drawn on maps around the middle of the Earth. It is halfway between the North Pole and the South Pole.'],
  ['Our world', 'What are the points of a compass?', 'The four main points are north, east, south and west. The sun rises in the east and sets in the west.', 'What are the four directions?'],
  ['Our world', 'What are children\'s rights?', 'Rights are things every child should have. They include food, health care, school, play, being safe and being listened to. They are written in a promise between countries called the Convention on the Rights of the Child.', 'What are the rights of a child?', 'What rights do children have?'],
  ['Our world', 'What is UNICEF?', 'UNICEF is the part of the United Nations that works for children. It helps with health, clean water, school and keeping children safe.'],
  ['Our world', 'What is climate change?', 'The Earth is getting warmer. This is mostly because people burn coal, oil and gas, which puts gases into the air that hold in heat. It can bring more heatwaves, floods and droughts.', 'What is global warming?'],
  ['Our world', 'What is recycling?', 'Recycling means turning old things into new ones. Paper, glass, metal and some plastic can be recycled. It makes less rubbish.'],
  ['Our world', 'How many days are in a year?', 'A normal year has 365 days. A leap year has 366. A leap year comes about every four years.', 'How many days are there in a year?', 'What is a leap year?'],
  ['Our world', 'What is money for?', 'Money is what people swap for things they need. Before money, people swapped one thing for another, such as yams for cloth. That is called trade by barter.', 'What is money?', 'Why do we use money?'],
  // English
  ['English', 'What is a noun?', 'A noun is a naming word. It names a person, place, animal or thing. Teacher, Lagos, goat and book are nouns.'],
  ['English', 'What is a verb?', 'A verb is a doing or being word. Run, eat, sleep and is are verbs. In "The girl runs", the verb is runs.'],
  ['English', 'What is the difference between a noun and a verb?', 'A noun names a person, place, animal or thing. A verb says what someone does or is. In "The dog barks", dog is the noun and barks is the verb.'],
  ['English', 'What is an adjective?', 'An adjective describes a noun. In "a big red bus", big and red are adjectives.'],
  ['English', 'What is an adverb?', 'An adverb often tells you how, when or where something is done. In "She sang loudly", loudly is an adverb.'],
  ['English', 'What is a pronoun?', 'A pronoun takes the place of a noun. I, you, he, she, it, we and they are pronouns.'],
  ['English', 'What is a sentence?', 'A sentence is a group of words that makes complete sense. It starts with a capital letter and ends with a full stop, a question mark or an exclamation mark.'],
  ['English', 'When do I use a capital letter?', 'Use a capital letter to start a sentence, for the word I, and for names of people, places, days and months. For example: On Monday, Ada and I went to Kano.', 'When do we use capital letters?', 'When should I use a capital letter?'],
  ['English', 'What are vowels?', 'The vowels are a, e, i, o and u. The other letters are called consonants. The letter y sometimes sounds like a vowel, as in "my".', 'What is a vowel?'],
  ['English', 'What is the difference between their, there and they\'re?', 'Their means it belongs to them: their house. There is a place: over there. They\'re is short for they are: they\'re playing.', 'What is the difference between there and their?'],
  ['English', 'What is the difference between your and you\'re?', 'Your means it belongs to you: your book. You\'re is short for you are: you\'re kind.'],
  ['English', 'What is the difference between its and it\'s?', 'Its means it belongs to it: the dog ate its food. It\'s is short for it is or it has: it\'s raining.'],
  ['English', 'What is a synonym?', 'A synonym is a word that means the same, or almost the same, as another word. Big and large are synonyms.', 'What are synonyms?'],
  ['English', 'What is an antonym?', 'An antonym is a word that means the opposite of another word. Hot and cold are antonyms.', 'What are antonyms?', 'What is an opposite?'],
  ['English', 'What is a simile?', 'A simile says one thing is like another, using like or as. For example: as brave as a lion.'],
  ['English', 'What is a paragraph?', 'A paragraph is a group of sentences about one idea. When you start a new idea, start a new paragraph.'],
  ['English', 'How can I read better?', 'Read a little every day. Say hard words slowly, one part at a time. Ask what a new word means. Then tell someone what the story was about.', 'How do I get better at reading?', 'How can I improve my reading?'],
];

const DROP = new Set('a an the is are was were am be do does did to of in on at for and or it that this there me my i you your our please can could tell explain what whats mean means meaning about some s re have has get got'.split(' '));
const stem = w => (w.length > 4 ? w.replace(/(?<=..)(?:es|s)$/, '') : w);
// The words that matter. Question words such as who and why are kept, because they change the answer.
export function key(text) {
  const words = String(text).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]/g, ' ').replace(/how many/g, 'howmany').split(/\s+/)
    .map(w => w.replace(/^'+|'+$/g, '')).filter(w => w && (!DROP.has(w) || w.includes("'")));
  return [...new Set(words.map(stem))].sort();
}
const same = (a, b) => a.length === b.length && a.every((w, i) => w === b[i]);
const INDEX = LIBRARY.flatMap(e => [e[1], ...e.slice(3)].map(q => ({ e, k: key(q) })));
const entry = e => ({ topic: e[0], question: e[1], answer: e[2], checked: CHECKED.has(e[1]) });

// A written answer only when every important word matches. Close ones are offered as suggestions.
export function find(text) {
  const k = key(text);
  if (!k.length) return { hit: null, near: [] };
  const hit = INDEX.find(x => same(x.k, k));
  if (hit) return { hit: entry(hit.e), near: [] };
  const near = new Map();
  for (const x of INDEX) {
    const both = x.k.filter(w => k.includes(w)).length, score = both / new Set([...x.k, ...k]).size;
    if (score >= 0.4 && score > (near.get(x.e) || 0)) near.set(x.e, score);
  }
  return { hit: null, near: [...near].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([e]) => e[1]) };
}
