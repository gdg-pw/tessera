# frontend

The web app: the canvas on a phone, the view for the big screen and the organizer panel.

- `src/api/`: connection to the backend, and a mock of it
- `src/canvas/`: drawing the canvas with octo-lib
- `src/pages/`: phone, big screen and organizer panel

## Run it

You need Node 22.12 or newer.

```sh
npm ci
npm run dev
```

To open it on a phone in the same Wi-Fi network, run `npm run dev -- --host` and use the Network address.

Before a pull request, run `npm run lint` and `npm run build`.
