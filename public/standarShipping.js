import { ShippingStrategy } from '../core/shippingStrategy.js';

export class StandardShipping extends ShippingStrategy {
    calculateCost(weight, distance) {
        return (weight * 10) + (distance * 5);
    }
}