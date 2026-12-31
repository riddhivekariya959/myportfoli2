let slides = [
    {
        image: "https://picsum.photos/id/10/800/400",

    },

    {
        image: "./istockphoto-1066331604-612x612.jpg",

    },

    {
        image: "./istockphoto-1322372796-612x612.jpg",

    },


    {
        image: "./istockphoto-2147497907-612x612.jpg",

    },


    {
        image: "./i1.jpg",

    },
];


let currentIndex = 0;

function showSlide() {
    document.getElementById("image1").src = slides[currentIndex].image;
}


function previousSlide() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = slides.length - 1;
    }
    showSlide();
}


function nextSlide() {
    currentIndex++;
    if (currentIndex > slides.length) {
        currentIndex = 0;
    }
    showSlide();
}

