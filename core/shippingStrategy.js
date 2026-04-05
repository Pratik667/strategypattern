export class ShippingStrategy {
    calculateCost(weight, distance) {
        throw new Error("This method should be overridden!");
    }
}