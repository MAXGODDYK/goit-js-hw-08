const images = [
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/14/16/43/rchids-4202820__480.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/14/16/43/rchids-4202820_1280.jpg',
    description: 'Hokkaido Flower',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677_1280.jpg',
    description: 'Container Haulage Freight',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785_1280.jpg',
    description: 'Aerial Beach View',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619_1280.jpg',
    description: 'Flower Blooms',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334_1280.jpg',
    description: 'Alpine Mountains',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571_1280.jpg',
    description: 'Mountain Lake Sailing',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg',
    description: 'Alpine Spring Meadows',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg',
    description: 'Nature Landscape',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg',
    description: 'Lighthouse Coast Sea',
  },
];

const gallery = document.querySelector('.gallery');
const items = images
  .map(
    ({ preview, original, description }) => `
    <li class="gallery-item">
      <a class="gallery-link" href="${original}">
        <img
          class="gallery-image"
          src="${preview}"
          data-source="${original}"
          alt="${description}"
        />
      </a>
    </li>`
  )
  .join('');

gallery.insertAdjacentHTML('beforeend', items);
gallery.addEventListener('click', openImage);

function openImage(event) {
  const link = event.target.closest('.gallery-link');

  if (!link) {
    return;
  }

  event.preventDefault();

  // Keyboard activation targets the link, while pointer clicks target the image.
  const preview = event.target.matches('.gallery-image')
    ? event.target
    : event.detail === 0
      ? link.querySelector('.gallery-image')
      : null;

  if (!preview) {
    return;
  }

  const modal = basicLightbox.create(
    `<figure class="lightbox-content" tabindex="-1">
      <img class="lightbox-image" />
      <figcaption class="lightbox-caption"></figcaption>
    </figure>`,
    {
      className: 'gallery-lightbox',
      onClose: () => {
        document.removeEventListener('keydown', closeWithEscape);
        link.focus();
      },
    }
  );

  const dialog = modal.element().querySelector('.basicLightbox__placeholder');
  const content = dialog.querySelector('.lightbox-content');
  const image = content.querySelector('.lightbox-image');
  const caption = content.querySelector('.lightbox-caption');

  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-label', preview.alt);
  image.src = preview.dataset.source;
  image.alt = preview.alt;
  caption.textContent = preview.alt;

  function closeWithEscape(keyEvent) {
    if (keyEvent.key === 'Escape') {
      modal.close();
    }
  }

  document.addEventListener('keydown', closeWithEscape);
  modal.show(() => content.focus());
}
