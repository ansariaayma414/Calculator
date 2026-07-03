const input = document.getElementById("display-box");
const buttons = document.querySelectorAll("button");

let str = " ";
for (let i = 0; i < buttons.length; i++) {
  let buttonsElement = buttons?.[i];

  buttonsElement.addEventListener("click", (element) => {
    let innerHTML = element.target.innerHTML;
    if (innerHTML === "AC") {
    }
    else if(innerHTML === 'DEL'){}
    else{
        str+=element.target.innerHTML;
        input.value = str;  //  Set the value of an input field equal to whatever is stored in str.
    }
  });
}
