import { videosList, viewsCalculate, timeCalculate } from "./videosList.js";
let videoHTML = '';
videosList.forEach((video) => {
  const html = `
    <a class="video-card-link" href="${video.url}">
      <div class="video-card">
        <div class="thumbnail-container">
          <img class="thumbnail" src="${video.thumbnailUrl}" alt="">
          <span class="timestamp">${video.timeStamp}</span>
        </div>
        <div class="video-details">
          <div class="flexbox">
            <div>
              <img class="channel-pfp" src="${video.channelPictureUrl}" alt="">
            </div>
            <div class="video-info">
              <p class="title">${video.title}</p>
              <div class="name-view-date">
                <p class="channel-name">${video.channelName}</p>
                <p class="views-and-date">${viewsCalculate(video.views)} views &middot; ${timeCalculate(video.time)} ago</p>
              </div>
            </div>
          </div>
          <div>
            <span class="material-symbols-outlined video-menu-btn">more_vert</span>
          </div>
        </div>
      </div>
    </a>
  `

  videoHTML += html;
});

const videoGrid = document.querySelector('.video-grid')
videoGrid.innerHTML = videoHTML;