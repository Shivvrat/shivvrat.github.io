// Enlarges a publication preview thumbnail (button.pub-thumb from _layouts/bibtemplate.html) in a native <dialog>.
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var thumbs = document.querySelectorAll("button.pub-thumb[data-preview-src]");
    if (!thumbs.length || typeof HTMLDialogElement === "undefined") return;

    var dialog = document.createElement("dialog");
    dialog.className = "pub-preview-dialog";
    dialog.setAttribute("aria-label", "Publication figure");

    var close = document.createElement("button");
    close.type = "button";
    close.className = "pub-preview-close";
    close.setAttribute("aria-label", "Close figure");
    close.textContent = "×";

    var figure = document.createElement("figure");
    figure.className = "pub-preview-figure";
    var img = document.createElement("img");
    img.alt = "";
    var caption = document.createElement("figcaption");
    figure.appendChild(img);
    figure.appendChild(caption);

    dialog.appendChild(close);
    dialog.appendChild(figure);
    document.body.appendChild(dialog);

    var opener = null;

    close.addEventListener("click", function () {
      dialog.close();
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () {
      img.removeAttribute("src");
      if (opener) opener.focus();
    });

    thumbs.forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        var title = thumb.getAttribute("data-preview-caption") || "";
        img.src = thumb.getAttribute("data-preview-src");
        img.alt = "Figure from " + title;
        caption.textContent = title;
        opener = thumb;
        dialog.showModal();
        close.focus();
      });
    });
  });
})();
