# Tessera

A shared pixel canvas for events. People place pixels from their phones, and everyone sees the picture grow on a big screen.

The project has just started, and there is no code yet.

## Layout

- `frontend/`: the web app. React and TypeScript.
- `backend/`: the game server. Java, Spring, Redis.
- `worker/`: saves the canvas to PNG files. Rust.
- `data/`: import of events, statistics, simulator and model. Python.
- `docs/`: technical documentation, such as the event format.

All parts except the backend use [octo-lib](https://github.com/octobit-dev/octo-lib) for pixels. They pin the same version, so they get the same results. Change it everywhere in one pull request.

## Contribute

Work on a branch and open a pull request.

## License

Licensed under the [Apache License, Version 2.0](LICENSE). If you share Tessera or a changed version of it, keep the authors listed in [NOTICE](NOTICE).
