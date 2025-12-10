//CRUD
let phones = ["Iphone xs", "Iphone 11", "Iphone 12", "Iphone 13"];
let prices = [200, 300, 350, 400];
let qyt = [5, 12, 3, 8];

function showPhones() {
  console.clear();
  phones.forEach((el, index) => {
    console.log(
      ` ${index + 1} - ${el} => price ${prices[index]}$ Qyt : ${qyt[index]}`
    );
  });
}

function addNewPhone() {
  console.clear();
  let phoneName = prompt("What Is The Name Of New Phone?");
  let phonePrice = +prompt("What Is The Price Of New Phone?");
  let phoneQyt = +prompt("What Is The Qyt Of New Phone?");
  phones.push(phoneName);
  prices.push(phonePrice);
  qyt.push(phoneQyt);
  showPhones();
}
function removePhone() {
  console.clear();
  let deletePhone = +prompt("What Is The No Of Phone Do You Wanna Delete?") - 1;
  phones.splice(deletePhone, 1);
  prices.splice(deletePhone, 1);
  qyt.splice(deletePhone, 1);
  showPhones();
}
function editPhone() {
  console.clear();
  let editName = confirm("Do Wanna Edit Phone Name?");
  if (editName == true) {
    let newNameNo = +prompt("What is the number of phone do you wanna rename?") - 1;
    let newName = prompt("What is the new name?");
    phones[newNameNo] = newName;
    showPhones();
  }
  let editPrice = +confirm("Do Wanna Edit Phone price?");
  if (editPrice == true) {
    let newPriceNo = +prompt("What is the number of phone do you wanna edit it's price?") - 1;
    let newPrice = prompt("What is the new price?");
    prices[newPriceNo] = newPrice;
    showPhones();
  }
  let editQyt = +confirm("Do Wanna Edit Phone Qyt?");
  if (editQyt == true) {
    let newQytNo = +prompt("What is the number of phone do you wanna edit it's Qyt?") - 1;
    let newQyt = prompt("What is the new  Qyt?");
    qyt[newQytNo] = newQyt;
    showPhones();
  }
}
