const buttonSection = document.getElementById("buttonSection");
const cardSection = document.getElementById("cardSection");
const cartPush = document.getElementById("cartPush");
let totalCount = document.getElementById("totalCount");
let arr = [];

async function categoryLoad() {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/categories",
  );
  const data = await res.json();

  let caData = data.categories;
  buttonSection.innerHTML = "";
  for (let text of caData) {
    const button = document.createElement("button");
    button.innerText = text.category_name;
    button.onclick = () => categoryButton(text.id);
    button.className = "btn btn-outline w-full mb-2";
    buttonSection.appendChild(button);
  }
}
function categoryButton(id) {
  fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    .then((item) => item.json())
    .then((data) => cardDisplay(data.plants));
}

document.getElementById("allButtons").addEventListener("click", () => {
  cardLoad();
});

async function cardLoad() {
  const res = await fetch("https://openapi.programming-hero.com/api/plants");
  const data = await res.json();

  console.log();
  cardDisplay(data.plants);
}
function cardDisplay(plant) {
  cardSection.innerHTML = "";
  for (let tree of plant) {
    const div = document.createElement("div");
    div.innerHTML = `
    <div class="bg-white p-5 rounded-xl space-y-2">
                <img src=${tree.image} alt="" class="w-full h-[220px] rounded-xl object-cover">
                <h2 class="text-[20px] font-bold">${tree.name}</h2>
                <p class="text-[#71717A] line-clamp-2">${tree.description}</p>
                <div class="flex justify-between">
                    <h4 class="text-[#15803D] ${tree.price > 500 ? "bg-red-400/20 text-red-600" : "bg-[#DCFCE7]"} w-fit  px-4 rounded-full">${tree.category}</h4>
                    <h5 class="font-bold">৳${tree.price}</h5>
                </div>
                <button onclick="addToCart('${tree.id}','${tree.price}', '${tree.name}')" class="bg-[#15803D] text-white px-4 py-2 rounded-full">Add to Cart</button>
            </div>
    `;
    cardSection.appendChild(div);
  }
}

function addToCart(id, price, name) {
  let finds = arr.find((tem) => tem.id == id);
  if (finds) {
    finds.quantiti += 1;
  } else {
    arr.push({
      id,
      name,
      price,
      quantiti: 1,
    });
  }

  addTocartDisplay();
}

function addTocartDisplay() {
  let count = 0;
  cartPush.innerHTML = "";
  if (arr.length === 0) {
    cartPush.innerHTML = `<h1 class="text-[14px] text-center py-4">Your cart is empty <br>

Add trees to get started</h1>`;
    return;
  }
  for (let info of arr) {
    count = count + info.price * info.quantiti;
    console.log(count);
    const div = document.createElement("div");
    div.innerHTML = `
  <div class="bg-[#F0FDF4] flex gap-4 items-center rounded-md p-4">
                    <div>
                        <h3>${info.name}</h3>
                        <p><span>৳${info.price}</span> x <span>${info.quantiti}</span></p>
                    </div>
                    <h4 onclick="deletes(${info.id})" class="cursor-pointer">X</h4>
                </div> 
  `;
    cartPush.appendChild(div);
  }
  totalCount.innerText = count;
}

function deletes(params) {
  let cartFun = arr.filter((item) => item.id != params);
  arr = cartFun;
  addTocartDisplay();
}

cardLoad();
categoryLoad();
addTocartDisplay();

// async function loadCetagory() {
//   const res = await fetch(
//     "https://openapi.programming-hero.com/api/categories",
//   );
//   const data = await res.json();
//   displayCategories(data.categories);
// }
// function displayCategories(data) {
//   buttonSection.innerHTML = "";
//   for (let text of data) {
//     const button = document.createElement("button");
//     button.className = "btn btn-outline w-full";
//     button.innerText = text.category_name;
//     button.onclick = () => buttonOnclick(text.id);
//     buttonSection.appendChild(button);
//   }
// }

// function buttonOnclick(props) {
//   fetch(`https://openapi.programming-hero.com/api/category/${props}`)
//     .then((item) => item.json())
//     .then((data) => displayCart(data.plants));
// }

// document.getElementById("allButtons").addEventListener("click", () => {
//   loadCart();
// });

// async function loadCart() {
//   const res = await fetch("https://openapi.programming-hero.com/api/plants");
//   const data = await res.json();
//   displayCart(data.plants);
// }

// function displayCart(info) {
//   cardSection.innerHTML = "";
//   for (let det of info) {
//     const div = document.createElement("div");
//     div.className = "bg-white p-6 rounded-xl h-fit space-y-2";
//     div.innerHTML = `
//         <img src=${det.image} alt="" class="h-[200px] w-full object-cover rounded-md">
//                 <h2 class="text-[20px] font-bold">${det.name}</h2>
//                 <p class="text-[#71717A] line-clamp-2">A fast-growing tropical tree that produces delicious, juicy mangoes during summer. Its dense green</p>
//                 <div class="flex justify-between">
//                     <h4 class="text-[#15803D] w-fit bg-[#DCFCE7] px-4 rounded-full">Fruit Tree</h4>
//                     <h5 class="font-bold">৳${det.price}</h5>
//                 </div>
//                 <button onclick="cartUpdate(${det.id}, '${det.name}', ${det.price})"  class="bg-[#15803D] text-white px-4 py-2 rounded-full cursor-pointer">Add to Cart</button>
//         `;
//     cardSection.appendChild(div);
//   }
// }

// function cartUpdate(id, name, price) {
//      let finds = arr.find(item=> item.id === id)
//   if (finds) {
//     finds.quentity += 1;
//   }else{
//     arr.push({
//     id,
//     name,
//     price,
//     quentity: 1
//   });

//   }

//   renderCart();
// }
// function renderCart() {
//   cartPush.innerHTML = ''
//   let count =0;
//   for (let item of arr) {

//     count += item.price * item.quentity;
//     const div = document.createElement("div");
//     div.innerHTML = `<div class="bg-[#F0FDF4] flex gap-4 items-center rounded-md p-4">
//                     <div>
//                         <h3>${item.name}</h3>
//                         <p><span>৳${item.price}</span> x <span>${item.quentity }</span></p>
//                     </div>
//                     <h4 class="cursor-pointer">X</h4>
//                 </div>
//   `;
//     cartPush.appendChild(div);
//     totalCount.innerText = count;
//   }
// }

// loadCart();
// loadCetagory();
