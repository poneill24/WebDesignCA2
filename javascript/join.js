function showError(id, text) {
    document.getElementById(id).textContent = text;
    document.getElementById(id).style.color = "red";
}

function checkJoinForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const months = Number(document.getElementById("memMonth").value);
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let isValid = true;

    //clear old messages first
    showError("nameError", "");
    showError("emailError", "");
    showError("membershipError", "");
    showError("monthsError", "");

    if (name === "") {
        showError("nameError", "Please enter your name.");
        isValid = false;
    }

    if (email === "") {
        showError("emailError", "Please enter your email.");
        isValid = false;
    } else if (!emailPattern.test(email)) {
        showError("emailError", "Please enter a valid email, e.g. yourname@example.com");
        isValid = false;
    }

    if (selectedMem === null) {
        showError("membershipError", "Please select a membership below.");
        isValid = false;
    }

    if (!Number.isInteger(months) || months < 1 || months > 12) {
        showError("monthsError", "Please enter a whole number of months from 1 to 12.");
        isValid = false;
    }

    return isValid;
}



// pulls selected card into selected membership field.
const membership = document.querySelectorAll('.memcard');
const input = document.querySelector('#selectedMembership');

let selectedMem=null;

membership.forEach(exp => {
  exp.addEventListener('click', () => { //tells listener to listen for the user to click on an experience card
    membership.forEach(c => c.classList.remove('selected')); //removes any previous choices
    exp.classList.add('selected'); //tells CSS what was selected 
    const title = exp.querySelector('.memtitle'); //stores the title of the experience in the query for the next part
    
    selectedMem=exp; //creates the selected experience variable
    input.value = title.textContent.trim(); //gets only text from the title and put it into the field on the form
  });
});
  

const monthInput= document.querySelector('#memMonth');
const totalPrice =document.querySelector('#totalPrice'); 

let total = 0;



function getPrice () {
    const months = Number(monthInput.value)   

       if (selectedMem === null || months <1 || months >12){
        totalPrice.textContent = '';
        return;
    }

    const priceText = selectedMem.querySelector('.price'); //price on the chosen card
    const price = Number(priceText.textContent.replace(/[^0-9.]/g, ''));
    
    const subtotal = price * months;
    const discount = months === 12 ? subtotal *0.1:0;
    const joiningFee = 20;
    total = subtotal - discount + joiningFee

    let breakdown = `<p>Membership : €${price.toFixed(2)} x ${months} months = €${subtotal.toFixed(2)}</p>`
    if (discount >0){
        breakdown += `<p> 12 month discount (10%): - €${discount.toFixed(2)} </p>`
    }
    
    breakdown += `<p> Joining fee: €${joiningFee.toFixed(2)}</p>`;
    breakdown += `<p> <bold> Total: €${total.toFixed(2)}</bold></p>`


    totalPrice.innerHTML = breakdown;
    }

    monthInput.addEventListener('input', getPrice);

    document.querySelectorAll('.memcard').forEach(card => {
        card.addEventListener('click',getPrice);
    });

const joinForm = document.querySelector('#joinForm');
const joinMessage =document.querySelector('#joinMessage')

joinForm.addEventListener('submit', event => {
    event.preventDefault()

    if (!checkJoinForm()){
        joinMessage.textContent = '';
        return;
    }
    const name = document.querySelector('#name').value.trim();
    joinMessage.textContent = `Thanks ${name}, you've joined with ${input.value}! Your total cost is: ${total.toFixed(2)}. Please see your email for more details`;

    joinForm.reset();
    totalPrice.textContent = '';
    selectedMem.classList.remove('selected');
    selectedMem=null;
});

