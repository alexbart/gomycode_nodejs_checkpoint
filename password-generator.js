// Import package
const generator = require("generate-password");

// Generate password
const password = generator.generate({

    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true

});

// Display password
console.log("Generated Password:", password);