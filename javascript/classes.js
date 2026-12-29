//class filter
const filters = {level: 'all', intensity: 'all', trainer: 'all'};
function filterClasses(){
    const cards = document.querySelectorAll('.classcard');

    cards.forEach(card => {
        const level = card.querySelector('.level').textContent.trim();
        const intensity = card.querySelector('.intensity').textContent.trim();
        const trainer = card.querySelector ('.trainer').textContent.trim();

        const leveltrim = filters.level === 'all' || level === 'All Levels' || level === filters.level;
        const intensitytrim = filters.intensity === 'all' || intensity === filters.intensity;
        const trainertrim = filters.trainer === 'all' || trainer === filters.trainer;

        card.style.display = (leveltrim && intensitytrim && trainertrim) ? '' : 'none'    
    });
}

document.querySelectorAll('.classFilter').forEach(group => {
    const buttons = group.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            buttons.forEach(b=> b.classList.remove('active')); //unhighlights all others in this group
            button.classList.add('active');
            filters[group.dataset.filter] = button.dataset.value;
            filterClasses();
        });
    });
});

document.querySelector('#resetButton').addEventListener('click', () =>{
    filters.level='all';
    filters.intensity='all';
    filters.trainer='all';

    document.querySelectorAll('.classFilter').forEach(group=> {
        group.querySelectorAll('button').forEach(b => {
            b.classList.toggle('active', b.dataset.value === 'all')
        });
    });
    filterClasses();
});


// click to book
const classCards = document.querySelectorAll('.classcard');
const input = document.querySelector('#selectedClass');

let selectedClass=null;

classCards.forEach(exp => {
  exp.addEventListener('click', () => { //tells listener to listen for the user to click on a class card
    classCards.forEach(c => c.classList.remove('selected')); //removes any previous choices
    exp.classList.add('selected'); //tells CSS what was selected 
    const title = exp.querySelector('.classtitle'); //stores the title of the class in the query for the next part
    
    selectedClass=exp; //creates the selected class variable
    input.value = title.textContent.trim(); //gets only text from the title and put it into the field on the form
  });
});

    const bookingForm = document.querySelector('#bookingForm');
    const bookingMessage = document.querySelector('#bookingMessage')

    bookingForm.addEventListener('submit', event => {
        event.preventDefault();

        if (selectedClass=== null){
            bookingMessage.textContent= "Please choose a class.";
            return;
        }
        
        const name =document.querySelector('#name').value.trim();
        bookingMessage.textContent = `Thanks ${name}, you're booked into ${input.value}!` ;

        bookingForm.reset();
        selectedClass.classList.remove('selected');
        selectedClass = null;
    });
