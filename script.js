const input = document.getElementById("display-box");
const buttons = document.querySelectorAll("button");

let str = ' ';
for (let i = 0; i < buttons.length; i++) {
  let buttonsElement = buttons?.[i];

  buttonsElement.addEventListener("click", (element) => {
    let innerHTML = element.target.innerHTML;
    if (innerHTML === 'AC') {
      str = ' ';
      // input.value = str;
    }
    else if(innerHTML === 'DEL'){
      str = str.substring(0, str.length-1);
      // input.value = str;
    }
    else if(innerHTML === '='){
      str = eval(str);
      // input.value = str;
    }
    else{
        str+=element.target.innerHTML;
        // input.value = str;  Set the value of an input field equal to whatever is stored in str.
    }
     input.value = str; // Reducing code redundancy by writing only once input.value = str it will apply same for each.
  });
}
