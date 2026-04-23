const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "tonemail@gmail.com",
    pass: "mot_de_passe_application"
  }
});

const mailOptions = {
  from: "tonemail@gmail.com",
  to: "tonemail@gmail.com",
  subject: "Test Node",
  text: "Email envoyé avec Node.js"
};

transporter.sendMail(mailOptions, function(error, info){
  if(error){
    console.log(error);
  } else {
    console.log("Email sent: " + info.response);
  }
});