import { StandardShipping } from '../public/standarShipping.js';
import { ExpressShipping } from '../public/expressShipping.js';
import { InternationalShipping } from '../public/internationalShipping.js';

export class ShippingCostCalculator {
    constructor() {
        this.strategies = {
            'standard': new StandardShipping(),
            'express': new ExpressShipping(),
            'international': new InternationalShipping()
        };
    }

    calculateCost(weight, distance, shippingMethod) {
        const strategy = this.strategies[shippingMethod];
        if (!strategy) {
            throw new Error("Invalid shipping method");
        }
        return strategy.calculateCost(weight, distance);
    }
}