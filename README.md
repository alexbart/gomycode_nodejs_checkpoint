# 🚀 Node.js Basics Checkpoint (All Tasks)

This project contains a series of guided Node.js exercises covering fundamentals such as console output, HTTP servers, file system operations, npm packages, and email sending.

---

# 📚 Objectives

By completing this checkpoint, you will learn how to:

- Run JavaScript using Node.js
- Create a basic HTTP server
- Work with the file system (fs module)
- Install and use npm packages
- Generate passwords programmatically
- Send emails using Nodemailer

---

# 🛠️ Technologies Used

- Node.js
- npm
- File System (fs module)
- HTTP module
- generate-password package
- Nodemailer package

---

# 📁 Project Structure

```txt
node-checkpoint/
│
├── hello-world.js
├── server.js
├── file-system.js
├── password-generator.js
├── email-sender.js
├── welcome.txt
├── package.json
└── node_modules/

✅ TASK 1 — Hello World
📄 File: hello-world.js
// Print message to console
console.log("HELLO WORLD");
▶️ Run
node hello-world.js
🌐 TASK 2 — HTTP Server
📄 File: server.js
const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Hello Node!!!!</h1>\n");
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
▶️ Run
node server.js
📂 TASK 3 — File System
📄 File: file-system.js
const fs = require("fs");

// Create file
fs.writeFile("welcome.txt", "Hello Node", (err) => {
    if (err) return console.log(err);

    console.log("File created!");

    // Read file
    fs.readFile("welcome.txt", "utf8", (err, data) => {
        if (err) return console.log(err);

        console.log("File content:", data);
    });
});
▶️ Run
node file-system.js
🔐 TASK 4 — Password Generator
📦 Install dependency
npm install generate-password
📄 File: password-generator.js
const generator = require("generate-password");

const password = generator.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true
});

console.log("Generated Password:", password);
▶️ Run
node password-generator.js
📩 TASK 5 — Email Sender
📦 Install dependency
npm install nodemailer
📄 File: email-sender.js
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "yourgmail@gmail.com",
        pass: "your_app_password"
    }
});

const mailOptions = {
    from: "yourgmail@gmail.com",
    to: "yourgmail@gmail.com",
    subject: "Node.js Test Email",
    text: "Hello from Node.js 🚀"
};

transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        console.log(error);
    } else {
        console.log("Email sent:", info.response);
    }
});
▶️ Run
node email-sender.js
⚠️ Important Notes
The success email is in a screenshot in the scrrenshot folder.
Some Node.js APIs used here are for learning purposes
📚 What You Learned
Running Node.js programs
Creating servers using HTTP module
Reading and writing files
Installing npm packages
Generating secure passwords
Sending emails programmatically
👨‍💻 Author

Alex Kiprop
Full-Stack Developer 