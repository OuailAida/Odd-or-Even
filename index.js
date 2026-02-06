//Practice 

const inputElement = document.getElementById("oddEven");
const button = document.getElementById("numBtn");
const result = document.getElementById("result");
const ns = document.getElementById("Ns");


button.onclick = function () {
  let num = Number(inputElement.value);
  if (num % 2) {
    result.textContent = "this is an odd number🎇";
  } else  {
    result.textContent = "this is an even number🎆";
  }
};