const STORAGE_KEY = 'feedback-form-state';

const form = document.querySelector('.feedback-form');
const formState = {
  email: '',
  message: '',
};

const savedState = localStorage.getItem(STORAGE_KEY);

if (savedState) {
  try {
    const parsedState = JSON.parse(savedState);

    if (parsedState && typeof parsedState === 'object') {
      formState.email =
        typeof parsedState.email === 'string' ? parsedState.email.trim() : '';
      formState.message =
        typeof parsedState.message === 'string'
          ? parsedState.message.trim()
          : '';
    }
  } catch (error) {
    console.error('Unable to read saved feedback form state.', error);
  }
}

form.elements.email.value = formState.email;
form.elements.message.value = formState.message;

form.addEventListener('input', event => {
  const field = event.target;

  if (field.name !== 'email' && field.name !== 'message') {
    return;
  }

  formState[field.name] = field.value.trim();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
});

form.addEventListener('submit', event => {
  event.preventDefault();

  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
    return;
  }

  console.log({ ...formState });

  localStorage.removeItem(STORAGE_KEY);
  formState.email = '';
  formState.message = '';
  form.reset();
});