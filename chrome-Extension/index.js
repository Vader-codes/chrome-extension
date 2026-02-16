const ulEl = document.getElementById("ul-el");
let myLeads = [];
const inputEl = document.getElementById("input-el");

const saveButton = document.getElementById("input-btn");

localStorage.setItem("myLeads", inputEl.value);
console.log(localStorage.getItem("myLeads"));
localStorage.clear("myLeads");

saveButton.addEventListener("click", function () {
  myLeads.push(inputEl.value);
  renderLeads();
  inputEl.value = "";
});

function renderLeads() {
  let listItems = "";
  for (let i = 0; i < myLeads.length; i++) {
    listItems += `<li>
                          <a target='_blank' href='${myLeads[i]}'>${myLeads[i]} </a> 
                     </li>`;
  }
  ulEl.innerHTML = listItems;
}
