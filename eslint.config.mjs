import { fileURLToPath } from "node:url";
import config from "@saokt/tooling/eslint";

const apps = ["saokt", "saokt2", "saokt3"].map((name) =>
  fileURLToPath(new URL(`./apps/${name}/`, import.meta.url))
);

const rootConfig = [...config, { settings: { next: { rootDir: apps } } }];
export default rootConfig;
