// For the tour slides, we create an array of objects (areas), with its attributes
// we do this creating an array of objects

// Five objects as there is five areas to look at in the gym
const stops = [

	{
		name: "Entrance",
		photos: [
		{ image: "../images/Entrance.avif", alt: "Entrance to Kinetic Gym" }
	],
		text: " Welcome to Kinetic, our fitness proposal."
	},

	{
		name: "Weights",
		photos: [
		{ image: "../images/Weight_Area.avif", alt: "Area featuring strength equipment" },
		{ image: "../images/weight_area2.webp", alt: "Area for dumbbells and other weight equipment." }
	],
		text: " Build your strength in our fully equipped weight area, from beginners to experienced lifters. "
	},

	{
		name: "Cardio",
		photos: [
		{ image: "../images/Cardio_Area.avif", alt: " Open cardio area with treadmills and stationary bikes" },
		{ image: "../images/cardio_area2.jpg", alt: "Treadmills and more cardio equipment with a view." }
	],
		text: " Improve your endurance and increase your stamina in our dedicated cardio area. Work at your own pace and your own rhythm."
	},

	{
		name: "Swimming Pool",
		photos: [
		{ image: "../images/Swimming_Pool.avif", alt: " Olympic swimming pool with dedicated swimming lanes. " },
		{ image: "../images/gympool.jpg", alt: "Different angle of the swimming pool." },
		{ image: "../images/gympool2.jpg", alt: "Swimming pool with view to the upper gym area." }
	],
		
		text: " Enjoy our swimming pool and refresh your body before hitting our spa."
	},

	{
		name: "Spa",
		photos: [
		{ image: "../images/Spa_Area.jpg", alt: " Inside the sauna area. " },
		{ image: "../images/Spa_Area3.jpg", alt: "Entrance to the spa area." },
		{ image: "../images/Spa_Area2.jpg", alt: "Second sauna and jacuzzi." }
	],
		text: " Relax and discover our spa area, with sauna, steam room and enjoy a well-deserved recovery time."
	},
];

// shortens writing document.getElementById with different parameters.

function getThis(id){
	return document.getElementById(id);
}

let current = 0;

const tourImage = getThis("tourImage");
const tourTitle = getThis("tourTitle");
const tourText = getThis("tourText");
const tourCounter = getThis("tourCounter");
const prevButton = getThis("prevButton");
const nextButton = getThis("nextButton");
const tourList = getThis("tourList");
const tourInsidePics = getThis("tourInsidePics");

//gets the photos inside the stop list
function showPhoto(photo) {
	tourImage.src = photo.image;
	tourImage.alt = photo.alt;
}

function showStop(index){
	current = index;
	tourTitle.textContent = stops[current].name;
	tourText.textContent = stops[current].text;
	tourCounter.textContent = "Stop " + (current + 1) + " of " + stops.length;


	//If we have multiple photos to the same area it shows the first one
	const photos = stops[current].photos;
	showPhoto(photos[0]);
	tourInsidePics.innerHTML = "";
	for (let i = 0; i < photos.length; i++) {
		const thumb = document.createElement("button");
		thumb.type = "button";
		thumb.className = "tour-thumb";
		thumb.innerHTML = `<img src="${photos[i].image}" alt="${photos[i].alt}">`;
		thumb.addEventListener("click", function () {
			showPhoto(photos[i]);
		});
		tourInsidePics.appendChild(thumb);
	}

	//


	// Disable the previous or next button with a boolean value if its at the beginning or end of the array
	prevButton.disabled = (current === 0);
	nextButton.disabled = (current === stops.length - 1);

	//Highlight current stop name
	const links = tourList.querySelectorAll(".tour-link");
	for (let i = 0; i < links.length; i++) {
		links[i].classList.toggle("current-stop", i === current);
	}
}

// when click run the function.
nextButton.addEventListener("click", function () {
	if (current < stops.length - 1) {
		showStop(current + 1);
	}
});

prevButton.addEventListener("click", function () {
	if (current > 0) {
		showStop(current - 1);
  	}
});

// This will jump to a selected area 
for (let i = 0; i < stops.length; i++) {
	const item = document.createElement("li");
	const button = document.createElement("button");
	button.type = "button";
	button.className = "tour-link";
	button.textContent = stops[i].name;

	button.addEventListener("click", function () {
		showStop(i);
	});

	item.appendChild(button);
	tourList.appendChild(item);
}

// Open the tour at the area named in the link
let start = 0;   

if (window.location.hash === "#weights") {
	start = 1;
} else if (window.location.hash === "#cardio") {
	start = 2;
} else if (window.location.hash === "#pool") {
	start = 3;
}

showStop(start);
