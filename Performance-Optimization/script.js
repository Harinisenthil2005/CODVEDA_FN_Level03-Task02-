// Dark Mode

const btn = document.getElementById("themeBtn");

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        btn.textContent = "☀️ Light Mode";
    }else{
        btn.textContent = "🌙 Dark Mode";
    }
});

// Dark Theme Style

document.body.insertAdjacentHTML(
'beforeend',
`<style>
.dark{
background:#121212;
color:white;
}
</style>`
);

// Scroll Progress Bar

window.addEventListener("scroll", () => {

let scrollTop = document.documentElement.scrollTop;

let height =
document.documentElement.scrollHeight -
document.documentElement.clientHeight;

let progress = (scrollTop / height) * 100;

document.getElementById("progress-bar").style.width =
progress + "%";
});

// Back To Top

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

if(window.scrollY > 300){
    topBtn.style.display = "block";
}else{
    topBtn.style.display = "none";
}

});

topBtn.addEventListener("click", () => {
window.scrollTo({
top:0,
behavior:"smooth"
});
});

// Animated Counter

let count = 0;

let counter = setInterval(() => {

count++;

document.getElementById("score").innerText = count;

if(count >= 98){
clearInterval(counter);
}

},20);