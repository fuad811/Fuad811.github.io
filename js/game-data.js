/*
 * game-data.js
 * Everything the "Campus Walk" page says lives here, so you can edit the
 * content without touching the game logic in game.js.
 *
 * Map legend:
 *   T = tree (blocked)   W = pond (blocked)   # = path   . = grass
 *   S = start            A-G = stops (see STOPS below)
 */
const MAP = [
  "TTTTTTTTTTTTT",
  "T.A.G.#...B.T",
  "T.....#.....T",
  "T##########.T",
  "T.....#..WW.T",
  "T.C...S..WWDT",
  "T.....#.....T",
  "T.E...#...F.T",
  "TTTTTTTTTTTTT",
];

const STOPS = {
  A: {
    icon: "📚",
    name: "The Library",
    stamp: "Education",
    text: "Where the studying happens.",
    items: [
      "ADA University, Computer Engineering, 1st year",
      "Taking SITE 1101: Principles of Information Systems",
      "Finished school with a gold medal",
    ],
  },
  B: {
    icon: "💻",
    name: "Computer Lab",
    stamp: "Code",
    text: "Things I can build with.",
    items: [
      "HTML & CSS: this website",
      "JavaScript: the map you're walking on",
      "Git & GitHub: every change is a commit",
      "Logic gates: built NOT, OR and XOR (Project 1)",
    ],
  },
  C: {
    icon: "🤖",
    name: "Robotics Workshop",
    stamp: "Robots",
    text: "Project 3 lived here.",
    items: [
      "We wrote code for a robot to move along a black line",
      "Also here: Hour of Code, where I taught children how to build algorithms",
    ],
  },
  D: {
    icon: "🏆",
    name: "Trophy Pier",
    stamp: "Awards",
    text: "Results I'm proud of.",
    items: [
      "Sabahın Alimləri 2025: 2nd place",
      "Swimming, republic championship: 3rd place",
    ],
  },
  E: {
    icon: "🏅",
    name: "Club House",
    stamp: "Clubs",
    text: "Where my evenings go.",
    items: [
      "Speak for Youth club: Vice-president",
      "Mental Health club: Speaker",
      "Chess club: Event organizer",
    ],
  },
  F: {
    icon: "☕",
    name: "Corner Café",
    stamp: "Me",
    text: "The off-duty version.",
    items: [
      "Guitarist for more than 4 years",
      "Rubik's cube in under 40 seconds",
      "Former swimmer",
      "Turning 18 on 18 December",
    ],
  },
  G: {
    icon: "🎓",
    name: "Test Center",
    stamp: "Test Scores",
    text: "Strong results from my school journey.",
    items: [
      "SAT: 1500",
      "IELTS: 7.5",
    ],
  },
};
