const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
buttons.forEach(function(button) {
    button.addEventListener("click",function(){
        let value = button.innerText;

if (value === "c") {
    display.value = " ";
}
else if (value === "=") {
    try {
        display.value =eval(display.value);
    } catch {
        display.value = "Error";
    }
}    else {
        display.value += value;
    }
    });
});
