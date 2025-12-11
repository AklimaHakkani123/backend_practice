const http = require("http");
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("home");
  } else if (req.url === "/service") {
    res.end("service");
  } else if (req.url === "/about") {
    res.write("this is first line");
    res.end("about");
  } else {
    res.end("not Found");
  }
});

server.listen(8000, "127.0.0.1", () => {
  console.log("hello hima");
});
