/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/car.js"
/*!********************!*\
  !*** ./src/car.js ***!
  \********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Car: () => (/* binding */ Car)\n/* harmony export */ });\nclass Car {\r\n    constructor(id, make, model, year) {\r\n        this.id = id;\r\n        this.make = make;\r\n        this.model = model;\r\n        this.year = year;\r\n    }\r\n}\r\n\n\n//# sourceURL=webpack://es6_modules/./src/car.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _wishlist_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./wishlist.js */ \"./src/wishlist.js\");\nconsole.log(\"Hello World\");\r\n\r\n// TODO\r\n// Import WishList from wishlist.js\r\n\r\n\r\n// Select the form\r\nconst form = document.querySelector(\"#submitForm\");\r\n\r\n// Select the input for car make, car model, car year\r\nconst makeInput = document.querySelector(\"#makeInput\");\r\nconst modelInput = document.querySelector(\"#modelInput\");\r\nconst yearInput = document.querySelector(\"#yearInput\");\r\n\r\n// Select the paragraph element for car make, car model, car year\r\nconst carMakeP = document.querySelector(\"#car-make\");\r\nconst carModelP = document.querySelector(\"#car-model\");\r\nconst carYearP = document.querySelector(\"#car-year\");\r\n\r\n// Select the remove button\r\nconst removeBtn = document.querySelector(\".removeBtn\");\r\n\r\n// Select the wishlist unordered list element\r\nconst wishlistUl = document.querySelector(\"#wishListContainer > ul\");\r\n\r\n// create an instance from the WishList class\r\nconst wishlist = new _wishlist_js__WEBPACK_IMPORTED_MODULE_0__.WishList();\r\n\r\nfunction showCarDetails(car) {\r\n    // Reset the content of the make display to car.make\r\n    carMakeP.textContent = car.make;\r\n\r\n    // Reset the content of the model display to car.model\r\n    carModelP.textContent = car.model;\r\n\r\n    // Reset the content of the year display to car.year\r\n    carYearP.textContent = car.year;\r\n\r\n    // Enable the remove button\r\n    removeBtn.disabled = false;\r\n\r\n    // set a custom data- attribute on the DOM element\r\n    // that corresponds with the selected element\r\n    removeBtn.setAttribute(\"data-carId\", car.id);\r\n}\r\n\r\n//Create a function called updateDOMList\r\n// that will update the ul with the latest cars in wishlist.\r\nfunction updateDOMList() {\r\n    // Clear the contents of the ul\r\n    wishlistUl.innerHTML = \"\";\r\n\r\n    // Use Bootstrap 4.5 classes to style cars as interactive buttons and highlight the selected car\r\n\r\n    // style the \u003cul> as a clean Bootstrap list\r\n    wishlistUl.className = \"list-group\";\r\n\r\n    // Iterate over each car in wishlist.list\r\n    wishlist.list.forEach((car) => {\r\n        // For each car, it should create a li\r\n        const li = document.createElement(\"li\");\r\n\r\n        // that displays the car's make and model\r\n        li.textContent = `${car.make} ${car.model}`;\r\n\r\n        // Makes each car look like a clickable button with hover effects\r\n        li.className = \"list-group-item list -group-item-action\";\r\n        li.style.cursor = \"pointer\";\r\n\r\n        // Add a click event listener to the li that\r\n        // passes in an inline callback function that\r\n        // calls showCarDetails and passes it the car object\r\n        li.addEventListener(\"click\", () => {\r\n            // Remove highlight from all cars, then highlight the clicked car\r\n            document\r\n                .querySelectorAll(\"#wishListContainer li\")\r\n                .forEach((li) => li.classList.remove(\"active\"));\r\n            li.classList.add(\"active\");\r\n\r\n            showCarDetails(car)\r\n        });\r\n\r\n        // Append each li to the ul\r\n        wishlistUl.appendChild(li);\r\n    });\r\n}\r\n\r\n//Create a function called addCar that\r\n// will add a car to wishlist\r\nfunction addCar(event) {\r\n    //Prevent the default for the submission event\r\n    event.preventDefault();\r\n\r\n    // Call wishlist.add with the values from\r\n    // the make, model and year inputs passed in as parameters\r\n    const make = makeInput.value;\r\n    const model = modelInput.value;\r\n    const year = yearInput.value;\r\n\r\n    wishlist.add(make, model, year);\r\n\r\n    // Call updateDOMList\r\n    updateDOMList();\r\n\r\n    // Clear inputs after adding\r\n    makeInput.value = \"\";\r\n    modelInput.value = \"\";\r\n    yearInput.value = \"\";\r\n}\r\n\r\n// Create a function called removeCar that\r\n// will remove a car from wishlist\r\nfunction removeCar() {\r\n    // Grab the value of a custom data- attribute that\r\n    // will correspond with the shown car in the details card\r\n    const carId = Number(removeBtn.getAttribute(\"data-carId\"));\r\n\r\n    // Call wishlist.remove with carId passed in as a parameter\r\n    wishlist.remove(carId);\r\n\r\n    // Call updateDOMList\r\n    updateDOMList();\r\n\r\n    // Reset the content of the make, model, and year display to \"\"\r\n    carMakeP.textContent = \"\";\r\n    carModelP.textContent = \"\";\r\n    carYearP.textContent = \"\";\r\n\r\n    // Disable the remove button\r\n    removeBtn.disabled = true;\r\n}\r\n\r\n// Event Listeners\r\nform.addEventListener(\"submit\", addCar);\r\nremoveBtn.addEventListener(\"click\", removeCar);\r\n\n\n//# sourceURL=webpack://es6_modules/./src/index.js?\n}");

/***/ },

/***/ "./src/wishlist.js"
/*!*************************!*\
  !*** ./src/wishlist.js ***!
  \*************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   WishList: () => (/* binding */ WishList)\n/* harmony export */ });\n/* harmony import */ var _car_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./car.js */ \"./src/car.js\");\n\r\n\r\nclass WishList {\r\n    constructor() {\r\n        this.list = [];\r\n        this.nextId = 0;\r\n    }\r\n\r\n    add(make, model, year) {\r\n        const car = new _car_js__WEBPACK_IMPORTED_MODULE_0__.Car(++this.nextId, make, model, year);\r\n        this.list.push(car);\r\n\r\n        // keep the wish list sorted alphabetically by make and model\r\n        // localeCompare() ensures true alphabetical sorting regardless of capitalization\r\n        this.list.sort((a, b) =>\r\n            `${a.make} ${a.model}`.localeCompare(`${b.make} ${b.model}`, undefined, {\r\n                sensitivity: \"base\",\r\n            })\r\n        );\r\n    }\r\n\r\n    remove(carId) {\r\n        this.list = this.list.filter((car) => car.id !== carId);\r\n    }\r\n}\r\n\n\n//# sourceURL=webpack://es6_modules/./src/wishlist.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => (Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } }));
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;