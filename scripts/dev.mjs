import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import "./build.mjs";

const dist = fileURLToPath(new URL("../dist", import.meta.url));
const port = String(process.env.PORT || 4321);
const server = spawn("php", ["-S", `127.0.0.1:${port}`, "-t", dist], { stdio: "inherit" });

server.on("error", (error) => {
  console.error("PHP development server could not start:", error.message);
  process.exitCode = 1;
});

server.on("exit", (code) => {
  process.exitCode = code ?? 0;
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.kill(signal));
}
