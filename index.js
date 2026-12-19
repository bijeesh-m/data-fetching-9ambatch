

const dataContainer = document.getElementById("data-container")
const fetchButton = document.getElementById("fetch-btn")

console.log(dataContainer);

dataContainer.style = "display:grid; gap:20px; grid-template-columns:repeat(4, 1fr); padding:20px"


fetchButton.addEventListener("click",async()=>{
    const res = await fetch("https://dummyjson.com/products")
    const data = await res.json();
    console.log(data.products);

    data.products.map((product)=>{
        const productCard = document.createElement("div");
        productCard.style = "background-color:#F0EFE0; padding:10px; display:flex; gap:10px;flex-direction:column; align-items:center"

        const productImage = document.createElement("img");
        productImage.style = "width:200px"
        productImage.setAttribute("src",product.thumbnail)
        productImage.setAttribute("alt",product.title)


        const productTitle = document.createElement("h3");

        productTitle.textContent = product.title

        const productPrice = document.createElement("p");
        productPrice.style = "font-size:50px; font-weight:600";

        productPrice.textContent = `$ ${product.price}`


        const addtocartbtn = document.createElement("button");
        addtocartbtn.style = "width:100%; padding:10px 10px; background-color:#3E8E7E; border-style:none"
        addtocartbtn.textContent = "Add To Cart"


        productCard.append(productImage, productTitle, productPrice,addtocartbtn)
        dataContainer.append(productCard)
        
    })
    
})





// fetch("https://jsonplaceholder.typicode.com/users")
//     .then((res) => {
//         return res.json()
//     }).then((data) => {
//         console.log(data);
        
//         data.map((user) => {

//             const userCard = document.createElement("div");
//             userCard.style = "background-color:yellow;  margin:5px; padding:10px"

//             const name = document.createElement("h1");
//             name.textContent = user.name
//             const email = document.createElement("p");
//             email.textContent = user.email

//             const city = document.createElement("p");
//             city.textContent = user.address.city

//             userCard.append(name, email, city)
//             dataContainer.append(userCard)

//         })
//     })




// const students = [{
//     name:"Nami",
//     age:24
// }]


// const jsonStudent = JSON.stringify(students)

// console.log(jsonStudent);


// console.log(JSON.parse(jsonStudent));


