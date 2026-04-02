function resizeGridItems() {
    const grid = document.querySelector(".gallery-grid");
    const rowHeight = parseInt(window.getComputedStyle(grid).getPropertyValue('grid-auto-rows'));
    const rowGap = parseInt(window.getComputedStyle(grid).getPropertyValue('gap'));

    grid.querySelectorAll(".gallery-item").forEach(item => {
        const img = item.querySelector("img");
        const height = img.getBoundingClientRect().height;
        const rowSpan = Math.ceil((height + rowGap) / (rowHeight + rowGap));
        item.style.gridRowEnd = "span " + rowSpan;
    });
}

window.addEventListener("load", resizeGridItems);
window.addEventListener("resize", resizeGridItems);