export interface SurveyQuestion {
  id: number;
  question: string;
  options: {
    letter: string;
    text: string;
    style: "V" | "A" | "K";
  }[];
}

export const VAK_QUESTIONS: SurveyQuestion[] = [
  {
    id: 1,
    question: "If I have to learn how to do something, I learn best when I:",
    options: [
      { letter: "a", text: "watch someone show me how.", style: "V" },
      { letter: "b", text: "hear someone tell me how.", style: "A" },
      { letter: "c", text: "try to do it myself.", style: "K" },
    ],
  },
  {
    id: 2,
    question: "When I read, I often find that I:",
    options: [
      { letter: "a", text: "visualize what I am reading in my mind's eye.", style: "V" },
      { letter: "b", text: "read aloud or hear the words inside my head.", style: "A" },
      { letter: "c", text: 'fidget and try to "feel" the content.', style: "K" },
    ],
  },
  {
    id: 3,
    question: "When asked to give directions, I:",
    options: [
      { letter: "a", text: "see the actual places in my mind as I say them or prefer to draw them.", style: "V" },
      { letter: "b", text: "have no difficulty in giving them verbally.", style: "A" },
      { letter: "c", text: "have to point or move my body as I give them.", style: "K" },
    ],
  },
  {
    id: 4,
    question: "If I am unsure how to spell a word, I:",
    options: [
      { letter: "a", text: "write it in order to determine if it looks right.", style: "V" },
      { letter: "b", text: "spell it out loud in order to determine if it sounds right.", style: "A" },
      { letter: "c", text: "write it in order to determine if it feels right.", style: "K" },
    ],
  },
  {
    id: 5,
    question: "When I write, I:",
    options: [
      { letter: "a", text: "am concerned with how neat and well spaced my letters and words appear.", style: "V" },
      { letter: "b", text: "often say the letters and words to myself.", style: "A" },
      { letter: "c", text: "push hard on my pen or pencil and can feel the flow of the words or letters as I form them.", style: "K" },
    ],
  },
  {
    id: 6,
    question: "If I had to remember a list of items, I would remember it best if I:",
    options: [
      { letter: "a", text: "wrote them down.", style: "V" },
      { letter: "b", text: "said them over and over to myself.", style: "A" },
      { letter: "c", text: "moved around and used my fingers to name each item.", style: "K" },
    ],
  },
  {
    id: 7,
    question: "I prefer teachers who:",
    options: [
      { letter: "a", text: "use the board or overhead projector while they lecture.", style: "V" },
      { letter: "b", text: "talk with a lot of expressions.", style: "A" },
      { letter: "c", text: "use hands-on activities.", style: "K" },
    ],
  },
  {
    id: 8,
    question: "When trying to concentrate, I have a difficult time when:",
    options: [
      { letter: "a", text: "there is a lot of clutter or movement in the room.", style: "V" },
      { letter: "b", text: "there is a lot of noise in the room.", style: "A" },
      { letter: "c", text: "I have to sit still for any length of time.", style: "K" },
    ],
  },
  {
    id: 9,
    question: "When solving a problem, I:",
    options: [
      { letter: "a", text: "write or draw diagrams to see it.", style: "V" },
      { letter: "b", text: "talk myself through it.", style: "A" },
      { letter: "c", text: "use my entire body or move objects to help me think.", style: "K" },
    ],
  },
  {
    id: 10,
    question: "When given written instructions on how to build something, I:",
    options: [
      { letter: "a", text: "read them silently and try to visualize how the parts will fit together.", style: "V" },
      { letter: "b", text: "read them out loud and talk to myself as I put the parts together.", style: "A" },
      { letter: "c", text: "try to put the parts together first and read later.", style: "K" },
    ],
  },
  {
    id: 11,
    question: "To keep occupied while waiting, I:",
    options: [
      { letter: "a", text: "look around, stare, or read.", style: "V" },
      { letter: "b", text: "talk or listen to others.", style: "A" },
      { letter: "c", text: "walk around, manipulate things with my hands, or move / shake my feet as I sit.", style: "K" },
    ],
  },
  {
    id: 12,
    question: "If I had to verbally describe something to another person, I would:",
    options: [
      { letter: "a", text: "be brief because I do not like to talk at length.", style: "V" },
      { letter: "b", text: "go into great detail because I like to talk.", style: "A" },
      { letter: "c", text: "gesture and move around while talking.", style: "K" },
    ],
  },
  {
    id: 13,
    question: "If someone were verbally describing something to me, I would:",
    options: [
      { letter: "a", text: "try to visualize what they were saying.", style: "V" },
      { letter: "b", text: "enjoy listening but want to interrupt and talk to myself.", style: "A" },
      { letter: "c", text: "become bored if their description got too long and detailed.", style: "K" },
    ],
  },
  {
    id: 14,
    question: "When trying to recall names, I remember:",
    options: [
      { letter: "a", text: "faces but forget names.", style: "V" },
      { letter: "b", text: "names but forget faces.", style: "A" },
      { letter: "c", text: "the situation that I met the person other than the person's name or face.", style: "K" },
    ],
  },
];
