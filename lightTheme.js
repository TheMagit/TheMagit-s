let lightTheme = localStorage.getItem("lightTheme");
const themeSwitch = document.getElementById("theme-switch");

const enableLightTheme = () => {
    document.body.classList.add("lightTheme");
    localStorage.setItem("lightTheme", "active");
}

const disableLightTheme = () => {
    document.body.classList.remove("lightTheme");
    localStorage.removeItem("lightTheme");
}

 if(lightTheme === "active") enableLightTheme 
themeSwitch.addEventListener("click", () => {
    lightTheme = localStorage.getItem("lightTheme");
    lightTheme === "active" ? disableLightTheme() : enableLightTheme();
})