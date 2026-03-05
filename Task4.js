function convertAndCheck()
{

    let value = "50";
    let num = Number(value);   
    let result = num + 10;

    console.log("Result =", result);

    if(result > 60)
    {
        console.log("Result is greater than 60");
    }
    else
    {
        console.log("Result is not greater than 60");
    }

    console.log("Numbers from 1 to " + result);

    for(let i = 1; i <= result; i++)
    {
        console.log(i);
    }

}

convertAndCheck();