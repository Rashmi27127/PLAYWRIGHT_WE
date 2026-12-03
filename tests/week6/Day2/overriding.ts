class Browser{

    browserVersion(){
console.log("1.1.2")
    }
}

class Chrome extends Browser{
    browserVersion(){
console.log("2.2.3")
    }
}

let ch= new Chrome
ch.browserVersion()
