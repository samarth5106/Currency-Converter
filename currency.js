

const fromDropdown = document.getElementById("from");
const toDropdown = document.getElementById("to");

const fromImg = document.getElementById("img_frm");
const toImg = document.getElementById("img_to");

const btn = document.getElementById("exchange");
const output = document.querySelector(".msg");
const dropdown = document.querySelectorAll("select");

for(let select of dropdown){
    for(currcode in countryList){
        let newoption=document.createElement("option");
        newoption.value=currcode;
        newoption.innerText=currcode;
        if(select.id=="from" && currcode=="USD"){
            newoption.selected=true;
        }
        else if(select.id=="to" && currcode=="INR"){
            newoption.selected=true;
        }
        select.append(newoption);
    }
}
// Flag update

function updateFlag(selectElement, imgElement) {
    let currCode = selectElement.value;
    let countryCode = countryList[currCode];

    imgElement.src =
      `https://flagsapi.com/${countryCode}/flat/64.png`;
}
window.addEventListener("load", () => {
    updateFlag(fromDropdown, fromImg);
    updateFlag(toDropdown, toImg);
});

// From dropdown
fromDropdown.addEventListener("change", () => {
    updateFlag(fromDropdown, fromImg);
});

// To dropdown
toDropdown.addEventListener("change", () => {
    updateFlag(toDropdown, toImg);
});

// Exchange rate
btn.addEventListener("click", async (evt) => {
    evt.preventDefault();

    let amt = document.getElementById("val").value;

    if (amt === "" || amt < 1) {
        alert("Please enter a valid amount");
        return;
    }

    let from = fromDropdown.value.toLowerCase();
    let to = toDropdown.value.toLowerCase();

    const url =
`https://latest.currency-api.pages.dev/v1/currencies/${from}.json`;

    let response = await fetch(url);
  let data = await response.json();
  console.log(response);

let rate = data[from][to];

    let finalVal = (amt * rate).toFixed(2);

    output.innerText =
      `${amt} ${from.toUpperCase()} = ${finalVal} ${to.toUpperCase()}`;
});