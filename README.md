# Framed Little Joys

CCT360 Project 3: Expressive Interfaces · Jiachen Huang · Fall 2026

## Why I made it

Some of my favorite parts of 2026 were pretty ordinary: dinner with my parents, making a cake for the first time, seeing friends, and getting to show my roommate around my hometown. I take photos so these little moments don't disappear into my camera roll. This site gives them a place to stay, like a frame I can come back to.

## Take a look around

Click **Open my frame** to see the memory board. Pick a note to open its photos and story, then flip it to read how the moment felt. In a memory, use the arrows, keyboard arrows, or a horizontal swipe to move between photos. Double-click a photo to zoom in, and press **Escape** to close the note. The Gallery lets you browse all the photos together; the About section opens like a small letter.

## How it fits the brief

- **States:** The site moves from the opening note to the board, an open memory, and the feeling side of that memory. Gallery and About add two more ways to explore the collection.
- **Interaction:** Notes open on click; photos respond to buttons, arrow keys, and swipes; double-click zooms; **Escape** closes the memory.
- **Motion:** The opening, photo changes, note flip, and gallery scrolling use simple transitions or animations.
- **Responsive:** The board, memory view, and gallery adjust for smaller screens.

## Files

- `index.html` holds the opening note, board, gallery, About letter, and source credits.
- `styles.css` controls the colors, layout, responsive changes, and motion.
- `script.js` connects each note to its story and photos, and handles the interactions.
- `assets/` contains the photos and camera mark.

The JavaScript uses the parts we've been learning in class: selecting page elements, keeping the memories in one object, listening for clicks and keys, and changing CSS classes to show each state.

## A note on making it

I came in with the concept, page layout, visual direction, and a rough HTML/CSS/JS framework, then refined it as I worked through the interactions. The colors, photos, memory writing, and hand-drawn camera style are mine. Codex helped with some implementation and debugging, and image generation helped make the camera mark in that style. Fonts, photo credits, and the letter-paper reference are listed under **Sources & credits** at the bottom of the site.
