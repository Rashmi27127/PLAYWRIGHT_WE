
class WebComponent {

    selector: string;

    // Parent class constructor
    constructor(selector: string) {

        this.selector = selector;

    }

    // Parent method
    click() {

        console.log("Clicking on element: " + this.selector);

    }

    // Parent method
    focus() {

        console.log("Focusing on element: " + this.selector);

    }

}


// Child class 1
class Button extends WebComponent {

    // Overriding parent click method
    override click() {

        super.click();

        console.log("Button clicked successfully");

    }

}


// Child class 2
class TextInput extends WebComponent {

    value: string = "";

    enterText(text: string) {

        this.value = text;

        console.log("Entering text: " + this.value + " into " + this.selector);

    }

}


// Testing the components
function testComponents() {

    // Creating Button object
    let btn = new Button("#loginButton");

    // Creating TextInput object
    let input = new TextInput("#username");

    // Button operations
    btn.click();
    btn.focus();

    // TextInput operations
    input.focus();
    input.enterText("Rashmi");

}


// Calling function
testComponents();
