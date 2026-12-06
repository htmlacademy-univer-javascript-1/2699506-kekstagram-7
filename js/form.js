const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const MAX_HASHTAGS_COUNT = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]{1,19}$/i;
const pristine = new window.Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'text__error',
});

const getHashtags = () => hashtagsInput.value.trim().split(/\s+/).filter(Boolean);

const areHashtagsValid = () => getHashtags().every((hashtag) => (
  hashtag.length <= MAX_HASHTAG_LENGTH && HASHTAG_PATTERN.test(hashtag)
));

const hasAllowedHashtagsCount = () => getHashtags().length <= MAX_HASHTAGS_COUNT;

const hasUniqueHashtags = () => {
  const hashtags = getHashtags().map((hashtag) => hashtag.toLowerCase());
  return new Set(hashtags).size === hashtags.length;
};

pristine.addValidator(
  hashtagsInput,
  areHashtagsValid,
  'Хэштег должен начинаться с #, содержать буквы или цифры и быть длиной не более 20 символов.',
  3,
  true
);
pristine.addValidator(
  hashtagsInput,
  hasAllowedHashtagsCount,
  'Нельзя указать больше пяти хэштегов.',
  2,
  true
);
pristine.addValidator(
  hashtagsInput,
  hasUniqueHashtags,
  'Хэштеги не должны повторяться.',
  1,
  true
);
pristine.addValidator(
  descriptionInput,
  (description) => description.length <= MAX_COMMENT_LENGTH,
  'Комментарий не должен быть длиннее 140 символов.'
);

const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  uploadForm.reset();
  uploadInput.value = '';
  pristine.reset();
};

function onDocumentKeydown(evt) {
  if (
    evt.key === 'Escape' &&
    !document.activeElement.matches('.text__hashtags, .text__description')
  ) {
    closeUploadForm();
  }
}

const openUploadForm = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  document.addEventListener('keydown', onDocumentKeydown);
};

uploadInput.addEventListener('change', openUploadForm);
cancelButton.addEventListener('click', closeUploadForm);
uploadForm.addEventListener('submit', (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
});
