// Select items
const modal = document.getElementById("modal");
const openBtn = document.getElementById("open-modal");
const closeBtn = document.querySelector(".close");

// Open modal
openBtn.addEventListener("click", () => {
  modal.showModal();
});

// Close modal with close button
closeBtn.addEventListener("click", () => {
  modal.close();
});

// Close modal when clicking outside it
modal.addEventListener("click", (event) => {
  const dialogBounds = modal.getBoundingClientRect();

  // If click is outside modal content
  if (
    event.clientX < dialogBounds.left ||
    event.clientX > dialogBounds.right ||
    event.clientY < dialogBounds.top ||
    event.clientY > dialogBounds.bottom
  ) {
    modal.close();
  }
});