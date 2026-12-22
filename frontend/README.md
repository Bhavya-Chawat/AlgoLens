# AlgoLens frontend

The editor, playback controls and dashboard run in React. Vite serves the development app and proxies API requests. See the [main README](../README.md) for the two-server setup, example inputs, Docker builds and [limitations](../README.md#limitations).

## Local development

Use Node 22.13+ and run the following inside `frontend`.

```sh
npm ci
npm run dev
```

Keep the [backend](../backend/) running in a second terminal with `npm ci` followed by `npm start`. Open the URL printed by Vite. The default API target is `http://127.0.0.1:3000`. If you change the API port, update [vite.config.js](vite.config.js) as well. The backend checks allowed origins and hostnames in [config.js](../backend/config.js).

The install, dev and build scripts copy Pyodide assets into `public/pyodide`. If the Python worker fails to load, check the copy step and the browser Network panel for failed asset requests. Use the same browser origin while testing persisted settings.

## Execution path

1. [EditorView](src/views/EditorView.jsx) loads custom code or a LeetCode snippet. [EditorToolbar](src/components/EditorToolbar.jsx) owns language selection and execution controls.
2. [buildJob](src/engine/buildJob.js) parses argument values, selects an entry point and assembles a job. [useTraceEngine](src/engine/useTraceEngine.js) prepares the selected runtime and submits the job.
3. [Tracers](src/tracers/) run Python and JavaScript in browser workers. Java and C++ use the local API and Docker. The server handles inspection, compilation and trace collection.
4. [frameBuilder](src/core/frameBuilder.js) constructs frames. [beats](src/core/beats.js) groups repeated work for Overview. [stepCue](src/engine/stepCue.js) uses recorded event data for local explanations.
5. [ExecutionCanvas](src/canvas/ExecutionCanvas.jsx) builds the model and requests recognized structures. [Stage](src/viz/ui/Stage.jsx) selects panels. The timeline and inspector share the active frame through [AppContext](src/context/AppContext.jsx).
6. [AuthContext](src/context/AuthContext.jsx) manages the current user. [HistoryDrawer](src/components/HistoryDrawer.jsx) loads private solutions and run metadata on demand.

AI features are optional. Keep the credential header restricted to the allowed AI endpoints in [client.js](src/api/client.js). Do not place provider secrets in Vite settings or bundle them into the client. Hint prompts use [traceAnalyzer](src/engine/traceAnalyzer.js). Story annotations are checked against the recorded model.

## Adding an example

- Add a unique ID, title, category, short learning goal and expected visualization IDs to a topic file under [constants/examples](src/constants/examples/).
- Provide runnable source and named arguments for each supported language. The keys must match the function parameters. A variant may use the same ID in the language tables.
- Review the level and category in [index.js](src/constants/examples/index.js). Update the catalog count in the main README when it changes.
- Run the library tests, then open the example, change an input and inspect the first and last frames. Use the Docker recognition suite for Java or C++ examples.

## Checks

```sh
npm run lint
npm test
npm run build
```

The build writes `dist/`. Static hosting alone does not provide the API. Configure same-origin routing for `/api` before testing a deployed build. Keep the backend on loopback for local development.

For a browser check, start signed out. Load Bubble sort from the DSA library, change the array, run it and then visualise it. Pause, step backward, open Call Stack and return to the editor. Open Last trace and confirm the recording is unchanged. Repeat with an account and verify that Dashboard lists the run. At narrow widths, use the account menu for Dashboard and the side tabs for Code and Inspect.
