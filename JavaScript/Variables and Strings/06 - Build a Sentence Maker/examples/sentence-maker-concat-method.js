let adjective = "magical";
let noun = "dragon";
let verb = "dancing";
let place = "enchanted forest";
let adjective2 = "enormous";
let noun2 = "chocolate";

// Build the first story using concat()
let firstStory = "Once upon a time, there was a(n) "
  .concat(adjective, " ", noun)
  .concat(" who loved to eat ", noun2)
  .concat(". The ", noun, " lived in a ", place)
  .concat(" and had ", adjective2)
  .concat(" nostrils that blew fire when it was ", verb, ".");

console.log("First story: " + firstStory);

// Reassign variables
adjective = "tiny";
noun = "unicorn";
verb = "singing";
place = "rainbow valley";
adjective2 = "sparkly";
noun2 = "cupcakes";

// Build the second story
let secondStory = "Once upon a time, there was a(n) "
  .concat(adjective, " ", noun)
  .concat(" who loved to eat ", noun2)
  .concat(". The ", noun, " lived in a ", place)
  .concat(" and had ", adjective2)
  .concat(" nostrils that blew fire when it was ", verb, ".");

console.log("Second story: " + secondStory);
