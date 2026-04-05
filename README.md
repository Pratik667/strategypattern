# Shipping Strategy Calculator

A web application demonstrating the **Strategy Design Pattern** in JavaScript. This project calculates shipping costs based on package weight, distance, and shipping method using interchangeable algorithms.

## 🎯 What is the Strategy Pattern?

The Strategy Pattern is a behavioral design pattern that enables selecting an algorithm's behavior at runtime. Instead of implementing multiple algorithms directly in a class, you define a family of algorithms, encapsulate each one, and make them interchangeable.

### Key Components:
- **Context**: Maintains a reference to a strategy object and delegates work to it
- **Strategy Interface**: Defines the common interface for all concrete strategies
- **Concrete Strategies**: Implement the strategy interface with specific algorithms

### Benefits:
- **Open/Closed Principle**: Easy to add new algorithms without modifying existing code
- **Single Responsibility**: Each strategy handles one specific algorithm
- **Runtime Flexibility**: Switch algorithms dynamically
- **Testability**: Strategies can be tested independently

## 🏗️ Project Structure

```
shipping-strategy/
├── index.html              # Main HTML page with form
├── main.js                 # Entry point, handles form submission
├── shippingCostCalculator.js # Context class (Strategy Pattern)
├── shippingStrategy.js     # Abstract strategy base class
├── standarShipping.js      # Concrete strategy: Standard shipping
├── expressShipping.js      # Concrete strategy: Express shipping
├── internationalShipping.js # Concrete strategy: International shipping
├── style.css               # Basic styling
└── README.md              # This file
```

## Link: https://pratik667.github.io/strategypattern/index.html

## 🚀 How to Run

### Option 1: Direct File Access (Limited)
1. Open `index.html` directly in a modern browser
2. Note: ES6 modules may not load due to browser security restrictions

### Option 2: Local Server (Recommended)
1. Start a local HTTP server in the project directory
2. Open `http://localhost:8000` in your browser

#### Using Python:
```bash
cd shipping-strategy
python -m http.server 8000
```

#### Using Node.js:
```bash
npx http-server
```

#### Using PowerShell (Windows):
Run the provided PowerShell command in the terminal to start a simple server.

## 💡 How It Works

1. **User Input**: Enter package weight (kg), shipping distance (km), and select method
2. **Strategy Selection**: `ShippingCostCalculator` chooses the appropriate strategy based on method
3. **Cost Calculation**: The selected strategy calculates cost using its specific formula:
   - **Standard**: `(weight × 10) + (distance × 5)`
   - **Express**: `(weight × 20) + (distance × 10)`
   - **International**: `(weight × 30) + (distance × 15)`
4. **Display Result**: Cost is shown in Rupees (Rs)

## 🔧 Technical Details

- **Language**: JavaScript (ES6+)
- **Modules**: Uses ES6 import/export for clean modularity
- **Pattern**: Strategy Pattern for algorithm selection
- **Browser Support**: Modern browsers with ES6 module support

## 📚 Learning Outcomes

This project demonstrates:
- Implementing the Strategy Pattern in JavaScript
- ES6 module system for code organization
- Separation of concerns and encapsulation
- Dynamic algorithm selection
- Web application development basics

## 🤝 Contributing

Feel free to:
- Add new shipping methods (create new strategy classes)
- Improve the UI/UX
- Add input validation
- Implement additional features like discounts or taxes

## 📄 License

This project is for educational purposes. Feel free to use and modify as needed. 
