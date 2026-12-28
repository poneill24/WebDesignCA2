//Excercise List

const exercises = [

	//Core Excercises
	{ id: "air-bike", name: "Air Bike", group: "Core", image: "../images/excercises/abs/airBike.gif" },
	{ id: "altheel-touch", name: "Alt Heel Touch", group: "Core", image: "../images/excercises/abs/altHeelTouch.gif" },
	{ id: "bandseated-twist", name: "Band Seated Twist", group: "Core", image: "../images/excercises/abs/bandSeatedTwist.gif" },
	{ id: "side-bend", name: "Side Bend", group: "Core", image: "../images/excercises/abs/sideBend.gif" },
	{ id: "sit-up", name: "Sit Up", group: "Core", image: "../images/excercises/abs/sitUp.gif" },
	{ id: "arsmOver-situp", name: "Arms Over Sit Up", group: "Core", image: "../images/excercises/abs/armsOverheadFullSitUp.gif" },
	
	//Arms Excercises
	{ id: "barbell-curl", name: "Barbell Curl", group: "Arms", image: "../images/excercises/biceps/barbellCurl.gif" },
	{ id: "barbell-dragcurl", name: "Barbell Drag Curl", group: "Arms", image: "../images/excercises/biceps/barbellDragCurl.gif" },
	{ id: "barbell-preachercurl", name: "Barbell Preacher Curl", group: "Arms", image: "../images/excercises/biceps/barbellPreacherCurl.gif" },
	{ id: "biceps-pullup", name: "Biceps Pull Up", group: "Arms", image: "../images/excercises/biceps/bicepsPullUp.gif" },
	{ id: "dumbbell-atlbicurl", name: "Dumbbell Atl Biceps Curl", group: "Arms", image: "../images/excercises/biceps/dumbbellAltBicepsCurl.gif" },
	{ id: "kettle-hangcleam", name: "Kettle Bell Hang Clean", group: "Arms", image: "../images/excercises/biceps/kettlebellDoubleAltHangClean.gif" },


	//Cardio Excercises
	{ id: "burpee", name: "Burpee", group: "Cardio", image: "../images/excercises/cardio/burpee.gif" },
	{ id: "cycle-crosstrainer", name: "Cycle Cross Trainer", group: "Cardio", image: "../images/excercises/cardio/cycleCrossTrainer.gif" },
	{ id: "mountain-climber", name: "Mountain Climber", group: "Cardio", image: "../images/excercises/cardio/mountainClimber.gif" },
	{ id: "puhs-torun", name: "Push to Run", group: "Cardio", image: "../images/excercises/cardio/pushToRun.gif" },
	{ id: "walking-incline", name: "Incline Walking", group: "Cardio", image: "../images/excercises/cardio/walkingInclineTreadmill.gif" },
	

	//Back Excercises
	{ id: "barbell-row", name: "Barbell Row", group: "Back", image: "../images/excercises/upperback/barbellPendlayRow.gif" },
	{ id: "bodyweight-standing", name: "Bodyweight Standing Row", group: "Back", image: "../images/excercises/upperback/bodyweightStandingRow.gif" },
	{ id: "cable-seatedrow", name: "Cable Seated Low Row", group: "Back", image: "../images/excercises/upperback/cableLowSeatedRow.gif" },
	{ id: "dubmbbell-raise", name: "Dumbbell Incline Raise", group: "Back", image: "../images/excercises/upperback/dumbbellInclineRaise.gif" },
	{ id: "lying-rearRow", name: "Lying Rear Row", group: "Back", image: "../images/excercises/upperback/dumbbellLyingRearDeltRow.gif" },
	{ id: "reverse-griprow", name: "Reverse Grip Row", group: "Back", image: "../images/excercises/upperback/dumbbellReverseGripRow.gif" },
	{ id: "front-levereps", name: "Front Lever Reps", group: "Back", image: "../images/excercises/upperback/frontLeverReps.gif" },


	//Pectorals excercise
	{ id: "archer-pushup", name: "Archer Push Up", group: "Chest", image: "../images/excercises/pecs/archerPushUp.gif" },
	{ id: "bench-press", name: "Bench Press", group: "Chest", image: "../images/excercises/pecs/barbellBenchPress.gif" },
	{ id: "cable-lowfly", name: "Cable Low Fly", group: "Chest", image: "../images/excercises/pecs/cableLowFly.gif" },
	{ id: "lying-hammerpress", name: "Lying Hammer Press", group: "Chest", image: "../images/excercises/pecs/dumbbellLyingHammerPress.gif" },
	{ id: "pushup-stabball", name: "Push Up Ball", group: "Chest", image: "../images/excercises/pecs/pushUpStabilityBall.gif" }

];

/*********************************************

Function ShowExcercises creates div on the html by adding information to the variable COL , an empty box.

the ${ } , insert values into it by accesisng the [i] element on the previously declare list and accesing the element inside

for i=0, i.name will return Air bike, and everything related to the object airbike in the list thats been accessed.

each excercise added to th elist will be appended to th ehtml and later on shown in the website.
 
**********************************************/

const exerciseList = document.getElementById("exerciseList");
const planList = document.getElementById("planList");
const planMessage = document.getElementById("planMessage");
const buttons = document.querySelectorAll("#filterButtons button");

let plan = [];          // the customer plan
let currentList = [];   // current excercises on screen

