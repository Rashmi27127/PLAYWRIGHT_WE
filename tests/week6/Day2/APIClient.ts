
class APIClient {

    // Overload signature 1
    sendRequest(endpoint: string): void;

    // Overload signature 2
    sendRequest(endpoint: string, requestBody: string, requestStatus: boolean): void;

    // Single implementation
    sendRequest(
        endpoint: string,
        requestBody?: string,
        requestStatus?: boolean
    ): void {

        if (requestBody && requestStatus !== undefined) {

            console.log("API Endpoint: " + endpoint);

            console.log("Request Body: " + requestBody);

            if (requestStatus) {
                console.log("Request Status: Successful");
            } else {
                console.log("Request Status: Failed");
            }

        } else {

            console.log("API Endpoint: " + endpoint);

            console.log("Sending API Request");

        }

    }

    // Method to demonstrate overloading
    demonstrateRequest() {

        this.sendRequest("/api/users");

        this.sendRequest(
            "/api/login",
            '{"username":"Rashmi","password":"12345"}',
            true
        );

    }

}

// Creating object
let api = new APIClient();

// Calling first version
api.sendRequest("/api/users");

// Calling second version
api.sendRequest(
    "/api/login",
    '{"username":"Rashmi","password":"12345"}',
    true
);

// Calling demonstration method
api.demonstrateRequest();
