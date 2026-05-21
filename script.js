document.addEventListener('DOMContentLoaded', function () {
    const videos = document.querySelectorAll('.hero-video');
    const creatorName = document.querySelector('.creator span');
    const pauseBtn = document.getElementById('pauseBtn');
    const pauseIcon = pauseBtn.querySelector('i');
    let current = 0;
    let isPaused = false;
  const hiddenClasses = ['opacity-0', 'blur-[8px]'];
  const visibleClasses = ['opacity-100', 'blur-0'];

  function setVideoHidden(index) {
    videos[index].classList.remove(...visibleClasses);
    videos[index].classList.add(...hiddenClasses);
  }

  function setVideoVisible(index) {
    videos[index].classList.remove(...hiddenClasses);
    videos[index].classList.add(...visibleClasses);
  }

    function playNext() {
      setVideoHidden(current);
        current = (current + 1) % videos.length;
      setVideoVisible(current);
        videos[current].currentTime = 0;
        videos[current].play();
        creatorName.textContent = videos[current].dataset.creator;

        // reset pause state on video change
        isPaused = false;
        pauseIcon.className = 'ri-pause-line';
    }

    videos.forEach(video => {
        video.addEventListener('ended', playNext);
    });

    pauseBtn.addEventListener('click', function () {
        if (isPaused) {
            videos[current].play();
            pauseIcon.className = 'ri-pause-line';
        } else {
            videos[current].pause();
            pauseIcon.className = 'ri-play-line';
        }
        isPaused = !isPaused;
    });

    videos.forEach((video, index) => {
      if (index === 0) {
        setVideoVisible(index);
      } else {
        setVideoHidden(index);
      }
    });

    videos[0].play();
});


//creation of multiple cards-

const designs = [
  {title:"Fitness&Step Count", author:"Upnow Studios", img:"https://cdn.dribbble.com/userupload/18907024/file/original-5e2099f7a0dfc8a56da9dea27c01efd0.jpg?format=webp&resize=1200x900&vertical=center", likes:"31", views:"6.2k"},
  {title:"Travel Website", author:"FANCY", img:"https://picsum.photos/400/301", likes:"31", views:"6.6k"},
  {title:"Crazy Delight", author:"Extej UI UX Design...", img:"https://picsum.photos/400/302", likes:"210", views:"1.8k"},
  {title:"Mobile Banking", author:"Emote", img:"https://picsum.photos/400/303", likes:"540", views:"3.1k"},
  {title:"Food App", author:"Victa Ville", img:"https://picsum.photos/400/304", likes:"430", views:"2.9k"},
  {title:"Portfolio Website", author:"Bonsai", img:"https://picsum.photos/400/305", likes:"150", views:"1.1k"},
  {title:"Music App", author:"Type08(alen pavlovic)", img:"https://picsum.photos/400/306", likes:"390", views:"2.5k"},
  {title:"Ecommerce UI", author:"Ronus IT|UI UX Tech", img:"https://picsum.photos/400/307", likes:"620", views:"3.8k"},
  {title:"Landing Page", author:"Bato", img:"https://picsum.photos/400/308", likes:"280", views:"1.9k"},
  {title:"Fitness App", author:"Jovel Ahmed", img:"https://picsum.photos/400/309", likes:"510", views:"3.3k"},
  {title:"Crypto Dashboard", author:"Levi Lowell", img:"https://picsum.photos/400/310", likes:"700", views:"4.1k"},
  {title:"Travel App", author:"Ulysses Design Co", img:"https://picsum.photos/400/311", likes:"360", views:"2.6k"}
];

const container = document.getElementById("cardsContainer");

// FUNCTION to create cards
function displayCards(){
  container.innerHTML = "";
  
  designs.forEach(design => {
    container.innerHTML += `
      <div class="bg-white rounded-[16px] overflow-hidden shadow-[0_5px_20px_rgba(0,0,0,0.08)] transition duration-300 cursor-pointer hover:-translate-y-[6px]">
        <img class="w-full h-[220px] object-cover" src="${design.img}">
        <div class="p-[18px]">
            <h3 class="m-0 text-[18px]">${design.title}</h3>
            <p class="text-[#777] mt-[6px] mb-[12px]">by ${design.author}</p>
            <div class="flex justify-between text-[14px] text-[#555]">
                <span>❤️ ${design.likes}</span>
                <span>👁 ${design.views}</span>
            </div>
        </div>
      </div>
    `;
  });
}

// run on page load
displayCards();