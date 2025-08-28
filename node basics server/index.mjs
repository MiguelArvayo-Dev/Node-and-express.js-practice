import http from "node:http"
import findAvailablePort from "./findAvailablePort.mjs"
const server = http.createServer((req, res) => {
  console.log("server is up")
  res.end("hola mundo")
})

const desiredPort = process.argv[2] ?? "3000"

const port = findAvailablePort(desiredPort)

//first patarmeter selects the port, if you choose 0 it will take the next available port
server.listen(0, () => {
  console.log(`access to server http://localhost:${server.address().port}`)
})
