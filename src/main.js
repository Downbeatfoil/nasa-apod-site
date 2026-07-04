import './style.css';

const API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY';
const content = document.querySelector('#content');
const dateForm = document.querySelector('#date-form');
const datePicker = document.querySelector('#datepicker');

function render(data) {
  let media;

  if (data.media_type === 'image') {
    media = `<img class="media" src="${data.hdurl || data.url}" alt="${data.title}" />`;
  } else if (data.url.includes('youtube') || data.url.includes('vimeo')) {
    media = `<iframe class="media" src="${data.url}" frameborder="0" allowfullscreen></iframe>`;
  } else {
    media = `<video class="media" src="${data.url}" controls></video>`;
  }

  content.innerHTML = `
    <h2 class="title">${data.title}</h2>
    <p class="date">${data.date}</p>
    ${media}
    <p class="explanation">${data.explanation}</p>
  `;
}

function loadApod(date) {
  content.innerHTML = '<p class="status">loading...</p>';

  const url = date
    ? `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${date}`
    : `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`;

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      if (data.error) throw new Error(data.error.message);
      render(data);
    })
    .catch((err) => {
      content.innerHTML = `<p class="status error">Error: ${err.message}</p>`;
    });
}

dateForm.addEventListener('submit', (e) => {
  e.preventDefault();
  loadApod(datePicker.value);
});

loadApod();
