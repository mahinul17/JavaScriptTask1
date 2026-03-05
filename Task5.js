function showStudents(){

    let students = ["A", "B", "C", "D"];
    console.log("Student Names:");

    for(let name of students)
    {
        console.log(name);
    }

    console.log("Student Information:");

    for(let name of students)
    {
        console.log(name + " is a student");
    }

    if(students.length > 2)
    {
        console.log("Number of students is greater than 2");
    }
    else
    {
        console.log("Number of students is not greater than 2");
    }

}

showStudents();