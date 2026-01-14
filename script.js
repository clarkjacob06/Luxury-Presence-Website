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