import { ShippingStrategy } from '../core/shippingStrategy.js';

export class InternationalShipping extends ShippingStrategy {
    calculateCost(weight, distance) {
        return (weight * 30) + (distance * 15);
    }
}