//check if an excercise was already picked for the plan
function inPlan(id) {
	for (let i = 0; i < plan.length; i++) {
		if (plan[i].id === id) {
			return true;
		}
	}
	return false;
}


function showExercises(list) {
	exerciseList.innerHTML = "";  // clear old cards. without it, filtering would add new cards underneath the old ones.

	for (let i = 0; i < list.length; i++) {
		const col = document.createElement("div");
		col.className = "col-6 col-md-4 col-lg-3";
		col.innerHTML = `
			<div class="card facility-card h-100">
				<img src="${list[i].image}" class="card-img-top exercise-img" alt="${list[i].name} demonstration" loading="lazy">
				<div class="card-body">
					<h3 class="h6">${list[i].name}</h3>
					<p class="small">${list[i].group}</p>
					<button type="button" class="btn btn-line btn-sm add-button">Add</button>
				</div>
			</div>`;

		// add button 
		const addButton = col.querySelector(".add-button");

		// checks that no more than 6 excercises are selected and give feedback about the max capacity
		if (inPlan(list[i].id)) {
			addButton.textContent = "Added";
			addButton.className = "btn btn-sm added-button";
			addButton.disabled = true;
		}else if (plan.length === 6) {
			addButton.textContent = "Plan full (6/6)";
			addButton.disabled = true;
		}

		//find the button in the card and add the excercise, with default 3 sets of 10
		addButton.addEventListener("click", function () {
			addToPlan(list[i], 3, 10);
		});

		exerciseList.appendChild(col);
	}
}

showExercises(exercises);


// adding excercises to a plan
function addToPlan(exercise, sets, reps) {
	if (inPlan(exercise.id)) {
		return;
	}
	if (plan.length === 6) {
		planMessage.textContent = "Your plan is full (6 exercises).";
		return;
	}
	plan.push({ id: exercise.id, name: exercise.name, image: exercise.image, sets: sets, reps: reps });
	showPlan();
}

// show the current plan while excercises are added or removed
function showPlan() {
	planList.innerHTML = "";

	if (plan.length === 0) {
		planMessage.textContent = "Your plan is empty.";
	} else {
		planMessage.textContent = "Exercises in your plan: " + plan.length;
	}

	for (let i = 0; i < plan.length; i++) {
		const item = document.createElement("li");
		item.className = "d-flex flex-wrap align-items-center gap-2 mb-2";
		item.innerHTML = `
			<img src="${plan[i].image}" class="plan-img" alt="${plan[i].name}">
			<strong class="me-auto">${plan[i].name}</strong>
			<label>Sets <input type="number" class="sets" min="1" max="5" value="${plan[i].sets}"></label>
			<label>Reps <input type="number" class="reps" min="1" max="12" value="${plan[i].reps}"></label>
			<button type="button" class="btn btn-line btn-sm remove-button">Remove</button>`;

		item.querySelector(".sets").addEventListener("change", function (event) {
			let value = Number(event.target.value);

			// to control manual input of value, max is set to 5 and min to 1
			if (value > 5) { value = 5; }
			if (value < 1) { value = 1; }
			event.target.value = value;
			plan[i].sets = value;
		});

		item.querySelector(".reps").addEventListener("change", function (event) {
			let value = Number(event.target.value);

			// to control manual input of value, max is set to 12 and min to 1
			if (value > 12) { value = 12; }
			if (value < 1) { value = 1; }
			event.target.value = value;
			plan[i].reps = value;
		});

		item.querySelector(".remove-button").addEventListener("click", function () {
			plan.splice(i, 1);
			showPlan();
		});

		planList.appendChild(item);
	}

	showExercises(currentList);   
}

// Filtering excercises
for (let i = 0; i < buttons.length; i++) {
	buttons[i].addEventListener("click", function () {
		const group = buttons[i].dataset.group;

		currentList = exercises.filter(function (exercise) {
			return group === "All" || exercise.group === group;
		});
		showExercises(currentList);

		for (let j = 0; j < buttons.length; j++) {
			buttons[j].className = "btn btn-line btn-sm";
		}
		buttons[i].className = "btn btn-main btn-sm";
	});
}

// Ready-made plans
function loadPlan(ids, sets, reps) {
	plan = [];
	showPlan();

	for (let i = 0; i < ids.length; i++) {
		for (let j = 0; j < exercises.length; j++) {
			if (exercises[j].id === ids[i]) {
				addToPlan(exercises[j], sets, reps);
			}
		}
	}
}

document.getElementById("beginnerButton").addEventListener("click", function () {
	loadPlan(["sit-up", "dumbbell-atlbicurl", "cable-seatedrow", "cable-lowfly"], 2, 10);
});

document.getElementById("intermediateButton").addEventListener("click", function () {
	loadPlan(["side-bend", "barbell-curl", "cable-seatedrow", "bench-press", "mountain-climber"], 3, 10);
});

document.getElementById("advancedButton").addEventListener("click", function () {
	loadPlan(["arsmOver-situp", "biceps-pullup", "barbell-row", "bench-press", "archer-pushup", "burpee"], 4, 8);
});

//Save the plan, just in text, no actual server
document.getElementById("saveButton").addEventListener("click", function () {
	if (plan.length === 0) {
		planMessage.textContent = "Add at least one exercise before saving.";
	} else {
		planMessage.textContent = "Plan saved!";
	}
});

// reset the plan.
document.getElementById("resetButton").addEventListener("click", function () {
	plan = [];     
	showPlan();    
});

showPlan();