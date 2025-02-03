import nonogramTemplates from "./nonogramTemplates.js";

function addHints(templateName) {
  const currentTemplate = nonogramTemplates.find((template) => template.name.toLowerCase() === templateName.toLowerCase());
  const hintsToRow = currentTemplate.hintsRow;
  const hintsToColumn = currentTemplate.hintsColumn;

  const allRowHints = document.querySelectorAll('.row-cell-hint');
  allRowHints.forEach((hintElem, index) => {
    if (hintsToRow[index]) {
      hintElem.textContent = hintsToRow[index].join(' ');
    } else {
      hintElem.textContent = '';
    };
  });

  const allColumnHints = document.querySelectorAll('.col-cell-hint');
  allColumnHints.forEach((hintElem, index) => {
    if(hintsToColumn[index]) {
      hintElem.innerHTML = hintsToColumn[index].map(hint => hint).join('<br>');
    } else {
      hintElem.textContent = '';
    };
  });
};

export {addHints};