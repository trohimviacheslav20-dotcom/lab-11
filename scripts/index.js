const config = {
    formSelector: '.popup__form',
    inputSelector: '.popup__input',
    submitButtonSelector: '.popup__save-button',
    inactiveButtonClass: 'popup__save-button_disabled',
    inputErrorClass: 'popup__input_type_error',
    errorClass: 'popup__error_visible'
};

// Массив с карточками мест
const initialCards = [
    {
        name: 'Карачаевск',
        link: 'images/karachaevsk.jpg'
    },
    {
        name: 'Гора Эльбрус',
        link: 'images/elbrus.jpg'
    },
    {
        name: 'Домбай',
        link: 'images/dombai.jpg'
    },
    {
        name: 'Гора Эльбрус',
        link: 'images/elbrus.jpg'
    },
    {
        name: 'Домбай',
        link: 'images/dombai.jpg'
    },
    {
        name: 'Карачаево-Черкессия',
        link: 'images/karachaevsk.jpg'
    }
];

// Элементы DOM
const profileEditButton = document.querySelector('.profile__edit-button');
const editProfilePopup = document.querySelector('.popup_type_edit-profile');
const editProfileForm = editProfilePopup.querySelector('.popup__form');
const profileName = document.querySelector('.profile__name');
const profileOccupation = document.querySelector('.profile__occupation');
const nameInput = editProfileForm.querySelector('.popup__input_type_name');
const occupationInput = editProfileForm.querySelector('.popup__input_type_occupation');
const closeButtons = document.querySelectorAll('.popup__close-button');
const placesList = document.querySelector('.places__list');

// Функции для работы с попапами
function openPopup(popup) {
    popup.classList.add('popup_opened');
    document.addEventListener('keydown', handleEscClose);
    popup.addEventListener('click', handleOverlayClick);
}

function closePopup(popup) {
    popup.classList.remove('popup_opened');
    document.removeEventListener('keydown', handleEscClose);
    popup.removeEventListener('click', handleOverlayClick);
}

function handleEscClose(evt) {
    if (evt.key === 'Escape') {
        const openedPopup = document.querySelector('.popup_opened');
        if (openedPopup) {
            closePopup(openedPopup);
        }
    }
}

function handleOverlayClick(evt) {
    if (evt.target.classList.contains('popup_opened')) {
        closePopup(evt.target);
    }
}

function showInputError(formElement, inputElement, errorMessage, config) {
    const errorElement = formElement.querySelector(`#${inputElement.id}-error`);
    inputElement.classList.add(config.inputErrorClass);
    errorElement.textContent = errorMessage;
    errorElement.classList.add(config.errorClass);
}

function hideInputError(formElement, inputElement, config) {
    const errorElement = formElement.querySelector(`#${inputElement.id}-error`);
    inputElement.classList.remove(config.inputErrorClass);
    errorElement.textContent = '';
    errorElement.classList.remove(config.errorClass);
}

function checkInputValidity(formElement, inputElement, config) {
    if (!inputElement.validity.valid) {
        showInputError(formElement, inputElement, inputElement.validationMessage, config);
    } else {
        hideInputError(formElement, inputElement, config);
    }
}

function hasInvalidInput(inputList) {
    return inputList.some((inputElement) => {
        return !inputElement.validity.valid;
    });
}

function toggleButtonState(inputList, buttonElement, config) {
    if (hasInvalidInput(inputList)) {
        buttonElement.classList.add(config.inactiveButtonClass);
        buttonElement.disabled = true;
    } else {
        buttonElement.classList.remove(config.inactiveButtonClass);
        buttonElement.disabled = false;
    }
}

function setEventListeners(formElement, config) {
    const inputList = Array.from(formElement.querySelectorAll(config.inputSelector));
    const buttonElement = formElement.querySelector(config.submitButtonSelector);
    
    toggleButtonState(inputList, buttonElement, config);
    
    inputList.forEach((inputElement) => {
        inputElement.addEventListener('input', function () {
            checkInputValidity(formElement, inputElement, config);
            toggleButtonState(inputList, buttonElement, config);
        });
    });
}

function enableValidation(config) {
    const formList = Array.from(document.querySelectorAll(config.formSelector));
    formList.forEach((formElement) => {
        formElement.addEventListener('submit', function (evt) {
            evt.preventDefault();
        });
        setEventListeners(formElement, config);
    });
}

function createCard(cardData) {
    const cardTemplate = document.querySelector('#place-card-template').content;
    const cardElement = cardTemplate.querySelector('.place-card').cloneNode(true);
    const cardImage = cardElement.querySelector('.place-card__image');
    const cardTitle = cardElement.querySelector('.place-card__title');
    
    cardImage.src = cardData.link;
    cardImage.alt = cardData.name;
    cardTitle.textContent = cardData.name;
    
    const likeButton = cardElement.querySelector('.place-card__like-button');
    likeButton.addEventListener('click', function () {
        likeButton.classList.toggle('place-card__like-button_active');
    });
    
    return cardElement;
}

function renderInitialCards() {
    initialCards.forEach((cardData) => {
        const cardElement = createCard(cardData);
        placesList.appendChild(cardElement);
    });
}

function handleProfileFormSubmit(evt) {
    evt.preventDefault();
    profileName.textContent = nameInput.value;
    profileOccupation.textContent = occupationInput.value;
    closePopup(editProfilePopup);
}

document.addEventListener('DOMContentLoaded', () => {
    const templateScript = `
        <template id="place-card-template">
            <li class="place-card">
                <img class="place-card__image" src="" alt="">
                <div class="place-card__info">
                    <h2 class="place-card__title"></h2>
                    <button class="place-card__like-button" type="button" aria-label="Лайкнуть"></button>
                </div>
            </li>
        </template>
    `;
    
    document.body.insertAdjacentHTML('beforeend', templateScript);
    
    nameInput.value = profileName.textContent;
    occupationInput.value = profileOccupation.textContent;
    
    profileEditButton.addEventListener('click', () => {
        nameInput.value = profileName.textContent;
        occupationInput.value = profileOccupation.textContent;
        openPopup(editProfilePopup);
    });
    
    closeButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const popup = button.closest('.popup');
            closePopup(popup);
        });
    });
    
    editProfileForm.addEventListener('submit', handleProfileFormSubmit);
    
    enableValidation(config);
    
    renderInitialCards();
});