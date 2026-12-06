const filters = document.querySelector('.filters');
const buttons = filters.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('.project');
const status = document.querySelector('#project-status');

for (const button of buttons) {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;

    for (const item of buttons) {
      item.setAttribute('aria-pressed', String(item === button));
    }

    let visibleCount = 0;
    for (const project of projects) {
      project.hidden = category !== 'all' && project.dataset.category !== category;
      visibleCount += Number(!project.hidden);
    }

    status.textContent = `${button.textContent}の作品を${visibleCount}件表示しています。`;
  });
}

filters.hidden = false;
