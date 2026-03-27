let myLeads = [];
const inputEl = document.getElementById("input-el");
const inputBtn = document.getElementById("input-btn");
const ulEl = document.getElementById("ul-el");
const deleteBtn = document.getElementById("delete-btn");
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"));
const tabBtn = document.getElementById("tab-btn");

if (leadsFromLocalStorage) {
  myLeads = leadsFromLocalStorage;
  render(myLeads);
}

tabBtn.addEventListener("click", function(){
  // console.log(tabs[0].url)
  chrome.tabs.query({active: true, currentWindow:true}, function(tabs) {
    myLeads.push(tabs[0].url)
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads)
  })
})
function render(leads) {
  let listItems = "";
  for (let i = 0; i < leads.length; i++) {
    listItems += `
            <li>
                <a target='_blank' href='${leads[i]}'>
                    ${leads[i]}
                </a>
                <button class="delete-item-btn" data-index="${i}">🗑️</button>
            </li>
        `;
  }
  ulEl.innerHTML = listItems;
}

deleteBtn.addEventListener("dblclick", function () {
  localStorage.clear();
  myLeads = [];
  render(myLeads);
});

inputBtn.addEventListener("click", function () {
  myLeads.push(inputEl.value);
  inputEl.value = "";
  localStorage.setItem("myLeads", JSON.stringify(myLeads));
  render(myLeads);
  console.log(localStorage.getItem("myLeads"));
});
// Listen for clicks on the entire list
ulEl.addEventListener("click", function(e) {
  // Check if what was clicked is actually the trash button
  if (e.target.classList.contains("delete-item-btn")) {
    const index = e.target.getAttribute("data-index"); // Get the position
    myLeads.splice(index, 1); // Remove it from the array
    localStorage.setItem("myLeads", JSON.stringify(myLeads)); // Update storage
    render(myLeads); // Refresh the list
  }
});