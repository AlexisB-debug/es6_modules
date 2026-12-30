import { Car } from "./car.js";

export class WishList {
    constructor() {
        this.list = [];
        this.nextId = 0;
    }

    add(make, model, year) {
        const car = new Car(++this.nextId, make, model, year);
        this.list.push(car);

        // keep the wish list sorted alphabetically by make and model
        // localeCompare() ensures true alphabetical sorting regardless of capitalization
        this.list.sort((a, b) =>
            `${a.make} ${a.model}`.localeCompare(`${b.make} ${b.model}`, undefined, {
                sensitivity: "base",
            })
        );
    }

    remove(carId) {
        this.list = this.list.filter((car) => car.id !== carId);
    }
}
