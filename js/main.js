/**
 * main.js
 * Entry point, wires up UI and APIs with event listeners.
 */
import * as api from './api.js';
import * as ui from './ui.js';

// Setup Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Dog Finder
  const handleDogFetch = async () => {
    try {
      ui.showLoader('dog');
      const imageUrl = await api.fetchRandomDog();
      ui.renderDog(imageUrl);
      ui.hideLoader('dog');
    } catch (err) {
      ui.showError('dog', err.message);
    }
  };

  document.getElementById('btn-get-dog').addEventListener('click', handleDogFetch);
  
  document.getElementById('btn-copy-dog').addEventListener('click', (e) => {
    const url = e.target.dataset.url;
    if (url) {
      navigator.clipboard.writeText(url).then(() => {
        ui.showToast();
      }).catch(err => {
        console.error('Failed to copy', err);
      });
    }
  });


  // 2. Joke Generator
  const handleJokeFetch = async () => {
    try {
      ui.showLoader('joke');
      const joke = await api.fetchRandomJoke();
      ui.renderJoke(joke);
      ui.hideLoader('joke');
    } catch (err) {
      ui.showError('joke', err.message);
    }
  };

  document.getElementById('btn-get-joke').addEventListener('click', handleJokeFetch);
  document.getElementById('btn-next-joke').addEventListener('click', handleJokeFetch);


  // 3. Random User Profile
  const handleUserFetch = async () => {
    try {
      ui.showLoader('user');
      const user = await api.fetchRandomUser();
      ui.renderUser(user);
      ui.hideLoader('user');
    } catch (err) {
      ui.showError('user', err.message);
    }
  };

  document.getElementById('btn-get-user').addEventListener('click', handleUserFetch);


  // 4. JSONPlaceholder
  const handlePostFetch = async () => {
    try {
      ui.showLoader('post');
      const post = await api.fetchRandomPost();
      ui.renderPost(post);
      ui.hideLoader('post');
    } catch (err) {
      ui.showError('post', err.message);
    }
  };

  document.getElementById('btn-get-post').addEventListener('click', handlePostFetch);
});
