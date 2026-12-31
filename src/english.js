// English practice, marked by code. Each item: [question, choices with the right one first, why].
export const ENGLISH = {
  'Naming and doing words': [
    ['Which word is a noun?', ['market', 'quickly', 'jump'], 'Market names a place, so it is a noun.'],
    ['Which word is a verb?', ['climb', 'river', 'tall'], 'Climb is something you do, so it is a verb.'],
    ['Which word is an adjective? The hungry goat ate the yam.', ['hungry', 'goat', 'ate'], 'Hungry tells you what the goat is like.'],
    ['Which word is a pronoun?', ['she', 'school', 'sing'], 'She takes the place of a name.'],
    ['Which word is the verb? Musa kicked the ball.', ['kicked', 'Musa', 'ball'], 'Kicked is what Musa did.'],
    ['Which word is an adverb? Ada walked slowly.', ['slowly', 'Ada', 'walked'], 'Slowly tells you how Ada walked.'],
  ],
  'Choose the right word': [
    ['The children left ___ bags at school.', ['their', 'there', "they're"], 'The bags belong to them, so it is their.'],
    ['___ going to rain today.', ["It's", 'Its', 'Is'], "It's is short for it is."],
    ['She ___ to school every day.', ['goes', 'go', 'going'], 'With he, she or it we say goes.'],
    ['Yesterday we ___ rice.', ['ate', 'eat', 'eaten'], 'Yesterday is in the past, so we say ate.'],
    ['I have two ___.', ['brothers', 'brother', "brother's"], 'More than one brother is brothers.'],
    ['This is ___ orange.', ['an', 'a', 'two'], 'Use an before a vowel sound, like the o in orange.'],
  ],
  'Full stops and capitals': [
    ['Which sentence is right?', ['My friend lives in Kano.', 'my friend lives in Kano.', 'My friend lives in kano.'], 'A sentence starts with a capital, and Kano is the name of a place.'],
    ['Which sentence is right?', ['Where is my book?', 'Where is my book.', 'where is my book?'], 'A question starts with a capital and ends with a question mark.'],
    ['Which sentence is right?', ['Tomorrow is Friday.', 'Tomorrow is friday.', 'tomorrow is Friday.'], 'Days of the week start with a capital letter.'],
    ['Which sentence is right?', ['Sade and I are friends.', 'Sade and i are friends.', 'sade and I are friends.'], 'Names and the word I are always capitals.'],
    ['Which one is right?', ['We bought yam, rice and beans.', 'We bought yam rice, and, beans.', 'We, bought yam rice and beans.'], 'Commas go between things in a list.'],
    ['Which one means "do not"?', ["don't", 'dont', "do'nt"], 'The mark goes where the letter o was left out.'],
  ],
  'Words and meanings': [
    ['Which word means the same as big?', ['large', 'tiny', 'fast'], 'Large and big mean the same.'],
    ['Which word is the opposite of early?', ['late', 'soon', 'morning'], 'Late is the opposite of early.'],
    ['Which word means the same as happy?', ['glad', 'angry', 'tired'], 'Glad and happy mean almost the same.'],
    ['Which word is the opposite of ancient?', ['modern', 'old', 'broken'], 'Ancient means very old, and modern means new.'],
    ['Which word means a doctor for animals?', ['vet', 'pilot', 'tailor'], 'A vet helps sick animals.'],
    ['Which word means more than one child?', ['children', 'childs', 'childrens'], 'The word changes to children.'],
  ],
};
// Same choices in a new order, so the right answer is not always first.
export function shuffle(list, random = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
