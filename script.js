// TOGGLE MENU BUTTON
const menuButton = document.querySelector('.menuButtonContainer');
const miniBar = document.querySelector('.miniBar');
let isActive;

menuButton.onclick = () => {
    if(!isActive) {
        miniBar.style.display = 'flex';
        isActive = true
    }else{
        miniBar.style.display = 'none'
        isActive = false
    }
}

//IMAGE CAROUSEL
const galleryWrapper = document.querySelector('.galleryWrapper');
const background = document.querySelector('.section4')

const images = [{
    image: 'assets/carousel-img/photo1.webp'
},
{
    image: 'assets/carousel-img/photo2.webp'
},
{
    image: 'assets/carousel-img/photo3.webp'
},
{
    image: 'assets/carousel-img/photo4.webp'
},
{
    image: 'assets/carousel-img/photo5.webp'
},
{
    image: 'assets/carousel-img/photo6.webp'
},
{
    image: 'assets/carousel-img/photo7.webp'
}];


let htmlStorage = '';

images.forEach((item) => {
    const generateHTML = `
                        <div class="imageContainer">
                            <img src="${item.image}" alt="">
                        </div>`;

    htmlStorage += generateHTML;  
    galleryWrapper.innerHTML = htmlStorage;
})



const imageContainer = document.querySelectorAll('.imageContainer');

imageContainer.forEach((container, index) => {

    container.addEventListener('mouseover', () => {
        background.style.backgroundImage = `url('${images[index].image}')`;
        background.style.backgroundPosition = 'center'
        background.style.backgroundSize = 'cover'
    })
})







