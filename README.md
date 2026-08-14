# dumbot

> A funny little robot that tries really, really hard. And fails. Beautifully.

**dumbot** is a side project about a robot that isn't the smartest bolt in the box.
You click somewhere on the map, and the robot *intends* to walk there. It just
doesn't quite make it. And honestly? That's the whole point.

No AI. No machine learning. No "thinking". Just a robot with the navigation
skills of a shopping cart and the confidence of a much better robot.

## What is this?

A tiny browser game / map editor built with **three.js** and **TypeScript**:

- 🗺️ **Map editor** — click a point, click another point, and *boom*: a wall.
  Like drawing with sticks, but with more polygons and fewer sticks.
- 🤖 **A dumb robot** — guide it toward a goal and watch it navigate like it's
  driving while reading a map upside down.
- 🎯 **A goal** — somewhere for the robot to not quite reach.

The robot is *supposed* to be bad at this. If it ever becomes good at it,
someone call me, because that means I accidentally built an AI.

## Why does it exist?

Because not every project needs to change the world. Some just need to walk
into it, bump into a wall, apologize to the wall, and try again.

Also: building a robot that's bad on purpose is way harder than building one
that's good. Dumb on purpose is a surprisingly hard thing to be.

## Stack

- **TypeScript** (strict — stricter than the robot's route planning)
- **three.js** (rendering; the only smart thing in this repo)
- No frameworks, no bundlers, just raw vibes and a `serve` command

## Run it

```sh
npm install
npm run dev
```

Then open `http://localhost:5173`.

You'll see a canvas. It will probably be empty at first.
That's not a bug. That's the robot's internal monologue.

## Project structure

```
src/
  main.ts    # ties everything together (the conductor of the not-orchestra)
  render.ts  # draws the shapes (circles, lines, rectangles)
  types.ts   # contracts & types (the only well-behaved code here)
```

## Roadmap

- [x] Draw shapes
- [ ] Let the robot move
- [ ] Let the robot move *correctly*
- [ ] World peace (stretch goal)

## Jokes

Since you made it this far, here are some bad jokes. You earned them.

**Why did the dumb robot cross the road?**
It didn't. It zigzagged, apologized, and ended up back where it started.

**What's a dumb robot's favorite song?**
"Can't Help Falling in Love" — because it keeps falling.

**How does a dumb robot say goodbye?**
"Where are you going? Wait, where am I going?"

**Why did the robot get confused at the wall?**
Because it kept clicking through it. The wall didn't move. The robot respected that.

**How many dumb robots does it take to change a lightbulb?**
None. It's still trying to find the door.

## License

MIT — see [LICENSE](LICENSE).

Made with love, bad jokes, and a robot that still can't find the goal.
