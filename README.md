# Article Dashboard (React frontend)

## Setup
1. `cd react-app`
2. `npm install`
3. Start dev server: `npm start` (opens at http://localhost:3000)

### Environment & Auth
The app expects a JWT token to be available. For local testing you can set the token in the browser console:
```js
localStorage.setItem('authToken', 'Bearer eyJ...your-token...');
