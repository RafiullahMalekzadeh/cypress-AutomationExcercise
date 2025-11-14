Cypress Automation Project – AutomationExercise.com





Author: Rafiullah Malekzadeh

Date: November 14, 2025









📌 Project Overview





This project is an end-to-end web automation suite built using Cypress, targeting the demo e-commerce website AutomationExercise.com.

The goal of this project is to demonstrate professional-level automation skills—including functional testing, API validation, performance measurement, accessibility testing, and debugging techniques.



AutomationExercise.com was selected due to its wide range of real-world features such as user registration, login, products, carts, forms, and public API endpoints—making it an ideal platform for comprehensive QA automation.









🎯 Objectives





Automate core user workflows for a realistic web application
Perform UI, API, performance, and accessibility testing
Apply best practices for selectors, structure, assertions, and error handling
Demonstrate debugging and troubleshooting skills
Provide full documentation and a demo video
Showcase Cypress proficiency with modern QA standards










🧪 Test Coverage







1. Functional UI Testing





Includes automated tests for:



User Registration
User Login (valid & invalid)
Product Search
Viewing Product Details
Add to Cart
Contact Us Form (with file upload)
Navigation and UI Assertions






2. API Testing





Test coverage for AutomationExercise public endpoints:



GET /api/productsList
POST /api/searchProduct
POST /api/verifyLogin




Validating:



Status codes
Response structure
Error handling behavior






3. Debugging Demonstration





Includes:



Intentionally failing test
Fixing error using:
Cypress .pause()
Cypress .debug()
Time-travel snapshots
Chrome DevTools

Screenshot/video documentation of fix






4. Performance Testing





Measures homepage and product page load times
Uses cy.intercept() to capture request timing
Asserts performance stays within acceptable thresholds






5. Accessibility Testing





Using cypress-axe to detect accessibility violations on:



Homepage
Login Page
Products Page




Results include severity, impacted elements, and recommendations.
