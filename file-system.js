// Import File System module
const fs = require("fs");

// Create welcome.txt file
fs.writeFile("welcome.txt", "Hello Node", (err) => {

    // Handle errors
    if (err) {
        return console.log(err);
    }

    console.log("welcome.txt created successfully!");

    // Read file content
    fs.readFile("welcome.txt", "utf8", (err, data) => {

        // Handle errors
        if (err) {
            return console.log(err);
        }

        // Display file content
        console.log(data);

    });

});