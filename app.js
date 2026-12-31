const startDate = new Date("2026-10-01T00:00:00");
const daysEl = document.getElementById("days");
function updateDays() {
  const now = new Date();
  const days = Math.max(0, Math.floor((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - startDate) / 86400000));
  daysEl.textContent = days.toLocaleString("en-US");
}
updateDays();

const input = document.getElementById("mediaInput");
const gallery = document.getElementById("gallery");
input.addEventListener("change", () => {
  [...input.files].forEach(file => {
    const url = URL.createObjectURL(file);
    const card = document.createElement("article");
    card.className = "memory-card";
    const visual = document.createElement("div");
    visual.className = "memory-art";
    visual.style.background = "#ead9d6";
    visual.style.color = "#8c626c";
    visual.style.padding = "10px";
    let media;
    if (file.type.startsWith("video/")) {
      media = document.createElement("video");
      media.controls = true;
    } else {
      media = document.createElement("img");
    }
    media.src = url;
    media.style.width = "100%";
    media.style.height = "100%";
    media.style.objectFit = "cover";
    visual.replaceChildren(media);
    const meta = document.createElement("div");
    meta.className = "memory-meta";
    const name = document.createElement("b");
    name.textContent = file.name;
    const type = document.createElement("span");
    type.textContent = file.type.startsWith("video/") ? "VIDEO" : "PHOTO";
    meta.append(name, type);
    card.append(visual, meta);
    gallery.prepend(card);
  });
  input.value = "";
});
