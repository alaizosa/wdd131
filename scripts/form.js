// Get the current year and last modified date
document.querySelector("#currentYear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = document.lastModified;

// Product array of objects
const products = [
    {
        id: "fc-1888",
        name: "flux capacitor",
        averagerating: 4.5
    },
    {
        id: "fc-2050",
        name: "power laces",
        averagerating: 4.7
    },
    {
        id: "fs-1987",
        name: "time circuits",
        averagerating: 3.5
    },
    {
        id: "ac-2000",
        name: "low voltage reactor",
        averagerating: 3.9
    },
    {
        id: "jj-1969",
        name: "warp equalizer",
        averagerating: 5.0
    }
];

// Append the product names into HTML dropdown select box only while the form page is active
const selectProduct = document.querySelector("#productName")

if (selectProduct) {
    products.forEach(product => {
        const option = document.createElement("option");
        option.value = product.id
        option.textContent = product.name
        selectProduct.appendChild(option)
    });
}

// Count and display the number of reviews posted only while the submission confirmation page is active
const reviewDisplay = document.querySelector("#reviewCount");

if (reviewDisplay) {
    let numReviews = Number(window.localStorage.getItem("numOfReviews")) || 0;
    numReviews++;
    reviewDisplay.textContent = numReviews;
    localStorage.setItem("numOfReviews", numReviews);
}

