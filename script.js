const { bannerHeight } = require("./bannerHeight");



const btn = document.getElementById("darkModeBtn");

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        btn.textContent = "☀️ Modo Claro";
    } else {
        btn.textContent = "🌙 Modo Escuro";
    }
});

const leavesContainer = document.getElementById('leaves-container');
export const banner = document.querySelector('.banner');
const bannerWidth = banner.offsetWidth;

const leafImages = [
    'criativo-663402e760a4dimg-2024-05-02663402e760a53-removebg-preview.png',
    'criativo-663402e760a4dimg-2024-05-02663402e760a53-removebg-preview.png',
    'criativo-663402e760a4dimg-2024-05-02663402e760a53-removebg-preview.png'
];

function createLeaf() {
    const leaf = document.createElement("div");

    leaf.classList.add('leaf');

    const img = document.createElement('img');
    img.src = leafImages[Math.floor(Math.random() * leafImages.length)];
    img.style.width = '200%';
    img.style.height = '200%';
    img.style.objectFit = 'contain';
    leaf.appendChild(img);

    const size = Math.random() * 50 + 50;
    leaf.style.width = `${size}px`;
    leaf.style.height = `${size}px`;

    leaf.style.position = 'absolute';
    leaf.style.left = `${bannerWidth + 50}px`;
    leaf.style.top = `${Math.random() * (bannerHeight / 2)}px`;
    leaf.style.zIndex = 4;

    leavesContainer.appendChild(leaf);

    const fallDuration = Math.random() * 2 + 2;
    leaf.style.transition = `transform ${fallDuration}s linear`;

    setTimeout(() => {
        const rotate = Math.random() * 720 - 360;
        const xShift = -(bannerWidth + 100);
        const yShift = Math.random() * 100 + 50;
        leaf.style.transform = `translate(${xShift}px, ${yShift}px) rotate(${rotate}deg)`;
    }, 100);

    setTimeout(() => {
        leaf.remove();
    }, fallDuration * 1000);
}

setInterval(createLeaf, 300);
