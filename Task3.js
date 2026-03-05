function checkEvenOdd(number){

    if(number % 2 == 0)
    {
        console.log("The number is Even");
    }
    else
    {
        console.log("The number is Odd");
    }

    console.log("Numbers from 1 to " + number);

    for(let i = 1; i <= number; i++)
    {
        console.log(i);
    }
}

checkEvenOdd(7);