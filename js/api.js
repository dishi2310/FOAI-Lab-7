/**
 * api.js
 * Handles all network requests to the 4 public APIs.
 */

// 1. Dog Finder
export async function fetchRandomDog() {
  const response = await fetch('https://dog.ceo/api/breeds/image/random');
  if (!response.ok) throw new Error('Failed to fetch dog image');
  const data = await response.json();
  if (data.status !== 'success') throw new Error('API returned an error');
  return data.message; // URL of the dog image
}

// 2. Joke Generator
export async function fetchRandomJoke() {
  const response = await fetch('https://official-joke-api.appspot.com/random_joke');
  if (!response.ok) throw new Error('Failed to fetch joke');
  return await response.json(); // { id, type, setup, punchline }
}

// 3. Random User Profile
export async function fetchRandomUser() {
  const response = await fetch('https://randomuser.me/api/');
  if (!response.ok) throw new Error('Failed to fetch user');
  const data = await response.json();
  return data.results[0]; // Object containing user details
}

// 4. JSONPlaceholder Post
export async function fetchRandomPost() {
  // Fetch all posts first
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  if (!response.ok) throw new Error('Failed to fetch posts');
  const posts = await response.json();
  // Return a random post from the 100 returned
  const randomIndex = Math.floor(Math.random() * posts.length);
  return posts[randomIndex];
}
