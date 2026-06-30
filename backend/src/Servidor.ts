import { app } from "./app.js";

const host = process.env.HOST ?? "localhost";
const port = Number(process.env.PORT) || 4005;
  
app.listen(port, host, () => {
  console.log(`API disponivel em http://${host}:${port} e http://${host}:${port}/api . \nPressione Ctrl+C para encerrar.`);
});