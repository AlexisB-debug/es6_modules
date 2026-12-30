console.log("Hello World");

// TODO
// Import WishList from wishlist.js
import { WishList } from "./wishlist.js";

// Select the form
const form = document.querySelector("#submitForm");

// Select the input for car make, car model, car year
const makeInput = document.querySelector("#makeInput");
const modelInput = document.querySelector("#modelInput");
const yearInput = document.querySelector("#yearInput");

// Select the paragraph element for car make, car model, car year
const carMakeP = document.querySelector("#car-make");
const carModelP = document.querySelector("#car-model");
const carYearP = document.querySelector("#car-year");

// Select the remove button
const removeBtn = document.querySelector(".removeBtn");

// Select the wishlist unordered list element
const wishlistUl = document.querySelector("#wishListContainer > ul");

// create an instance from the WishList class
const wishlist = new WishList();

function showCarDetails(car) {
    // Reset the content of the make display to car.make
    carMakeP.textContent = car.make;

    // Reset the content of the model display to car.model
    carModelP.textContent = car.model;

    // Reset the content of the year display to car.year
    carYearP.textContent = car.year;

    // Enable the remove button
    removeBtn.disabled = false;

    // set a custom data- attribute on the DOM element
    // that corresponds with the selected element
    removeBtn.setAttribute("data-carId", car.id);
}

//Create a function called updateDOMList
// that will update the ul with the latest cars in wishlist.
function updateDOMList() {
    // Clear the contents of the ul
    wishlistUl.innerHTML = "";

    // Use Bootstrap 4.5 classes to style cars as interactive buttons and highlight the selected car

    // style the <ul> as a clean Bootstrap list
    wishlistUl.className = "list-group";

    // Iterate over each car in wishlist.list
    wishlist.list.forEach((car) => {
        // For each car, it should create a li
        const li = document.createElement("li");

        // that displays the car's make and model
        li.textContent = `${car.make} ${car.model}`;

        // Makes each car look like a clickable button with hover effects
        li.className = "list-group-item list -group-item-action";
        li.style.cursor = "pointer";

        // Add a click event listener to the li that
        // passes in an inline callback function that
        // calls showCarDetails and passes it the car object
        li.addEventListener("click", () => {
            // Remove highlight from all cars, then highlight the clicked car
            document
                .querySelectorAll("#wishListContainer li")
                .forEach((li) => li.classList.remove("active"));
            li.classList.add("active");

            showCarDetails(car)
        });

        // Append each li to the ul
        wishlistUl.appendChild(li);
    });
}

//Create a function called addCar that
// will add a car to wishlist
function addCar(event) {
    //Prevent the default for the submission event
    event.preventDefault();

    // Call wishlist.add with the values from
    // the make, model and year inputs passed in as parameters
    const make = makeInput.value;
    const model = modelInput.value;
    const year = yearInput.value;

    wishlist.add(make, model, year);

    // Call updateDOMList
    updateDOMList();

    // Clear inputs after adding
    makeInput.value = "";
    modelInput.value = "";
    yearInput.value = "";
}

// Create a function called removeCar that
// will remove a car from wishlist
function removeCar() {
    // Grab the value of a custom data- attribute that
    // will correspond with the shown car in the details card
    const carId = Number(removeBtn.getAttribute("data-carId"));

    // Call wishlist.remove with carId passed in as a parameter
    wishlist.remove(carId);

    // Call updateDOMList
    updateDOMList();

    // Reset the content of the make, model, and year display to ""
    carMakeP.textContent = "";
    carModelP.textContent = "";
    carYearP.textContent = "";

    // Disable the remove button
    removeBtn.disabled = true;
}

// Event Listeners
form.addEventListener("submit", addCar);
removeBtn.addEventListener("click", removeCar);
