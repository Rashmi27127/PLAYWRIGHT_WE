
class BasePage {

    findElement(locator: string) {

        console.log("Finding element: " + locator);

    }

    clickElement(locator: string) {

        console.log("Clicking element: " + locator);

    }

    enterText(locator: string, text: string) {

        console.log("Entering text: " + text + " into " + locator);

    }

    performCommonTasks() {

        console.log("Performing common page tasks");

    }

}


// Child class
class LoginPage extends BasePage {

    // Overriding parent method
    override performCommonTasks() {

        console.log("Performing Login Page tasks");

        // Calling parent method
        super.performCommonTasks();

    }

}


// Creating parent class object
let base = new BasePage();

base.findElement("#username");

base.clickElement("#loginButton");

base.enterText("#username", "Rashmi");

base.performCommonTasks();


// Creating child class object
let login = new LoginPage();

login.findElement("#password");

login.enterText("#password", "admin123");

login.clickElement("#loginButton");

login.performCommonTasks();
