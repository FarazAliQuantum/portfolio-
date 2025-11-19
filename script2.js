function sendMail(){
    let parms = {
        name : document.getElementById("name").ariaValueMax,
        gmail : document.getElementById("Email").ariaValueMax,
        subject : document.getElementById("subject").ariaValueMax,
        message : document.getElementById("message").ariaValueMax,
    }

    emailjs.send("service_b2uuxva" , "template_qrbq2ti".parms).then(alert("Email send"))
}