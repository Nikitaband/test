// Check what token is stored
console.log('sessionStorage token:', sessionStorage.getItem('auth_token'));

// Check what Authorization header axios is using
console.log('axios auth header:', document.cookie);

// Manually call /auth/me to see which user the server thinks you are
fetch('https://devflow-ci-api.onrender.com/auth/me', {
  credentials: 'include',
  headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('auth_token') }
})
.then(r => r.json())
.then(d => console.log('Logged in as:', d));
