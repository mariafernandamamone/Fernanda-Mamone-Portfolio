import { wpDemos } from '../data/wpDemos.js';

export function initDemoModal() {
  const triggers = document.querySelectorAll('[data-open-demo]');
  if (!triggers.length) return;

  const baseUrl = import.meta.env.BASE_URL;
  const modal = document.createElement('dialog');
  modal.className = 'modal demo-modal';
  modal.setAttribute('aria-labelledby', 'demo-modal-title');

  modal.innerHTML = `
    <div class="modal__content">
      <header class="modal__header">
        <h2 class="modal__title" id="demo-modal-title"></h2>
        <button type="button" class="modal__close" aria-label="Close demo modal">&times;</button>
      </header>
      <p class="demo-modal__description"></p>
      <div class="demo-modal__media">
        <div class="demo-modal__video-box">
          <h3 class="demo-modal__subtitle">Desktop Walkthrough</h3>
          <video class="demo-modal__video" controls muted playsinline preload="metadata"></video>
        </div>
        <div class="demo-modal__mobile-box">
          <h3 class="demo-modal__subtitle">Mobile Full-Page View</h3>
          <div class="demo-modal__mobile-frame">
            <img class="demo-modal__mobile-img" src="" alt="">
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const titleEl = modal.querySelector('#demo-modal-title');
  const descEl = modal.querySelector('.demo-modal__description');
  const videoEl = modal.querySelector('.demo-modal__video');
  const mobileFrameEl = modal.querySelector('.demo-modal__mobile-frame');
  const mobileImgEl = modal.querySelector('.demo-modal__mobile-img');
  const closeBtn = modal.querySelector('.modal__close');

  const closeModal = () => {
    videoEl.pause();
    modal.close();
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const demoKey = btn.dataset.openDemo;
      const demo = wpDemos[demoKey];
      if (!demo) return;

      titleEl.textContent = demo.title;
      descEl.textContent = demo.description;
      videoEl.src = `${baseUrl}${demo.video}`;
      videoEl.playbackRate = 1.25;
      mobileImgEl.src = `${baseUrl}${demo.mobileImage}`;
      mobileImgEl.alt = demo.mobileAlt;
      mobileFrameEl.scrollTop = 0;

      modal.showModal();
    });
  });

  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  modal.addEventListener('close', () => {
    videoEl.pause();
  });
}