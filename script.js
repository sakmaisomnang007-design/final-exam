//slider 
alert("Hello welcome to my CV portfolio");
let images = [
    "https://qatestlab.com/assets/Pages/Solutions/Web-Application/banner.png",
    "https://developer.adobe.com/cpp-docs/media_1a8afa5520ae8489125aa0157b3c3404938522703.jpeg?width=1200&format=pjpg&optimize=medium",
    "https://plus.unsplash.com/premium_vector-1682310595106-ecf4ee316a54?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0",
    "https://testers-hub.com/wp-content/uploads/2025/03/CRM-software-testing-services-scaled.webp",
];
let currentIndex =0;
let sliderImage = document.getElementById("sliderImage");

function changeSlide(){
    sliderImage.classList.add("fadde");

    setTimeout(function (){
        currentIndex++;

        if (currentIndex >= images.length){
            currentIndex =0;
        }
        sliderImage.src = images[currentIndex];
        sliderImage.classList.remove("fade");

    },400);
}
setInterval(changeSlide, 3000);
const text =" Hello! I'm S.Somnang";
let i=0;

function typing(){
    if (i < text.length){
        document.querySelector(".typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing,100);
    }
}
typing();