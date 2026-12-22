# AlgoLens

AlgoLens records a program running on your input and turns the trace into an interactive DSA lesson. Step through a swap, inspect a recursive call or follow a graph traversal. **Running code, replaying traces and inspecting variables use zero AI tokens.** Groq is optional.

![Bubble sort in AlgoLens with code, variable values, sorting bars and playback controls](docs/trace.png)

[Setup](#setup) | [First run](#first-run) | [Your own code](#your-own-code) | [Accounts](#accounts-and-history) | [AI](#optional-groq-assistant) | [Limitations](#limitations) | [Development](#development)

## Setup

Install [Node.js](https://nodejs.org/) 22.13 or later with npm. Node 24 is the tested version. Use a modern desktop browser. The first install needs internet access for packages.

| Language | Execution | Additional requirements |
| --- | --- | --- |
| Python | Pyodide in a browser worker with line tracing | Bundled runtime copied during install |
| JavaScript | Babel instrumentation in a browser worker | None |
| Java | Java 21 debugger (JDI) in a disposable container | Docker running Linux containers |
| C++ | GCC in C++20 mode and GDB in a disposable container | Docker running Linux containers |

Download the repository or clone it.

```sh
git clone https://github.com/Bhavya-Chawat/AlgoLens.git
cd AlgoLens
```

On **Windows**, double-click `start.bat` in the repository root or run `.\start.bat` in PowerShell. It checks the default ports, installs missing dependencies and opens the two development servers. Open [AlgoLens](http://localhost:5173) in your browser.

For **manual setup on Windows, macOS or Linux**, open two terminals in the repository root. Keep both processes running.

Terminal 1 starts the API.

```sh
cd backend
npm ci
npm start
```

Terminal 2 starts the browser app.

```sh
cd frontend
npm ci
npm run dev
```

Open the URL printed by Vite, normally [localhost:5173](http://localhost:5173). The UI forwards `/api` to `127.0.0.1:3000`. Stop each server with Ctrl+C. On subsequent launches you can skip `npm ci` unless dependencies have changed.

### Java and C++

Start [Docker Desktop](https://www.docker.com/products/docker-desktop/) or Docker Engine. The app can prepare a missing image on demand. First-time downloads and builds can take several minutes. To prepare both images ahead of time, run these commands from the repository root.

```sh
docker version
docker build -t algolens/java:1 runner/java
docker build -t algolens/cpp:1 runner/cpp
```

Check [runner status](http://localhost:5173/api/runner/status). With both images available, `images.java` and `images.cpp` should be true. Rebuild an image after modifying its runner source. You do not need Docker to use Python or JavaScript.

## First run

1. Open **DSA library** in the editor. Select **Basics** and search for **Bubble sort**. The library contains 79 examples across 28 topics. Choose a language first and enable its filter to stay in that language.
2. Select the example title to load the code and arguments, or use its eye button to run immediately. Loading an example replaces the current editor contents.
3. Set `arr` to `[5,2,9,1,7,3]`. Press **Visualise** above the code. In Custom mode **Run** shows the console and result without switching to playback.
4. Step to the first swap. Before the assignment, positions 0 and 1 hold 5 and 2. Step again to see their order change. Follow the largest number to the right through the first pass.
5. Choose **Editor** and repeat with `[1,2,3]`. **Last trace** reopens the previous recording without re-executing edited code.

![Editor with Python selected, Run and Visualise controls, and custom function arguments](docs/editor.png)

Try **Binary search** with sorted input, **Fibonacci** with the Call Stack inspector, then **Dijkstra** or **Longest common subsequence**. The difficulty labels are learning suggestions. Language coverage varies by example.

### Reading the visualizer

- The active line and event indicate what is about to run. The snapshot shows recorded state. A change may become visible on the following frame.
- Blue marks reads, amber marks writes or changes, and violet marks pointers. Use the panel chips to open or close views. Drag panel edges to make room.
- Open **Code** or **Inspect** using the side tabs if they are collapsed. Inspect includes Variables, Call Stack, Memory and Outline.
- **Overview** folds repeated work. Expand a group or choose **Full** for individual recorded frames. Frames are numbered from zero. Drag along the timeline to scrub.

| Keyboard control | Action when focus is outside an input or button |
| --- | --- |
| Space | Play or pause |
| Left / Right | Previous or next visible step |
| Home / End | Start or end |
| 1 through 5 | 0.25x, 0.5x, 1x, 2x or 4x |
| Ctrl+K / Cmd+K | Return to the editor |

## Your own code

Select a language above the code. In **Custom**, paste a function and choose its name under **Run as** if automatic detection selects a helper. Use **Auto-Detect Inputs** or **Add Input**. Enter one row per parameter, matching its name exactly.

```python
def first_index(nums, target):
    for i in range(len(nums)):
        if nums[i] == target:
            return i
    return -1
```

| Argument | Value |
| --- | --- |
| `nums` | `[7,2,9,2,5]` |
| `target` | `2` |

Expect index `1`. Change the target to `8` to observe a complete scan returning `-1`. JSON values are the most portable input format. Use double quotes for strings and `null` for missing tree nodes. For a standalone program choose **Script** and supply a runnable top-level script or main entry point. For interactive input, prefer a function with named arguments.

In **LeetCode**, paste a public problem URL such as `https://leetcode.com/problems/two-sum/`, press **Fetch**, then implement the method in the selected language. Review the arguments and press **Visualise**. If import fails, paste your solution into Custom. AlgoLens does not submit to LeetCode or run its hidden tests.

## Accounts and history

Guest use is enabled by default. Open **Sign in > Create account** for saved history. Use 3 to 30 ASCII letters, digits, underscores, periods or hyphens for the username and at least 8 characters for the password. There is no email recovery.

- Signed-in runs that produce frames save code and execution metadata to SQLite on the API host. The default file is `backend/data/algolens.db`. Passwords are stored as salted scrypt hashes and sessions use HttpOnly cookies.
- **Dashboard** or **Account > Dashboard & history** shows activity over the last seven days and metrics from up to 200 recent runs. **Code** searches saved solutions. **Runs** shows executions, errors and truncation. A finished run has no correctness guarantee.
- **Open code** replaces the editor contents. Enter inputs again before running. History stores source and metadata, not a complete replay. By default the server retains up to 300 distinct solutions and 2,000 runs per user.
- Deleting saved code leaves run metadata. **Delete my account and all my data** requires your password and removes server-side account data. Local drafts and the browser's AI key remain after logout. Clear these on shared devices.

## Optional Groq assistant

Open **AI key** (the key icon on compact screens), paste a [Groq API key](https://console.groq.com/keys), and choose **Check & save**. The check retrieves available models. The browser remembers the key in local storage. Use **Remove** to clear it.

**Explain this run** requests a summary and annotations. **Ask for a hint > Get Hint** sends a bounded prompt with code and execution evidence. The debugger supplies the trace. AI responses can be incorrect and provider quotas or charges can apply. Avoid sending private code, inputs or credentials.

For a private server, copy [backend/.env.example](backend/.env.example) to `backend/.env`, set `GROQ_API_KEY` and restart the API. A browser key takes priority. Other users of the server could consume the fallback key's quota. Keep secrets out of Git and frontend configuration.

## Limitations

- **Language support** covers the four runtimes above. Arbitrary packages, browser DOM programs, system APIs, multiple files, interactive terminals, concurrency and advanced language constructs may fail or trace incompletely. Use small, self-contained examples.
- **Recording limits** default to 20,000 steps for Python and JavaScript and 5,000 for Java and C++ in the UI. Output and nested values are capped. Timeouts, large graphs and deep recursion can shorten a trace or slow playback.
- **Visualization** uses heuristics. Unfamiliar data structures may appear as plain variables. Overview folds repeated work, and even Full cannot recover data that was truncated during execution.
- **Security**. Only run code you trust. Browser workers and Docker isolation have limits. This is a local development setup. Keep it on loopback. Public deployment needs a separate security and resource review.
- **Connectivity**. LeetCode imports depend on external access and problem availability. Groq needs network access and a working key. Java and C++ require a reachable Docker daemon and runner images.
- **Storage**. Sign-in history belongs to the configured server. Changing browser origin can hide local drafts and keys. Changing the database changes the available accounts.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Port already in use | Close the previous server you started. The launcher leaves existing processes alone. |
| Sign-in or import fails | Open [API health](http://localhost:5173/api/health). Expect `{"status":"ok"}`. Check the backend terminal and Vite proxy target. |
| Python fails to load | Run `npm ci` in `frontend` and restart Vite to copy Pyodide assets. |
| Java or C++ unavailable | Run `docker version` from the same account as the API. Check for a server section, build the images and restart the API. |
| Wrong function or no visible result | Select the entry point explicitly, match parameter names and reduce the input size. |
| AI requests fail | Recheck the key and provider quota. Local visualization works independently. |

## Development

See the [frontend guide](frontend/README.md) for the trace pipeline, module map and UI checks. Backend configuration is documented in [backend/.env.example](backend/.env.example). Run these from the repository root after installing dependencies.

```sh
npm --prefix backend test
npm --prefix frontend test
npm --prefix frontend run lint
npm --prefix frontend run build
node --test "runner/cpp/test/*.test.mjs" "runner/java/test/sandbox.test.mjs" "runner/test/*.test.mjs"
```

The last command needs both Docker images. Check skipped counts when validating runner coverage. The separate `runner/java/test/java.test.mjs` suite uses a local JDK 21+ outside Docker for repository fixtures. Run `node runner/java/build.mjs` first, then `node --test runner/java/test/java.test.mjs`. Keep the local development runner disabled for user code.

## License

MIT
