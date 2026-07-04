// function updateName() {
//     const name = prompt("Enter a new name");
//     button.textContent = `press to continue ${name}`;
// }

// const button = document.querySelector("button");
// button.addEventListener("click", updateName);


function createHeader() {
  const header = document.createElement("h1");
  header.textContent = "You clicked the button!";
  document.body.appendChild(header);
}

const buttons = document.querySelectorAll("button");

for (const button of buttons) {
  button.addEventListener("click", createHeader);
}



function updateName() {
    const name = prompt("Enter a new name");
    button.textContent = `press button to continue: ${name}`;
}

const button = document.querySelector("button");
button.addEventListener("click", updateName);