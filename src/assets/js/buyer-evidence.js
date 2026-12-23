"use strict";
for (const button of document.querySelectorAll(".ct-buyer [data-copy]")) {
  const citation = button.closest("details").querySelector(".citation");
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent);
      button.textContent = "Copied";
    } catch {
      window.getSelection().selectAllChildren(citation);
      button.textContent = "Selected for copying";
    }
    setTimeout(() => { button.textContent = "Copy citation"; }, 2200);
  });
}
