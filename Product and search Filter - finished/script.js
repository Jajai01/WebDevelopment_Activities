let products = {
    data: [
        { 
            productName:"Simple Blue T-shirt",
            category: "Topwear",
            price: "30",
            picture: "topwear1.jpg"
        },
        { 
            productName:"Beige Polo",
            category: "Topwear",
            price: "50",
            picture: "topwear2.jpg"
        },
        { 
            productName:"Green Jumper",
            category: "Bottomwear",
            price: "70",
            picture: "bottomwear.jpg"
        },
        { 
            productName:"Blue Jumper",
            category: "Bottomwear",
            price: "60",
            picture: "Bottomwear.jpg"
        },
        { 
            productName:"Leather Jacket",
            category: "Jacket",
            price: "150",
            picture: "jacket1.jpg"
        },
        { 
            productName:"Blue Leather",
            category: "Jacket",
            price: "140",
            picture: "jacket2.jpg"
        },
        { 
            productName:"Casio Water Resistant Watch",
            category: "Watch",
            price: "200",
            picture: "watch1.jpg"
        },
        { 
            productName:"Lavaredo limited edition",
            category: "Watch",
            price: "300",
            picture: "watch2.jpg"
        },
    ],
};

let productSection = document.getElementById("product_section");
let searchButton = document.getElementById("searchBtn");
let searchInput = document.getElementById("searchInput");


for(let i of products.data){

    let card = document.createElement("div");
    card.classList.add("card",i.category,"hide");

    let imageContainer = document.createElement("div");
    imageContainer.classList.add("image-container");

    let image = document.createElement("img");
    image.setAttribute("src", i.picture);
    imageContainer.appendChild(image);

    card.appendChild(imageContainer);
    productSection.appendChild(card);

    let container = document.createElement("div");
    container.classList.add("container");
   
    let name =  document.createElement("h5");
    name.classList.add("product_name");
    name.innerText = i.productName.toUpperCase();

    container.appendChild(name);
    card.appendChild(container);

    let price = document.createElement("h6");
    price.innerText = "$" + i.price;
    container.appendChild(price);
}

function filterProduct(value){
    let buttons = document.querySelectorAll(".search-buttons");
    buttons.forEach((button) => {
        if(value.toUpperCase() == button.innerText.toUpperCase()){
            button.classList.add("active");
        }else{
            button.classList.remove("active");
        }
    });

 let elements = document.querySelectorAll(".card");
    elements.forEach((element) => {
        if(value == "All"){
            element.classList.remove("hide");
        }else{
            if(element.classList.contains(value)){
                element.classList.remove("hide");
            }else{
                element.classList.add("hide");
            }
        }
    });
}
window.onload = () =>{
    filterProduct('All');
};

        function searchProduct() {
            // Get the search query and normalize it to lowercase
            let search = searchInput.value.toLowerCase();
            
            // Remove 'active' class from all filter buttons when searching
            let buttons = document.querySelectorAll(".search-buttons");
            buttons.forEach(button => {
                button.classList.remove("active");
            });

            // Loop through all product cards and check for a match
            let elements = document.querySelectorAll(".card");
            elements.forEach(element => {
                let productName = element.querySelector(".product_name").innerText.toLowerCase();
                
                // If the product name contains the search query, show the card
                if (productName.includes(search)) {
                    element.classList.remove("hide");
                    element.classList.add("show");
                } else {
                    // Otherwise, hide the card
                    element.classList.add("hide");
                    element.classList.remove("show");
                }
            });
        }

           searchButton.addEventListener("click", searchProduct);
           searchInput.addEventListener("keyup", (event) => {
            // Check if the user pressed the "Enter" key
            if (event.key === "Enter") {
                searchProduct();
            }
        });