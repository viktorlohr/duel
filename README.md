# Duel (WIP)

A 2-player turn based game inspired by a popular board game.

## Preview

[Here is a preview](https://duel-blush.vercel.app/) of the main branch's current state.

> [!WARNING]
> Keep in mind that the project is in early development and does not provide a
> meaningful experience yet.

## Architecture

The architecture follows the pattern "Functional Core, Imperative Shell".
The core logic is driven by a state-reducer.

## Tech Stack

React + TypeScript

## Development Process

The game is developed feature by feature. Pure logic is being implemented test first.
Once complete, a feature is tested end-to-end using the React Testing Library.

## Roadmap

- [ ] Implement a simplified version of the game playable on a single device.
- [ ] Connect a FireBase to be able to share game actions across clients.
      Moves are being validated client-side which assumes trust.
- [ ] Connect a backend with REST-API that validates moves.
