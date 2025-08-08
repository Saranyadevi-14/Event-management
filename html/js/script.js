 function handleDropdown(select) {
    const output = document.getElementById('dropdownText');
    if (select.value === "100 - 500") {
      output.textContent = "You selected: 100 - 500";
    } else {
      output.textContent = "";
    }
  }


function toggleCateringOverlay() {
  const overlay = document.getElementById('catering-overlay');
  const dim = document.getElementById('catering-dim');
  const isVisible = overlay.style.display === 'block';

  overlay.style.display = isVisible ? 'none' : 'block';
  dim.style.display = isVisible ? 'none' : 'block';
}

