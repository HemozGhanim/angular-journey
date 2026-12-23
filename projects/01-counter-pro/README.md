# 01 · Counter Pro

> 🎚️ Level: Foundations · 📅 Finished: 2026-12-23 · ⏱ One evening

A counter, but with some rules. That's the whole idea: take something tiny and build it the way you'd build a real feature.

## What it does

- Counts up and down by a step you pick (1, 5, 10 or 20)
- Never goes below **-50** or above **50**, and the buttons switch off at the limits
- Keeps a history of every change, newest first
- **Undo** takes you back one change, and **Reset** sends you back to 0
- A progress bar shows where you are between min and max

## Run it

```bash
npm install
npx ng serve counter-pro
```

## How it's built

```
counter/
├── counter.store.ts         ← all the rules live here
├── counter.ts / .html       ← shows the counter, sends clicks to the store
└── history-list/
    └── history-list.ts      ← just displays the list it's given
```

The main decision was to keep **all the logic in one service** (`CounterStore`) and keep the components as simple as possible. The counter component doesn't know what "max" means or how undo works. It just asks the store.

Inside the store, every change (+, −, reset) goes through a single private method, `moveTo()`. It clamps the value, skips changes that do nothing, and writes the history entry. I first wrote it with an `if` for each action, then realized that every new action would mean editing it again. Now it doesn't care *why* the value changes, only that it stays in range.

The state is private, and components only get a read-only version (`asReadonly()`). So nobody can call `store.value.set(999)` and skip the limits or the history.

## Two questions I had to answer

**Why `providers: [CounterStore]` in the component instead of `providedIn: 'root'`?**
Because this store belongs to the counter, not to the whole app. Providing it in the component means every `<app-counter>` gets its own fresh store. If I put two counters on the page, each one keeps its own number and history. With `providedIn: 'root'` there would be a single store shared everywhere, and both counters would move together.

**Why keep the logic out of the components?**
So each piece has one job (the Single Responsibility Principle). The store decides *what happens*, and the components only *show it*. That makes the rules easy to find, easy to test without any UI, and reusable. I could build a completely different screen on top of the same store. `HistoryList` is the purest example: it doesn't even know the store exists. It just renders whatever list it receives.

## What I learned

- **Signal or not?** Only things that change and that the screen should react to need to be signals. `min`, `max`, `steps` and the starting value are plain `readonly` values. I tripped over this when I wrote `this.steps()` 😅
- A comparison like `value < max` already *is* a boolean, so there's no need for `? true : false`.
- Clamping a number is two filters in a row: `Math.max(target, min)`, then `Math.min(that, max)`. Each step uses the result of the one before.
- When two methods look almost the same, that's the moment to pull the shared part into one place.
- `private` writable signals plus a public `asReadonly()` is how a store protects its own state.
- `input.required()` and `Record<Type, string>` make TypeScript catch my mistakes before the browser does.

## If I had more time

- Keyboard shortcuts (↑ / ↓ / R / Ctrl+Z)
- Move min, max and steps into an `InjectionToken`, so they're configured from outside
- Unit tests for the store
- Limit the history to the last 10 entries
