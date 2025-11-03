import { initCategories, initModals, initCloseModals } from './ingredientSelection.js';
import { initGenerateBtn } from './generateRecipe.js';

document.addEventListener('DOMContentLoaded', () => {
    initCategories();
    initModals();
    initCloseModals();
    initGenerateBtn();
});
