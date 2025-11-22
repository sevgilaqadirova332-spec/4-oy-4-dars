const http =  require("http")
const fs = require("fs")


const app = http.createServer((req, res) => {
    if (req.url === "/animals" && req.method === "GET") {
        const fileData = fs.readFileSync("./data/animal.json", "utf-8")

        console.log(fileData);
        
        
    }

if (req.method === "GET" && req.url === "/fruit") {
    const data = read_file("fruit.json");

    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(data));
  }


  if (req.method === "GET" && req.url === "/animal") {
    const data = read_file("animal.json");

    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(data));
    }

 if (req.method === "GET" && req.url === "/car") {
    const data = read_file("car.json");

    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(data));
  }

})


app.listen(3000, () => {
    console.log("Server is runnin at: 3000");
    
})


// car

 

//   fruit

  