class LoginTest {

    public browserName = "Chrome"

    private password = "admin123"

    protected userName = "tester"


      public openApplication() {
        console.log("Opening application in " + this.browserName)
    }

    public login() {
        console.log("Username: " + this.userName)
        console.log("Password: " + this.password)
        console.log("Login successful")
    }
}
let login = new LoginTest()

login.openApplication()

login.login()

console.log(login.browserName)