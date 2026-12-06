// DATA
// I keep the story and photos together, so the note and its detail view stay in sync.
const memories = {
  friends: {
    title: 'The first night of 2026',
    about: 'I spent the first night of 2026 with my closest friends. We stayed up until the early hours and watched the fireworks together. This year, I also tried a disposable camera with friends for the first time.',
    feeling: 'The fireworks were so beautiful, and I was just happy to be there with everyone. The disposable-camera photos came out a little blurry and imperfect. I love them that way.',
    photos: [
      { src: 'assets/new-year-with-friends.jpg', alt: 'A late night with friends on New Year’s Eve' },
      { src: 'assets/quicksnap-friends.jpg', alt: 'My first disposable-camera photos with friends' }
    ]
  },
  family: {
    title: 'One more dinner at home',
    about: 'Before I flew back to Canada, I had one more dinner with my parents. We ate the kind of home-cooked food we always have.',
    feeling: 'It wasn’t a fancy dinner. It was the familiar food we always have, and that made it feel even warmer. I was touched by that last meal with them before I left.',
    photos: [{ src: 'assets/parents-last-dinner.jpg', alt: 'Dinner with my parents before returning to Canada' }]
  },
  plate: {
    title: 'A plate from Jingdezhen',
    about: 'I painted this plate in Jingdezhen, then waited to see how it would look after firing. These photos show my drawing and the finished plate.',
    feeling: 'Seeing my drawing on the finished plate made me so happy. I love having something from that trip that I made with my own hands.',
    photos: [
      { src: 'assets/jingdezhen-drawing.jpg', alt: 'My drawing on a plate before firing' },
      { src: 'assets/jingdezhen-finished.jpg', alt: 'The finished plate after firing' }
    ]
  },
  cake: {
    title: 'My first matcha-yuzu Basque cheesecake',
    about: 'I made my first Basque cheesecake with matcha and yuzu. These photos show the process and how it turned out.',
    feeling: 'It tasted so good. I was proud that my first try turned out this well, and I wanted another slice right away.',
    photos: [
      { src: 'assets/basque-cake-process.png', alt: 'Making my first matcha-yuzu Basque cheesecake' },
      { src: 'assets/basque-cake-finished.png', alt: 'My finished matcha-yuzu Basque cheesecake' }
    ]
  },
  work: {
    title: 'A work meeting, and two lovely coworkers',
    about: 'At my advertising-agency internship, I joined a meeting with people from the L’Oréal group. Later, during my last internship in China, I met two coworkers who made a new place feel less empty.',
    feeling: 'That meeting made me feel grown-up all of a sudden. I’m grateful to those two coworkers, too. They made a new and sometimes lonely place feel much lighter.',
    photos: [
      { src: 'assets/internship-meeting.jpg', alt: 'An internship meeting at an advertising agency' },
      { src: 'assets/internship-friends.jpg', alt: 'Two coworkers from my last internship in China' }
    ]
  },
  'hong-kong': {
    title: 'The Hong Kong egg tart',
    about: 'I first had this egg tart in Hong Kong before leaving China. Years later, I had it again when I went back.',
    feeling: 'I hadn’t been back to Hong Kong in so long. Having that egg tart again brought everything back, and made me miss the city even more.',
    photos: [{ src: 'assets/hong-kong-egg-tart.jpg', alt: 'The egg tarts I had missed for years' }]
  },
  birthday: {
    title: 'A birthday full of little surprises',
    about: 'For my birthday, I had dinner at a Thai restaurant. People wished me a happy birthday in their language, and my roommate surprised me with this blue cake.',
    feeling: 'I felt so lucky that people celebrated me in a language of their own. I love the blue flowers, and the cake surprise made me feel really cared for.',
    photos: [
      { src: 'assets/thai-birthday-polaroid.jpg', alt: 'A birthday Polaroid from my friends' },
      { src: 'assets/surprise-birthday-cake.jpg', alt: 'A blue birthday cake surprise from my roommate' }
    ]
  },
  skiing: {
    title: 'The day I learned to ski',
    about: 'I had been trying so hard to learn how to ski. That day, I finally started to get the hang of it, and took a photo I really love.',
    feeling: 'I felt so proud of myself. After all that practice, it finally started to feel good.',
    photos: [{ src: 'assets/ski-day.jpg', alt: 'A photo from the day skiing finally felt good' }]
  },
  changsha: {
    title: 'Back home in Changsha',
    about: 'My roommate came to my hometown, Changsha, and I spent days planning where to take them. While I was applying for internships, my sister’s dog kept me company. On my first morning home for summer, my own dog was waiting outside my door.',
    feeling: 'I loved showing my roommate the city I grew up in. When I was tired from applications, my sister’s dog kept me company. And seeing my own dog waiting outside my door felt like being home again.',
    photos: [
      { src: 'assets/changsha-with-roommate.jpg', alt: 'Showing my roommate around my hometown, Changsha' },
      { src: 'assets/sisters-dog.jpg', alt: 'My sister’s dog keeping me company while I applied for internships' },
      { src: 'assets/hometown-dog.jpg', alt: 'My dog waiting outside my door on my first morning back home' }
    ]
  }
};

