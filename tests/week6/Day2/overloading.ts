class TextBox{
   
    fill(text: string):void;

    
      fill(text: string, locator: string): void;
      fill(text:string, locator?: string):void{
if(locator){
        console.log("print the loccator")


    }else{
        console.log("print the text")
    }
      }

    
}

let tb= new TextBox();
tb.fill("Rashmi")
tb.fill("Rashmi", "#username")