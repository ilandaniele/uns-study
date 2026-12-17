import { rmSync } from "node:fs";
import path from "node:path";

// Fresh Durable Object state for every run. Runs right before the API Worker starts, not as Playwright's
// globalSetup: that one runs once the web servers are up and would delete the database under them.
rmSync(path.resolve(import.meta.dirname, "../../api/.wrangler/e2e"), { recursive: true, force: true });
