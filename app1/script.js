let num1 = "";
let num2 = "";
let operator = "";
let step = 1;
let stepCompleted = false;
let reqTwoNum = true;

document.addEventListener('click', (event) => {

    const rows = document.getElementById("rows");
    const helpText = document.getElementById("helpText");
    const Output = document.getElementById("Output");
    const divOperators = document.getElementById("divOperators");
    const button = event.target.closest('button');
    const switchNum = document.getElementById("switchNum");

  if (button) 
  {
    const label = button.textContent.trim();

    if(label === "+/-" && (step === 1 || step === 3))
    {
        if(num1.startsWith("-"))
        {
            num1 = num1.slice(1);
            
        } else
        {
            num1 = "-" + num1;
        }
        Output.textContent =  "Number entered: " + num1;
    }

    if(step === 1 && label != "Enter" && label != "+/-")
    {
        num1 += label;
        num1 = String(num1);
        Output.textContent =  "Number entered: " + num1;

    } else if(step === 1 && label === "Enter" && label != "+/-")
    {
        stepCompleted = true;
        rows.style.visibility = "hidden";
        switchNum.style.visibility = "hidden";
        helpText.style.visibility = "visible";
        divOperators.style.visibility = "visible";
        Output.textContent = "The number entered was " + num1;
        
    } else if(label === "Enter" && Number(num1) === -1)
    {
        Output.textContent = "You need to enter a number before pressing enter";
    }

    if(step === 2 && label != "Enter")
    {
        stepCompleted = true;
        operator = label.trim();
        rows.style.visibility = "visible";
        switchNum.style.visibility = "visible";
        helpText.style.visibility = "hidden";
        divOperators.style.visibility = "hidden";
        Output.textContent = "The Operator entered was: " + operator;

        if(["^", "√", "|", "Sin", "Cos", "Tan", "ln", "aSin", "aCos", "aTan", "e^", "∛"].includes(operator))
        {
            reqTwoNum = false;
            step = 4;
            OutputText(Output);
        }
    }

    if(step === 3 && label != "Enter" && reqTwoNum)
    {
        num2 += label;
        num2 = String(num2);
        Output.textContent =  "Number entered: " + num2;

    } else if(step === 3 && label === "Enter" && reqTwoNum)
    {
        stepCompleted = true;
        OutputText(Output);
    }

    if(stepCompleted)
    {
        step += 1;
        stepCompleted = false;
    }
  }
});

function OutputText(Output)
{
    rows.style.visibility = "hidden";
    switchNum.style.visibility = "hidden";
    helpText.style.visibility = "hidden";
    operators.style.visibility = "hidden";

    let answer = 0;
    let intNum1 = Number(num1);
    let intNum2 = Number(num2);
    let outputTxt = `The Equation is: ${num1} ${operator} ${num2} = ${answer}`;

    if(operator == "+")
        answer = intNum1 + intNum2;
    if(operator === "-")
        answer = intNum1 - intNum2;
    if(operator === "*")
        answer = intNum1 * intNum2;
    if(operator === "/")
        answer = intNum1 / intNum2;
    if(operator === "%")
        answer = intNum1 % intNum2

    outputTxt = `The Equation is: ${num1} ${operator} ${num2} = ${answer}`;
    
    if(operator === "^")
    {
        answer = Math.pow(intNum1, intNum2);
        outputTxt = `The Equation is: ${num1}^${num2} = ${answer}`;
    }
    
    if(operator === "√")
    {
        answer = Math.sqrt(intNum1);
        outputTxt = `The Equation is: √${num1} = ${answer}`;
    }

    if(operator === "|")
    {
        answer = Math.abs(intNum1);
        outputTxt = `The Equation is: |${num1}| = ${answer}`;
    }

    if(operator === "Sin")
    {
        answer = Math.sin(intNum1);
        outputTxt = `The Equation is: Sin(${num1}) = ${answer}`;
    }

    if(operator === "aSin")
    {
        answer = Math.asin(intNum1);
        outputTxt = `The Equation is: aSin(${num1}) = ${answer}`;
    }

    if(operator === "Cos")
    {
        answer = Math.cos(intNum1);
        outputTxt = `The Equation is: Cos(${num1}) = ${answer}`;
    }

    if(operator === "aCos")
    {
        answer = Math.acos(intNum1);
        outputTxt = `The Equation is: aCos(${num1}) = ${answer}`;
    }

    if(operator === "Tan")
    {
        answer = Math.tan(intNum1);
        outputTxt = `The Equation is: Tan(${num1}) = ${answer}`;
    }

    if(operator === "aTan")
    {
        answer = Math.atan(intNum1);
        outputTxt = `The Equation is: aTan(${num1}) = ${answer}`;
    }

    if(operator === "ln")
    {
        answer = Math.log(intNum1);
        outputTxt = `The Equation is: Log(${num1}) = ${answer}`;
    }

    if(operator === "e^")
    {
        answer = Math.exp(intNum1);
        outputTxt = `The Equation is: e^(${num1}) = ${answer}`;
    }

    if(operator === "∛")
    {
        answer = Math.cbrt(intNum1);
        outputTxt = `The Equation is: ∛(${num1}) = ${answer}`;
    }

    if(operator === "hypot")
    {
        answer = Math.hypot(intNum1, intNum2);
        outputTxt = `The Equation is: √(${num1}^2 + ${num2}^2) = ${answer}`;
    }

    Output.textContent = outputTxt;
}