const nodemailer = require('nodemailer');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

const verifyMail = async (token,email) => {
    const transporter = nodemailer.createTransport({
        service :'gmail',
        auth: {
        user:process.env.MAIL_USER || "harshwardhan211105@gmail.com",
        pass: process.env.MAIL_PASS || "xirl pnjh aqek hpwq"
    }
    })



const mailConfigurations = {

    // It should be a string of sender/server email
    from: "harshwardhan211105@gmail.com" || process.env.MAIL_USER,

    to: email,

    // Subject of Email
    subject: 'Email Verification',
    
    // This would be the text of email body
    text : `Hi! There, You have recently visited our website and entered your email.Please follow the given link to verify your email http://localhost:5173/verify/${token} Thanks`,
};

transporter.sendMail(mailConfigurations, function(error, info){
    if (error) throw Error(error);
    console.log('Email Sent Successfully');
    console.log(info);
});

}

module.exports = verifyMail;