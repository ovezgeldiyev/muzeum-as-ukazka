const dropBtn = document.querySelectorAll(".dropBtn");
const dropEvent = document.querySelectorAll(".dropEvent");
const closeBtns = document.querySelectorAll(".dropClose");
dropBtn.forEach((e) => {
  onDropClick(dropBtn, dropEvent, e);
});
function onDropClick(dropBtns, dropItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentDrop = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      if (currentDrop) {
        currentDrop.classList.remove("active");
        currentBtn.classList.remove("active");
        header.classList.remove("active");
        body.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      dropBtns.forEach(function (item) {
        item.classList.remove("active");
      });

      dropItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentDrop.classList.add("active");
      header.classList.add("active");
      body.classList.add("active");
      menu.classList.remove("active");
      menuBtn.classList.remove("active");
    }
  });
}
closeBtns.forEach((closeBtn) => {
  closeBtn.onclick = () => {
    header.classList.remove("active");
    body.classList.remove("active");
    dropBtn.forEach((e) => {
      e.classList.remove("active");
    });
    dropEvent.forEach((e) => {
      e.classList.remove("active");
    });
  };
});
