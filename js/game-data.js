/*
 * game-data.js
 * Everything the "Campus Walk" page says lives here, so you can edit the
 * content without touching the game logic in game.js.
 *
 * Map legend:
 *   T = tree (blocked)   W = pond (blocked)   # = path   . = grass
 *   S = start            A-F = stops (see STOPS below)
 */
const MAP = [
  "TTTTTTTTTTTTT",
  "T.A...#...B.T",
  "T.....#.....T",
  "T##########.T",
  "T.....#..WW.T",
  "T.C...S..WWDT",
  "T.....#.....T",
  "T.E...#...F.T",
  "TTTTTTTTTTTTT",
];

// [YOUR TEXT HERE] replace every [bracketed] item with your own details.
const STOPS = {
  A: {
    icon: "📚",
    name: "The Library",
    stamp: "Education",
    text: "Where the studying happens.",
    items: [
      "[University name], [program], [year]",
      "Courses I liked: SITE 1101, [another course]",
      "[High school name], [graduation year]",
    ],
  },
  B: {
    icon: "💻",
    name: "Computer Lab",
    stamp: "Code",
    text: "Things I can actually build with.",
    items: [
      "HTML & CSS: built this site from scratch",
      "JavaScript: the map you're walking on",
      "Git & GitHub: every change is a commit",
      "[Another skill]",
    ],
  },
  C: {
    icon: "🤖",
    name: "Robotics Workshop",
    stamp: "Robots",
    text: "Project 3 lived here.",
    items: [
      "[What the robot had to do]",
      "[Your role on the team]",
      "[One thing that went wrong and how you fixed it]",
    ],
  },
  D: {
    icon: "🌍",
    name: "Language Pier",
    stamp: "Languages",
    text: "Languages I speak (the human kind).",
    items: ["[Language] – native", "[Language] – fluent", "[Language] – learning"],
  },
  E: {
    icon: "🏅",
    name: "Club House",
    stamp: "Activities",
    text: "Stuff I do outside of class.",
    items: ["[Club / team / volunteering]", "[Competition or event]", "[Job or internship, if any]"],
  },
  F: {
    icon: "☕",
    name: "Corner Café",
    stamp: "Me",
    text: "The off-duty version.",
    items: ["[Hobby]", "[Another hobby]", "[A fun fact about you]"],
  },
};
