const filters = document.querySelector(".site-filter");
const search = document.querySelector("#archive-search");
const status = document.querySelector("#archive-status");
const monthGroups = [...document.querySelectorAll(".site-month")].map((group) => ({
  group,
  entries: [...group.querySelectorAll("[data-issue]")],
}));

function searchable(text) {
  return text.normalize("NFKC").toLowerCase().replace(/[\s.\-/年月日]+/g, "");
}

if (monthGroups.length > 0) {
  const matches = new Map(monthGroups.flatMap(({ entries }) =>
    entries.map((entry) => [entry, searchable(entry.dataset.issue)])
  ));
  filters.hidden = false;
  search.addEventListener("input", () => {
    const query = searchable(search.value);
    let visible = 0;
    for (const { group, entries } of monthGroups) {
      let groupCount = 0;
      for (const entry of entries) {
        entry.hidden = !matches.get(entry).includes(query);
        if (!entry.hidden) groupCount += 1;
      }
      group.hidden = groupCount === 0;
      visible += groupCount;
    }
    status.textContent = visible > 0 ? `共 ${visible} 期` : "没有找到符合条件的日报。";
  });
}
