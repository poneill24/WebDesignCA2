//Padraig O'Neill, CA 1, web design, contact form JS finalised November 8, 2026//

function showError(id, text) { // sets what to do with error //
            document.getElementById(id).innerHTML = text;
            document.getElementById(id).style.color = "red";
        }
 
        function checkForm(event) { //validates form based on what the user has input 
            event.preventDefault();
            //sets the variables that the script cheks for
            let name = document.getElementById("name").value.trim();
            let email = document.getElementById("email").value.trim();
            let phone = document.getElementById("phone").value.trim();
            let queryType = document.getElementById("queryType").value;
            let message = document.getElementById("message").value.trim();
 
            let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            let phonePattern = /^\+?[0-9 ]{7,20}$/;
            let isValid = true;
            
            //sets the outputs for what to show the user
            showError("nameError", "");
            showError("emailError", "");
            showError("phoneError", "");
            showError("queryTypeError", "");
            showError("messageError", "");
            //loops to tell user the error//
            if (name === "") {
                showError("nameError", "Please enter your name.");
                isValid = false;
            }
 
            if (email === "") {
                showError("emailError", "Please enter your email.");
                isValid = false;
            } else if (!emailPattern.test(email)){
                showError("emailError", "Please enter your valid email, e.g. yourname@example.com");
                isValid = false;
            }
 
            if (phone === "") {
                showError("phoneError", "Please enter your phone number.");
                isValid = false;
            } else if (!phonePattern.test(phone)){
                showError("phoneError", "Please enter your valid contact details, e.g. 089 123 4567");
                isValid = false;
            }
 
            if (queryType === "") {
                showError("queryTypeError", "Please choose what your enquiry is about.");
                isValid = false;
            }
 
            if (message === "") {
                showError("messageError", "Please enter a message.");
                isValid = false;
            } else if(message.length < 20){
                showError("messageError", "Your message must be at least 20 characters");
                isValid = false;
            }
            //if all fields are valid return this to the user.
            if (isValid) {
                document.getElementById("contactForm").style.display = "none";
                document.getElementById("confirmation").innerHTML = "Thank you,"  + name + " your query is submitted" ;
            }
        }