import { ShippingCostCalculator } from './core/shippingCostCalculator.js';

window.calculateShippingCost = function(event) {
    event.preventDefault(); 
    const weight = parseFloat(document.getElementById('weight').value);
    const distance = parseFloat(document.getElementById('distance').value);
    const shippingMethod = document.getElementById('shipping-method').value;
    const calculator = new ShippingCostCalculator();
    const cost = calculator.calculateCost(weight, distance, shippingMethod);
    document.getElementById('result').textContent = `Shipping Cost: Rs: ${cost}`;
};