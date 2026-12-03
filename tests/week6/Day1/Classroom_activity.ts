class Operation{
    public add(){
console.log("addition")
    }

    private sub(){
console.log("subtraction")
    }

    protected mul(){
console.log("multiplication")
    }
public get readata(){//read the method sub 
    return this.sub()
}
}



class ChildOperation extends Operation {

    public display() {
        this.mul()
    }
}

let calloperation= new Operation()// parent objecst creation
calloperation.add()
console.log(calloperation.readata)

let child = new ChildOperation()// child object creation
child.display()

 