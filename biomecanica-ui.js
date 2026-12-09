'use strict';

const programTabs = Array.from(document.querySelectorAll('.tabs [role="tab"]'));
const tabNavigation = { ArrowLeft: -1, ArrowRight: 1 };

for (const tab of programTabs) {
  tab.addEventListener('click', () => {
    for (const candidate of programTabs) {
      candidate.tabIndex = candidate === tab ? 0 : -1;
    }
  });

  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = programTabs.length - 1;
    else if (Object.hasOwn(tabNavigation, event.key)) {
      next = (programTabs.indexOf(tab) + tabNavigation[event.key] + programTabs.length) % programTabs.length;
    } else return;

    event.preventDefault();
    programTabs[next].click();
    programTabs[next].focus();
  });
}
