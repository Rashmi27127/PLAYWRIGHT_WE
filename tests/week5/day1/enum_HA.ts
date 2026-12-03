enum Environment{
    LOCAL="rashmi",
     DEVELOPMENT="mentor",
    STAGING=0, 
PRODUCTION
}
function runTests(env:Environment):void{//env=parameter name, Environemmt=parameter data type "enum"
console.log(env)
//console.log(`Running tests in ${Environment[env]} environment`);
//It converts the enum's numeric value back to its name.Environment[0] gives "LOCAL".
}

runTests(Environment.LOCAL)
runTests(Environment.DEVELOPMENT)
runTests(Environment.STAGING)
runTests(Environment.PRODUCTION)
