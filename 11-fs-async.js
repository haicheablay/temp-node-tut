const { readFile, writeFile } = require("fs");

console.log('start');
readFile("./content/first.txt", "utf8", (err, result) => {
  if (err) {
    console.log(err);
    return;
  }

  const first = result;

  // Read second file
  readFile("./content/second.txt", "utf8", (err, result2) => {
    if (err) {
      console.log(err);
      return;
    }

    const second = result2;

    // Write result file
    writeFile(
      "./content/result-sync.txt",
      `Here is the result : ${first}, ${second}`,
      (err) => {
        if (err) {
          console.log(err);
          return;
        }
        console.log('done with this task');
      }
    );
  });
});

console.log('starting next task')