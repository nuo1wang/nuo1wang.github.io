document.addEventListener('DOMContentLoaded', () => {
  const tabs = Array.from(document.querySelectorAll('[data-publication-filter]'));
  const publications = Array.from(document.querySelectorAll('[data-publication-categories]'));
  const publicationList = document.querySelector('#publication-list');

  if (!tabs.length || !publications.length || !publicationList) return;

  const selectTab = (selectedTab) => {
    const selectedCategory = selectedTab.dataset.publicationFilter;

    tabs.forEach((tab) => {
      const isSelected = tab === selectedTab;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
    });

    publications.forEach((publication) => {
      const categories = publication.dataset.publicationCategories.split(/\s+/);
      publication.hidden = !categories.includes(selectedCategory);
    });

    if (selectedCategory === 'recent') {
      publications
        .filter((publication) => publication.dataset.publicationCategories.split(/\s+/).includes(selectedCategory))
        .sort((a, b) => b.dataset.publicationDate.localeCompare(a.dataset.publicationDate))
        .forEach((publication) => publicationList.append(publication));
    } else if (selectedCategory === 'digital-avatar') {
      publications
        .filter((publication) => publication.dataset.publicationCategories.split(/\s+/).includes(selectedCategory))
        .sort((a, b) => Number(a.dataset.publicationOrderDigitalAvatar) - Number(b.dataset.publicationOrderDigitalAvatar))
        .forEach((publication) => publicationList.append(publication));
    }

    publicationList.setAttribute('aria-labelledby', selectedTab.id);
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (event) => {
      let nextIndex;

      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex === undefined) return;

      event.preventDefault();
      tabs[nextIndex].focus();
      selectTab(tabs[nextIndex]);
    });
  });

  selectTab(tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0]);
});