const opening = document.querySelector('#opening');
const siteShell = document.querySelector('#site-shell');
const memoryWindow = document.querySelector('#memory-dialog');
const photoArea = document.querySelector('#dialog-art');
const photoStage = document.querySelector('#photo-stage');
const memoryCard = document.querySelector('.memory-card');
const flipButton = document.querySelector('#turn-note');
const memoryPhoto = document.querySelector('#memory-photo');
const photoControls = document.querySelector('#photo-controls');
const photoCount = document.querySelector('#photo-count');
const dialogClose = document.querySelector('#dialog-close');
const galleryViewport = document.querySelector('#gallery-viewport');
const galleryTrack = document.querySelector('#gallery-track');
let activePhoto = 0;
let currentMemory;
let lastFocusedPage;
let swipeStart;

// GALLERY
// The gallery uses these same photos; I don't have to keep a separate list in sync.
const allPhotos = Object.values(memories).flatMap((memory) => memory.photos);

allPhotos.forEach((photo) => {
  const frame = document.createElement('figure');
  frame.className = 'gallery-photo'; // CSS uses this class for the frame around each generated image.

  const image = document.createElement('img');
  image.src = photo.src;
  image.alt = photo.alt;
  image.loading = 'lazy';
  image.decoding = 'async';
  frame.append(image);
  galleryTrack.append(frame);
});

// DIALOG
// I clear zoom in one place, so the next photo or memory always starts at its normal size.
function resetPhotoZoom() {
  memoryPhoto.classList.remove('is-zoomed');
  photoArea.classList.remove('is-zoomed');
  memoryCard.classList.remove('is-photo-zoomed');
}

function closeMemory() {
  memoryWindow.hidden = true;
  swipeStart = null;
  resetPhotoZoom();
  // When the note closes, I send focus back to the card that opened it so keyboard users can carry on from there.
  if (lastFocusedPage) lastFocusedPage.focus();
}

function showPhoto(index) {
  // With 2 photos, Previous from photo 0 gives -1. Adding 2 makes it 1, and % 2 keeps it on the last photo.
  activePhoto = (index + currentMemory.photos.length) % currentMemory.photos.length;
  const photo = currentMemory.photos[activePhoto];
  memoryPhoto.src = photo.src;
  memoryPhoto.alt = photo.alt;
  photoCount.textContent = `${activePhoto + 1} / ${currentMemory.photos.length}`;
  resetPhotoZoom();
}

document.querySelector('#open-board').addEventListener('click', () => {
  opening.hidden = true;
  siteShell.hidden = false;
});

document.querySelectorAll('.memory-page').forEach((page) => {
  page.addEventListener('click', () => {
    // For example, data-item="plate" points to memories.plate; that record fills this note's title, story, and photos.
    lastFocusedPage = page;
    currentMemory = memories[page.dataset.item];
    const memory = currentMemory;
    document.querySelector('#dialog-title').textContent = memory.title;
    document.querySelector('#dialog-kicker').textContent = 'WHAT HAPPENED';
    document.querySelector('#dialog-story').textContent = memory.about;
    flipButton.textContent = 'Flip to how it felt';
    flipButton.setAttribute('aria-pressed', 'false');
    document.querySelector('#dialog-content').classList.remove('is-flipped');
    resetPhotoZoom();
    photoControls.hidden = memory.photos.length < 2;
    showPhoto(0);

    memoryWindow.hidden = false;
    dialogClose.focus();
  });
});

