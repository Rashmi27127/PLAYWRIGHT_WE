
// Part 1: Interface

interface PageRules {
    verifyPage(): void;
}


// Part 2: Abstract Class

abstract class BasePage {

    waitForPageLoad(): void {
        console.log("Waiting for page to load");
    }

    getPageTitle(): void {
        console.log("Getting page title");
    }
}


// Part 3: Login Page

class LoginPage extends BasePage implements PageRules {

    verifyPage(): void {
        console.log("Login Page Verified");
    }

    enterUsername(): void {
        console.log("Username Entered");
    }

    enterPassword(): void {
        console.log("Password Entered");
    }

    clickLogin(): void {
        console.log("Login Button Clicked");
    }
}


// Part 4: Product Page

class ProductPage extends BasePage implements PageRules {

    verifyPage(): void {
        console.log("Product Page Verified");
    }

    searchProduct(): void {
        console.log("Product Searched");
    }

    addToCart(): void {
        console.log("Product Added to Cart");
    }
}


// Part 5: Execute

let login = new LoginPage();

login.waitForPageLoad();
login.verifyPage();
login.enterUsername();
login.enterPassword();
login.clickLogin();
login.getPageTitle();
