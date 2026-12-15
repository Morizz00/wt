const http = require("http");
const os = require("os");
const fs = require("fs");

const fd = fs.openSync("demo.txt", "w");
fs.closeSync(fd);
console.log("File opened");
fs.writeFileSync("demo.txt", "Hello World\n");
fs.appendFileSync("demo.txt", "Welcome to Node.js\n");
console.log(fs.readFileSync("demo.txt", "utf8"));
fs.renameSync("demo.txt", "renamed.txt");
console.log("File renamed");

const server = http.createServer(function(req, res) {
 res.writeHead(200, {"Content-Type": "text/html"});
 res.write("<h1>Operating System Information</h1>");
 res.write("<p>Platform: " + os.platform() + "</p>");
 res.write("<p>Architecture: " + os.arch() + "</p>");
 res.write("<p>Hostname: " + os.hostname() + "</p>");
 res.end("<p>OS Type: " + os.type() + "</p>");
});
server.listen(8080);
console.log("Server running at http://localhost:8080");
