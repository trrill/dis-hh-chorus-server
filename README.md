# dis-hh-chorus-server# dis-hh-chorus-server

Socket.io relay server for the 2014 Holly Herndon *Chorus* remix piece by Adam Harvey and Simone Niquille, originally published as a DIS Magazine interactive story entitled "[Sonic Roulette](https://dismagazine.com/disco/59592/sonic-chatroulette/)".

The original server at `70.32.99.212:3000` went offline. This is a minimal modern replacement that restores the piece's real-time multiplayer behavior: shared cursors, presence count, and broadcast audio triggers across visitors.

## What it does

Three socket events, fanned out to all connected clients:

- `client_connected` — registers a user (id, name, color, position)
- `update_coords` — broadcasts a user's mouse position
- `on_user_click` — relays a sample trigger so other visitors hear what you played

User state is held in memory and cleared on disconnect. No persistence.

## Running locally

```bash
npm install
npm start
```

Server listens on `PORT` env var, or `3000` by default.

## Deployment

Deployed on Render's free tier. Pushes to `main` auto-deploy.

## Client

Point the original HTML's two `io.connect()` calls and the `socket.io.js` script tag at this server's URL over HTTPS.

## Credits

Original piece: Holly Herndon, *Chorus* (2014), remix by [Adam Harvey](http://ahprojects.com) and [Simone Niquille](http://s-c-n.biz) for [RVNG Intl.](https://igetrvng.com/shop/chorus-holly-herndon/)

Server restoration: 2026 by Nick Scholl ([@trrill](https://github.com/trrill)).