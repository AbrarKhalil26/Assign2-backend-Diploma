const path = require("node:path");
const fs = require("node:fs");
const os = require("node:os");
const { EventEmitter } = require("node:events");
const event = new EventEmitter();
// ------------------------------------------------
// 1. Write a function that logs the current file path and directory.

function getCurrentPath() {
  console.log("The current file path and directory:", {
    File: __filename,
    Dir: __dirname,
  });
}
getCurrentPath();

// ------------------------------------------------
// 2. Write a function that takes a file path and returns its file name.

function getFileName(url) {
  console.log("The file name: ", path.basename(url));
  console.log("The file name: ", path.basename(__filename));
}
getFileName("/user/files/report.pdf");

// ------------------------------------------------
// 3. Write a function that builds a path from an object.

function buildPath(obj) {
  console.log("builds a path from an object: ", path.format(obj));
}
buildPath({
  dir: "/folder",
  name: "app",
  ext: ".js",
});

// ------------------------------------------------
// 4. Write a function that returns the file extension from a given file path.

function getFileExt(filePath) {
  console.log("The file extension: ", path.extname(filePath));
  console.log("The file extension: ", path.parse(filePath).ext);
}
getFileExt("/docs/readme.md");

// ------------------------------------------------
// 5. Write a function that parses a given path and returns its name and ext.

function getNameAndExt(url) {
  const result = path.parse(url);
  console.log("Name and Extension File:", {
    Name: result.name,
    Ext: result.ext,
  });
}
getNameAndExt("/home/app/main.js");

// ------------------------------------------------
// 6. Write a function that checks whether a given path is absolute.

const isAbsolute = (url) => path.isAbsolute(url);
console.log("Is path absolute?", isAbsolute("/home/user/file.txt"));

// ------------------------------------------------
// 7. Write a function that joins multiple segments

const multiSegments = (...segments) => path.join(...segments);
console.log("Multiple segments:", multiSegments("src", "components", "App.js"));

// ------------------------------------------------
// 8. Write a function that resolves a relative path to an absolute one.

const resolvePath = (url) => path.resolve(url);
console.log("Resolve Path:", resolvePath("./index.js"));

// ------------------------------------------------
// 9. Write a function that joins two paths.

console.log(
  "The result of the correlation of two paths:",
  multiSegments("/folder1", "folder2/file.txt ")
);

// ------------------------------------------------
// 10. Write a function that deletes a file asynchronously.

// const deleteFile = (file) => fs.unlink(file);
// console.log(deleteFile('./path/to/file.txt'));

// ------------------------------------------------
// 11. Write a function that creates a folder synchronously.

// const createFile = (folder) => {
//   fs.mkdirSync(folder);
//   return "Success";
// };
// console.log(createFile("data.txt"));

// ------------------------------------------------
// 12. Create an event emitter that listens for a "start" event and logs a welcome message.

event.on("start", () => {
  console.log("Welcome event triggered!");
});
event.emit("start");

// ------------------------------------------------
// 13. Emit a custom "login" event with a username parameter.

event.on("login", (username) => {
  console.log("User logged in :", username);
});
event.emit("login", "Ahmed");

// ------------------------------------------------
// 14. Read a file synchronously and log its contents.

// const readFile = (pathFile) => fs.readFileSync(pathFile, {encoding:'utf-8'})
// console.log(readFile('./notes.txt'));

// ------------------------------------------------
// 15. Write asynchronously to a file.

// const writeFS = (pathFile) =>
//   fs.writeFile(pathFile, "Async save\n", { flag: "a" }, (err) =>
//     console.log(err ? err : "Success")
//   );
// writeFS("./async.txt");

// ------------------------------------------------
// 16. Check if a directory exists.

// console.log(fs.existsSync("./notes.txt") ? true : false);

// ------------------------------------------------
// 17. Write a function that returns the OS platform and CPU architecture.

function getSystemInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch(),
  };
}

console.log(getSystemInfo());
