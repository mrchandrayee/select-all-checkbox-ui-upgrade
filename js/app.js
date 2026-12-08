(() => {
  const groups = document.querySelectorAll("[data-checkbox-group]");

  groups.forEach(group => {
    const master = group.querySelector(".select-all");
    const items = [...group.querySelectorAll(".options input[type='checkbox']")];
    const count = group.querySelector(".selected-count");

    function syncState() {
      const selected = items.filter(item => item.checked).length;
      const allSelected = selected === items.length;
      master.checked = allSelected;
      master.indeterminate = selected > 0 && selected < items.length;
      if (count) count.textContent = `${selected} of ${items.length} selected`;
    }

    master.addEventListener("change", () => {
      items.forEach(item => { item.checked = master.checked; });
      syncState();
    });

    items.forEach(item => item.addEventListener("change", syncState));
    syncState();
  });
})();