flipButton.addEventListener('click', () => {
  const showFeeling = flipButton.getAttribute('aria-pressed') !== 'true';

  document.querySelector('#dialog-kicker').textContent = showFeeling ? 'HOW IT FELT' : 'WHAT HAPPENED';
  document.querySelector('#dialog-story').textContent = showFeeling ? currentMemory.feeling : currentMemory.about;
  flipButton.textContent = showFeeling ? 'Back to what happened' : 'Flip to how it felt';
  flipButton.setAttribute('aria-pressed', String(showFeeling));
  // is-flipped tells the CSS to animate the flip and style the feeling side of the note.
  document.querySelector('#dialog-content').classList.toggle('is-flipped', showFeeling);
});

// PHOTO NAVIGATION
document.querySelector('#previous-photo').addEventListener('click', () => showPhoto(activePhoto - 1));
document.querySelector('#next-photo').addEventListener('click', () => showPhoto(activePhoto + 1));

dialogClose.addEventListener('click', closeMemory);

memoryWindow.addEventListener('click', (event) => {
  if (event.target === memoryWindow) closeMemory();
});

// DIALOG KEYBOARD CONTROLS
// Escape closes the note, the arrows change photos, and Tab stays inside while it is open.
document.addEventListener('keydown', (event) => {
  if (memoryWindow.hidden) return;

  if (event.key === 'Escape') {
    event.preventDefault();
    closeMemory();
    return;
  }

  if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') && currentMemory.photos.length > 1) {
    event.preventDefault();
    showPhoto(activePhoto + (event.key === 'ArrowRight' ? 1 : -1));
    return;
  }

  if (event.key !== 'Tab') return;

  const focusableItems = [...memoryCard.querySelectorAll(
    'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )].filter((item) => !item.closest('[hidden]') && item.getClientRects().length > 0);
  const firstItem = focusableItems[0];
  const lastItem = focusableItems[focusableItems.length - 1];

  if (!firstItem || !lastItem) return;

  // If focus slips out, I bring it back into the open note instead of the page behind it.
  if (!memoryCard.contains(document.activeElement)) {
    event.preventDefault();
    (event.shiftKey ? lastItem : firstItem).focus();
  } else if (event.shiftKey && document.activeElement === firstItem) {
    event.preventDefault();
    lastItem.focus();
  } else if (!event.shiftKey && document.activeElement === lastItem) {
    event.preventDefault();
    firstItem.focus();
  }
});

// GALLERY NAVIGATION
document.querySelector('#gallery-previous').addEventListener('click', () => {
  galleryViewport.scrollBy({ left: -galleryViewport.clientWidth * .78, behavior: 'smooth' });
});
document.querySelector('#gallery-next').addEventListener('click', () => {
  galleryViewport.scrollBy({ left: galleryViewport.clientWidth * .78, behavior: 'smooth' });
});

// ZOOM
// I toggle is-zoomed on the image and art, and is-photo-zoomed on the card; CSS uses them to make room for the photo.
photoArea.addEventListener('dblclick', (event) => {
  if (event.target !== memoryPhoto) return;

  event.preventDefault();
  const shouldZoom = !memoryPhoto.classList.contains('is-zoomed');
  photoArea.classList.toggle('is-zoomed', shouldZoom);
  memoryCard.classList.toggle('is-photo-zoomed', shouldZoom);
  memoryPhoto.classList.toggle('is-zoomed', shouldZoom);
});

// PHOTO SWIPE
// I wanted the photos to feel easy to flip through; pan-y keeps regular page scrolling available too.
photoStage.addEventListener('pointerdown', (event) => {
  if (event.target !== memoryPhoto || currentMemory.photos.length < 2 || memoryPhoto.classList.contains('is-zoomed')) return;
  swipeStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  // I first captured the swipe on the whole stage, and double-click zoom stopped working. Capturing on the photo lets both gestures work.
  memoryPhoto.setPointerCapture(event.pointerId);
});

photoStage.addEventListener('pointerup', (event) => {
  if (!swipeStart || swipeStart.pointerId !== event.pointerId) return;

  const horizontalDistance = event.clientX - swipeStart.x;
  const verticalDistance = event.clientY - swipeStart.y;
  swipeStart = null;

  if (Math.abs(horizontalDistance) < 55 || Math.abs(horizontalDistance) < Math.abs(verticalDistance)) return;
  showPhoto(activePhoto + (horizontalDistance < 0 ? 1 : -1));
});

photoStage.addEventListener('pointercancel', () => {
  swipeStart = null;
});
