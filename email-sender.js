// Import Nodemailer
const nodemailer = require("nodemailer");

// Create transporter
const transporter = nodemailer.createTransport({

    service: "gmail",

    auth: {
        user: "",
        pass: ""
    }

});

// Email options
const mailOptions = {

    from: "",

    to: "",

    subject: "Node.js Test Email",

    text: "Hello from Node.js "

};

// Send email
transporter.sendMail(mailOptions, (error, info) => {

    if (error) {

        return console.log(error);

    }

    console.log("Email sent: " + info.response);

});