import { videosList, viewsCalculate, timeCalculate } from "./videosList.js";
let videoHTML = '';
videosList.forEach((video) => {
  const html = `
    <div class="video-card">
      <a class="video-card-link" href="${video.url}">
        <div class="thumbnail-container">
          <img class="thumbnail" src="${video.thumbnailUrl}" alt="">
          <span class="timestamp">${video.timeStamp}</span>
        </div>
      </a>
      <div class="video-details">
        <div class="flexbox">
          <a class="video-card-link" href="${video.channelUrl}">
            <div>
              <img class="channel-pfp" src="${video.channelPictureUrl}" alt="">
            </div>
          </a>
          <a class="video-card-link" href="${video.url}">
            <div class="video-info">
              <p class="title">${video.title}</p>
              <div class="name-view-date">
                <a class="video-card-link" href="${video.channelUrl}">
                  <p class="channel-name">${video.channelName}</p>
                </a>
                <p class="views-and-date">${viewsCalculate(video.views)} views &middot; ${timeCalculate(video.time)} ago</p>
              </div>
            </div>
          </a>
        </div>
        <div>
          <span class="material-symbols-outlined video-menu-btn">more_vert</span>
        </div>
      </div>
    </div>
  `

  videoHTML += html;
});

const videoGrid = document.querySelector('.video-grid');
videoGrid.innerHTML = videoHTML;

const createBtn = document.getElementById('js-create-btn');
const dropdownContent = document.getElementById('dropdown-menu');

function toggleMenu() {
  const isHidden = dropdownContent.classList.toggle('hidden');
  createBtn.setAttribute('aria-expanded', !isHidden);
}

function closeMenu() {
  dropdownContent.classList.add('hidden');
  createBtn.setAttribute('aria-expanded', 'false');
}

createBtn.addEventListener('click', () => {
  toggleMenu();
});

document.addEventListener('click', (event) => {
  const isClickedInside = createBtn.contains(event.target) || dropdownContent.contains(event.target);
  if(!isClickedInside) {
    closeMenu();
  }
});



const menuBtn = document.querySelector('.menu-btn');
const sidebarMenu = document.querySelector('.sidebar');
const mainAlign = document.querySelector('main');
menuBtn.addEventListener('click', () => {
    sidebarMenu.classList.toggle('menu-btn-inactive');
    mainAlign.classList.toggle('main-align');
});

