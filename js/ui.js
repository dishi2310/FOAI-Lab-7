/**
 * ui.js
 * Handles all DOM manipulation, loading states, and error states.
 */

export function showLoader(cardId) {
  document.querySelector(`#${cardId}-loader`).classList.remove('hidden');
  document.querySelector(`#${cardId}-content`).style.opacity = '0.3';
  document.querySelector(`#${cardId}-error`).classList.add('hidden');
}

export function hideLoader(cardId) {
  document.querySelector(`#${cardId}-loader`).classList.add('hidden');
  document.querySelector(`#${cardId}-content`).style.opacity = '1';
}

export function showError(cardId, message) {
  const errorEl = document.querySelector(`#${cardId}-error`);
  errorEl.textContent = message;
  errorEl.classList.remove('hidden');
  hideLoader(cardId);
}

// 1. Dog UI
export function renderDog(imageUrl) {
  const content = document.getElementById('dog-content');
  
  // Parse breed from URL: https://images.dog.ceo/breeds/hound-afghan/n02088537_6259.jpg
  // The breed is the text after "breeds/" and before the next "/"
  let breedName = 'Unknown Breed';
  try {
    const parts = imageUrl.split('/');
    const breedPart = parts[parts.indexOf('breeds') + 1];
    if (breedPart) {
      // Replace dashes with spaces
      breedName = breedPart.replace('-', ' ');
    }
  } catch(e) {
    console.warn("Could not parse breed from URL");
  }

  content.innerHTML = `
    <div class="dog-image-container">
      <img src="${imageUrl}" alt="A cute dog" class="dog-image">
    </div>
    <div class="breed-badge">${breedName}</div>
  `;
  
  // Show copy URL button
  document.getElementById('btn-copy-dog').classList.remove('hidden');
  
  // Save URL as dataset on button for easy copying later
  document.getElementById('btn-copy-dog').dataset.url = imageUrl;
}

// 2. Joke UI
export function renderJoke(joke) {
  const content = document.getElementById('joke-content');
  content.innerHTML = `
    <div class="joke-setup">${joke.setup}</div>
    <div class="joke-punchline">${joke.punchline}</div>
  `;
  document.getElementById('btn-next-joke').classList.remove('hidden');
}

// 3. User UI
export function renderUser(user) {
  const content = document.getElementById('user-content');
  
  const fullName = `${user.name.first} ${user.name.last}`;
  const picture = user.picture.large;
  const email = user.email;
  const country = user.location.country;
  const phone = user.phone; // Extra info
  
  content.innerHTML = `
    <div class="user-profile">
      <img src="${picture}" alt="${fullName}" class="user-avatar">
      <div class="user-name">${fullName}</div>
      <div class="user-info">
        <span>📧 ${email}</span>
        <span>🌍 ${country}</span>
        <span>📱 ${phone}</span>
      </div>
    </div>
  `;
}

// 4. Post UI
export function renderPost(post) {
  const content = document.getElementById('post-content');
  content.innerHTML = `
    <div class="post-title">${post.title}</div>
    <div class="post-body">${post.body}</div>
  `;
}

// Toast notification for copying URL
export function showToast() {
  const toast = document.getElementById('toast');
  toast.classList.remove('hidden');
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 2000);
}
