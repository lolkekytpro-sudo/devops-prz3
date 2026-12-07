async function loadItems() {
  const list = document.getElementById("items");
  const status = document.getElementById("status");
  try {
    const res = await fetch("/api/items");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const items = await res.json();
    list.innerHTML = "";
    for (const it of items) {
      const li = document.createElement("li");
      li.textContent = it.id + ". " + it.name;
      list.appendChild(li);
    }
    status.textContent = "Всего записей: " + items.length;
  } catch (e) {
    status.textContent = "Ошибка загрузки: " + e.message;
  }
}

loadItems();
