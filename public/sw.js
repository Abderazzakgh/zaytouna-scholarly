// Service worker for Zaytouna Scholarly Platform
// Provides basic SW functionality to prevent "Failed to fetch" errors in browser
// This file is registered from src/main.tsx

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Handle fetch events gracefully
self.addEventListener('fetch', (event) => {
  // For development, let the browser handle all requests
  // This prevents the "Failed to fetch" errors
});