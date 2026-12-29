let matn = prompt("Biror matn kiriting:");

document.body.style.backgroundColor = "blue";
document.body.style.color = "yellow";
document.body.style.margin = "0";
document.body.style.height = "100vh";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.textAlign = "center";

if (matn !== null && matn.trim() !== "") {
    document.write(`<h1>${matn}</h1>`);
} else {
    document.write("<h1>Hech narsa kiritilmadi!</h1>");
}