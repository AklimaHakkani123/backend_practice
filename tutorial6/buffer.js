//chunck length
// const fs = require("fs");
// const ourReadStreaming = fs.createReadStream("./bigdata.txt");
// ourReadStreaming.on("data", (chunck) => {
//   console.log("data chunck:", chunck.length);
// });
// ourReadStreaming.on("end", () => {
//   console.log("finished");
// });
const http = require("http");
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.write("<html><head><title>Form</title></head>");
    res.write(
      "<body><form method='post' action='/process'><input name='message'/></form></body>"
    );
    res.end();
  } else if (req.url === "/process") {
    res.write("this is about page");
    res.end("about");
  } else {
    res.write("not found");
  }
});

server.listen(8000, "127.0.0.1", () => {
  console.log("hello hima");
});
