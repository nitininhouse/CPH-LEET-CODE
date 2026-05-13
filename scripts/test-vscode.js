const { spawnSync } = require("child_process");

const { engines } = require("../package.json");

const vscodeVersion = engines.vscode.replace(/^[^0-9]*/, "");
const command = process.platform === "win32" ? "vscode-test.cmd" : "vscode-test";
const result = spawnSync(command, ["--code-version", vscodeVersion, "--jobs", "1"], {
    stdio: "inherit",
});

process.exit(result.status ?? 1);
