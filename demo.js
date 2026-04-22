const fs = require('fs');
const content = "Hello! This file was created through the use of Node.js.";

fs.writeFile('message.txt', content, (err) => {
    if (err) {
        console.error("Error creating file: ", err);
        return;
    }
    console.log("File has been successfully created!");
});