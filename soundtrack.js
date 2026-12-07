if (location.protocol === "http:" || location.protocol === "https:") {
  const link = document.querySelector("#soundtrack-link");
  const template = document.querySelector("#soundtrack-template");

  function playSoundtrack(event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }

    event.preventDefault();
    const player = template.content.firstElementChild.cloneNode(true);
    template.after(player);
    player.scrollIntoView({ block: "center" });
    player.focus({ preventScroll: true });
    link.textContent = "Open on YouTube";
    link.removeEventListener("click", playSoundtrack);
  }

  link.addEventListener("click", playSoundtrack);
}
