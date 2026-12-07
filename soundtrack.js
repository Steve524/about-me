if (location.protocol === "http:" || location.protocol === "https:") {
  const player = document.querySelector("#soundtrack-player");
  const template = document.querySelector("#soundtrack-template");
  const note = document.querySelector("#soundtrack-note");
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < 0.51) {
      return;
    }

    observer.disconnect();
    player.append(template.content.cloneNode(true));
    note.hidden = false;
  }, { threshold: 0.51 });

  player.hidden = false;
  observer.observe(player);
}
