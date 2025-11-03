import { selectedIngredients } from './ingredientSelection.js';
import { renderRecipe } from "./recipeRender.js";

export function initGenerateBtn() {
    const generateBtn = document.getElementById('generateBtn');
    const loader = document.getElementById('loader');
    if (!generateBtn) return;

    generateBtn.addEventListener('click', () => {
        const inputVal = document.getElementById('ingredients').value.trim();
        const selectedFromFilters = Object.values(selectedIngredients).flat();

        let allIngredients = [];
        if (inputVal) {
            allIngredients = inputVal.split(',').map(i => i.trim()).filter(i => i);
        }
        allIngredients = [...allIngredients, ...selectedFromFilters];

        const ingredientsStr = allIngredients.join(', ');
        console.log("Отправляем на сервер:", ingredientsStr);

        // Показываем анимацию
        loader.style.display = 'flex';

        fetch('/generate-recipe/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCookie('csrftoken')
            },
            body: JSON.stringify({ ingredients: ingredientsStr })
        })
        .then(res => res.json())
        .then(data => {
            // Скрываем анимацию
            loader.style.display = 'none';

            // Отображаем рецепт
            renderRecipe(data);
        })
        .catch(err => {
            console.error(err);
            loader.style.display = 'none'; // скрыть анимацию даже при ошибке
        });
    });

    function getCookie(name) {
        let cookieValue = null;
        if (document.cookie && document.cookie !== '') {
            const cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }
        return cookieValue;
    }
}
