let input = document.querySelector("input");
let button = document.querySelector(".add-btn");
let ul = document.querySelector("ul");
let deleteAllBtn = document.querySelector(".delete-all-btn");

button.addEventListener("click", function () {
  if (!input.value) {
    return alert("Enter your value");
  } else {
    li = document.createElement("li");
    li.innerHTML = input.value;
    ul.appendChild(li);
    input.value = "";
    

    deleteAllBtn.disabled = false;
  }
      main();

});

deleteAllBtn.addEventListener("click", function () {
  ul.innerHTML = "";

  deleteAllBtn.disabled = true;
});

deleteAllBtn.disabled = true;



function main(name){
  localStorage.setItem("name",li.innerHTML);
}

function sub(ball){
  let data = localStorage.getItem("ball");
  li.innerHTML = data;
}
sub("ball");

