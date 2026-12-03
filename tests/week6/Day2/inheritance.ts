class Browser{
    browserType(){
console.log("chrome")
    }
    browserVersion(){
console.log("1.1.20")
    }
}

class Chrome extends Browser{
    launchBrowser(){
console.log("launched chrome browser")
    }
}

let ch=new Chrome()
ch.browserType()
ch.browserVersion()
ch.launchBrowser()

class Edge extends Browser{
    launchBrowser(){
console.log("launched edge browser")
    }
}

let ed =new Edge()
ed.browserType()
ed.browserVersion()
ed.launchBrowser()