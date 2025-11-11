// myprj/app.js
const { createStaticServer } = require('mylib');

// Example usage: create a static server instance
const myServer = createStaticServer('./public'); 

console.log('Successfully loaded mylib:', myServer);

// You can now run this file with 'node app.js'
