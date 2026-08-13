console.clear();

let btn = document.querySelector(".btn");
let text = document.querySelector(".text");

text.textContent = "Enter your weight, height and age";

btn.addEventListener("click", function () {
    let weight = +document.getElementById("weight").value;
    let height = +document.getElementById("height").value;
    let age = +document.getElementById("age").value;

    if (weight <= 0 || height <= 0 || age <= 0) {
        text.textContent = "Enter valid values!";
        return;
    }

    height = height / 100;

    let bmi = weight / (height * height);
    let result;

    if (age < 65) {
        if (bmi < 18.5) result = "Underweight";
        else if (bmi < 25) result = "Normal weight";
        else if (bmi < 30) result = "Overweight";
        else result = "Obesity";
    } else {
        if (bmi < 23) result = "Low BMI";
        else if (bmi <= 28) result = "Normal range";
        else result = "High BMI";
    }

    text.textContent = `BMI: ${bmi.toFixed(1)} - ${result}`;
});