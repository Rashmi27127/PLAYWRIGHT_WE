class Student {

    studentName: string
    course: string

     constructor(studentName: string, course: string) {
        this.studentName = studentName
        this.course = course
    }

displayDetails() {
    console.log("Student Name: " + this.studentName)
    console.log("Course: " + this.course)
}
}
let student1 = new Student("Hari", "Playwright with TypeScript")

let student2 = new Student("Ram", "Selenium with Java")
student1.displayDetails()

student2.displayDetails()