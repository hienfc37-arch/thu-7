
const button = document.querySelector(".btn");

button.addEventListener("click", function() {
    console.log("Chào mừng bạn đến với Portfolio!");
});

const footer = document.querySelector("footer");

footer.innerHTML = `
    <p>© ${new Date().getFullYear()}
    Nguyễn Tất Hiền - My Portfolio</p>
`;
