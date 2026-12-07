const getFormControls = (form, settings) => {
  const fields = Array.from(form.querySelectorAll(settings.inputSelector), (input) => ({
    input,
    error: input.nextElementSibling,
  }));

  return {
    fields,
    submitButton: form.querySelector(settings.submitButtonSelector),
  };
};

const showInputError = ({ input, error }, message, settings) => {
  input.classList.add(settings.inputErrorClass);
  error.textContent = message;
  error.classList.add(settings.errorClass);
};

const hideInputError = ({ input, error }, settings) => {
  input.classList.remove(settings.inputErrorClass);
  error.textContent = "";
  error.classList.remove(settings.errorClass);
};

const checkInputValidity = (field, settings) => {
  const { input } = field;

  if (input.validity.valid) {
    hideInputError(field, settings);
    return;
  }

  const message = input.validity.patternMismatch && input.dataset.errorMessage
    ? input.dataset.errorMessage
    : input.validationMessage;

  showInputError(field, message, settings);
};

const hasInvalidInput = (fields) => fields.some(({ input }) => !input.validity.valid);

const disableSubmitButton = (button, settings) => {
  button.disabled = true;
  button.classList.add(settings.inactiveButtonClass);
};

const enableSubmitButton = (button, settings) => {
  button.disabled = false;
  button.classList.remove(settings.inactiveButtonClass);
};

const toggleButtonState = (fields, button, settings) => {
  if (hasInvalidInput(fields)) {
    disableSubmitButton(button, settings);
  } else {
    enableSubmitButton(button, settings);
  }
};

const setEventListeners = (form, settings) => {
  const { fields, submitButton } = getFormControls(form, settings);

  fields.forEach((field) => {
    field.input.addEventListener("input", () => {
      checkInputValidity(field, settings);
      toggleButtonState(fields, submitButton, settings);
    });
  });
};

export const clearValidation = (form, settings) => {
  const { fields, submitButton } = getFormControls(form, settings);

  fields.forEach((field) => hideInputError(field, settings));
  disableSubmitButton(submitButton, settings);
};

export const enableValidation = (settings) => {
  document.querySelectorAll(settings.formSelector).forEach((form) => {
    setEventListeners(form, settings);
  });
};
