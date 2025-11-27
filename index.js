//str -> The string you want to shorten
//num -> The max number of characters you want to keep

//If the string is longer than num, we cut it down.
//If it is shorter or equal we leave it as it is.

//str.slice(0, num) -> takes only the first num characters.

//If we cut the string we add "..." at the end to show it's truncated

//Return the result: Either the shortened string with "..." or the original string unchanged.

const examples = [
  "A-tisket a-tasket A green and yellow basket",
  "Peter Piper picked a peck of pickled peppers",
  "Absolutely Longer",
  "A-"
];

// Pick a random string from the examples array
let str = examples[Math.floor(Math.random() * examples.length)];

// Choose a random number for truncation (between 1 and str.length)
let num = Math.floor(Math.random() * (str.length + 1));



function truncateString(str, num) {
  if (str.length > num) {
    return str.slice(0, num) + "...";
  } else {
    return str;
  }
}

// Call the function and log the result
let result = truncateString(str, num);
console.log(`Original: "${str}"`);
console.log(`Truncated (${num}): "${result}"`);
