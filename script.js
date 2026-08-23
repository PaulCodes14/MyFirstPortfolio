const profilePic = document.getElementById("profilePic");
const imageViewer = document.getElementById("imageViewer");

profilePic.addEventListener("click", () => {
    imageViewer.classList.add("active");
});

imageViewer.addEventListener("click", () => {
    imageViewer.classList.remove("active");
});