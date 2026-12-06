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

Each board note uses a data-item key to select a memory from one shared object. The dialog and gallery reuse the same photo data, while buttons, arrow keys and swipes share one photo-navigation function.

## Credits and assistance

- Concept, layout, visual direction, photo selection and memory writing: Jiachen Huang.
- Developed with support from Codex for coding, review and debugging.
- Camera mark: created with image-generation support following my visual direction.
- Fonts and visual references are listed under **Sources & credits** on the website.
