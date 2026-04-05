import { ShippingStrategy } from '../core/shippingStrategy.js';

export class ExpressShipping extends ShippingStrategy {
    calculateCost(weight, distance) {
        return (weight * 20) + (distance * 10);
    }
}