const ulEl = document.getElementById("ul-el");
let myLeads = [];

const inputEl = document.getElementById("input-el");

const saveButton = document.getElementById("input-btn");

const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"));

const tabBtn = document.getElementById("tab-btn");

tabBtn.addEventListener("click", function () {
  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    myLeads.push(tabs[0].url);
    localStorage.setItem("myLeads", JSON.stringify(myLeads));
    render(myLeads);
  });
});

if (leadsFromLocalStorage) {
  // leadsFromLocalStorage
  myLeads = leadsFromLocalStorage;
  render(myLeads);
}

function render(leads) {
  let listItems = "";
  for (let i = 0; i < leads.length; i++) {
    listItems += `<li>
                          <a target='_blank' href='${leads[i]}'>${leads[i]} </a> 
                     </li>`;
  }
  ulEl.innerHTML = listItems;
}

saveButton.addEventListener("click", function () {
  myLeads.push(inputEl.value);
  inputEl.value = "";
  // save the input data into localStorage
  localStorage.setItem("myLeads", JSON.stringify(myLeads));

  render(myLeads);

  // console.log the myleads from localStronge
  console.log(localStorage.getItem("myLeads"));
});

// target the delete button tag
let deleteButton = document.getElementById("del-btn");
deleteButton.addEventListener("dblclick", function () {
  localStorage.clear();
  myLeads = [];
  render(myLeads);
});
