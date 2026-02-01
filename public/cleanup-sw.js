// Service Worker Cleanup Utility
// Run this in browser console to remove problematic service workers

(function() {
  console.log('🧹 Cleaning up service workers...');
  
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(function(registrations) {
      if (registrations.length === 0) {
        console.log('✅ No service workers found');
        return;
      }
      
      console.log(`Found ${registrations.length} service worker(s)`);
      
      registrations.forEach(function(registration, index) {
        console.log(`Unregistering service worker ${index + 1}:`, registration.scope);
        registration.unregister().then(function(success) {
          if (success) {
            console.log(`✅ Successfully unregistered service worker ${index + 1}`);
          } else {
            console.log(`❌ Failed to unregister service worker ${index + 1}`);
          }
        });
      });
      
      // Reload the page to ensure clean state
      setTimeout(function() {
        console.log('🔄 Reloading page to apply changes...');
        window.location.reload();
      }, 2000);
      
    }).catch(function(error) {
      console.error('Error getting service worker registrations:', error);
    });
  } else {
    console.log('ℹ️ Service workers not supported in this browser');
  }
})();