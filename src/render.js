import { formatItem } from './format.js';

export function renderItems(list, items) {
  list.replaceChildren();
  for (const rawItem of items) {
    if (!rawItem || typeof rawItem !== 'object') continue;
    const item = formatItem(rawItem);
    const li = document.createElement('li');
    const heading = document.createElement('h3');
    const description = document.createElement('p');
    const allergens = document.createElement('p');
    heading.textContent = item.name;
    description.textContent = item.description;
    allergens.textContent = item.allergens
      ? `Allergeenit: ${item.allergens}`
      : 'Allergeenitietoa ei saatavilla.';
    li.append(heading, description, allergens);

    if (item.dietMarks.length) {
      const marks = document.createElement('p');
      marks.className = 'dietary-marks';
      const label = document.createElement('strong');
      label.textContent = 'Ruokavaliomerkinnät: ';
      marks.append(label, document.createTextNode(item.dietMarks.join(', ')));
      li.append(marks);
    }

    list.append(li);
  }
  return list.children.length;
}
