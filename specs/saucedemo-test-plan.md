# Saucedemo End-to-End Test Plan

## Application Overview

Saucedemo is a sample e-commerce storefront used to validate the end-to-end shopping flow. The app requires a login, supports browsing and sorting products, allows cart management, supports checkout with customer details, and ends with an order confirmation page.

## Test Scenarios

### 1. Core User Operations

**Seed:** `tests/seed.spec.ts`

#### 1.1. Login and access the product catalog

**File:** `tests/core/login.spec.ts`

**Steps:**
  1. Open the Swag Labs homepage at https://www.saucedemo.com/
    - expect: The page loads and displays the login form.
  2. Enter the valid username 'standard_user' and password 'secret_sauce'
    - expect: The username and password fields are accepted.
  3. Click the Login button
    - expect: The user is redirected to the inventory page.
    - expect: The product catalog is visible with multiple items and the shopping cart icon is available.
  4. Attempt to log in with invalid credentials
    - expect: An error message appears and access is denied.
    - expect: The user remains on the login page until valid credentials are entered.

#### 1.2. Browse and sort the product catalog

**File:** `tests/core/browse.spec.ts`

**Steps:**
  1. Sign in with a valid user and wait for the inventory page to load
    - expect: The product grid displays all catalog items.
  2. Use the Sort dropdown to choose 'Price (low to high)'
    - expect: The product list reorders by price from lowest to highest.
    - expect: The first visible item reflects the lowest price on the page.
  3. Select one product title or image to open the product detail page
    - expect: The item detail page opens with the selected product information and 'Add to cart' action.
  4. Use the browser back button to return to the catalog
    - expect: The inventory page loads again without losing the login session.

#### 1.3. Add products to the cart and manage cart contents

**File:** `tests/core/cart.spec.ts`

**Steps:**
  1. From the inventory page, add two products to the cart
    - expect: Each product shows a cart badge or changes to 'Remove'.
    - expect: The shopping cart count increments to 2.
  2. Open the shopping cart from the cart icon
    - expect: The cart page lists the selected products and their prices.
    - expect: The cart total reflects the selected items.
  3. Remove one product from the cart and continue shopping
    - expect: The removed product disappears from the cart list.
    - expect: The cart count and subtotal update correctly.
  4. Click 'Continue Shopping' and return to the catalog
    - expect: The user returns to the product list without losing the remaining cart item.

#### 1.4. Complete checkout with valid customer details

**File:** `tests/core/checkout.spec.ts`

**Steps:**
  1. From the cart page, click 'Checkout'
    - expect: The checkout form loads with fields for first name, last name, and postal code.
  2. Leave one or more fields empty and click Continue
    - expect: Validation prevents the form from being submitted.
    - expect: An error message is shown indicating the missing information.
  3. Enter valid values for first name, last name, and postal code
    - expect: The form accepts the input and the user proceeds to the overview page.
  4. Review the order summary and verify item totals
    - expect: The order overview includes product information, quantity, and total payment summary.
    - expect: The user can proceed to final purchase.

#### 1.5. Finish the purchase and confirm the order

**File:** `tests/core/complete-order.spec.ts`

**Steps:**
  1. Click the 'Finish' button on the overview page
    - expect: The order is submitted and the confirmation page loads.
  2. Verify the confirmation message and success state
    - expect: The page displays a success banner or confirmation message indicating the order has been completed.
    - expect: A thank-you message or receipt summary is visible.
  3. Use the navigation or logout flow to leave the session
    - expect: The user can safely return to the login screen or continue browsing without the previous session being confused with a new order.
