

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



function getPrice () {
    const months = Number(monthInput.value)   

       if (selectedMem === null || months <1 || months >12){
        totalPrice.textContent = '';
        return;
    }

    const priceText = selectedMem.querySelector('.price'); //price on the chosen card
    const price = Number(priceText.textContent.replace(/[^0-9.]/g, ''));
    let total = price * months;


    if (months === 12){
        total=total*.9;
    }

    total = total + 20; //joining fee

    totalPrice.textContent = `Total: €${total.toFixed(2)}`;
    }

    monthInput.addEventListener('input', getPrice);

    document.querySelectorAll('.memcard').forEach(card => {
        card.addEventListener('click',getPrice);
    });

const joinForm = document.querySelector('#joinForm');
const joinMessage =document.querySelector('#joinMessage')

joinForm.addEventListener('submit', event => {
    event.preventDefault()

    if (selectedMem === null){
        joinMessage.textContent = 'Please select a membership.';
        return;
    }
    const name = document.querySelector('#name').value.trim();
    joinMessage.textContent = `Thanks ${name}, you've joined with ${input.value}! ${totalPrice.textContent}`;

    joinForm.reset();
    totalPrice.textContent = '';
    selectedMem.classList.remove('selected');
    selectedMem=null;
});

