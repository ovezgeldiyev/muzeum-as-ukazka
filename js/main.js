// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
let header = document.getElementById("header");
menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
  header.classList.toggle("active");
};
window.onclick = function (event) {
  if (event.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
    header.classList.remove("active");
  }
};
// menu end

// scroll start
function scrollFunc() {
  if (window.scrollY >= 60) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
window.addEventListener("scroll", function () {
  scrollFunc();
});
// scroll end
// faq start
const tabBtn = document.querySelectorAll(".tabBtn");
const tabEvent = document.querySelectorAll(".tabEvent");
tabBtn.forEach((e) => {
  onTabClick(tabBtn, tabEvent, e);
});
function onTabClick(tabBtns, tabItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      console.log("now active");
      const faq = currentBtn.parentElement.querySelector(".tabEvent");
      if (faq) {
        faq.classList.remove("active");
        currentBtn.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      tabBtns.forEach(function (item) {
        item.classList.remove("active");
      });

      tabItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
    }
  });
}
// faq end
$(function () {
  $(".hero__inner-slider").slick({
    dots: false,
    infinite: false,
    centerMode: false,
    arrows: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 751,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 541,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
$(function () {
  $(".expo__inner-slider").slick({
    dots: false,
    infinite: true,
    centerMode: false,
    arrows: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 751,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 541,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});

$(function () {
  $(".reference__inner-slider").slick({
    dots: true,
    infinite: true,
    centerMode: false,
    arrows: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1025,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 751,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
$(".info__inner-slider").each(function (index, element) {
  let $slickElement = $(element);
  $slickElement.slick({
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    speed: 600,
    prevArrow: $slickElement.next().find(".prev"),
    nextArrow: $slickElement.next().find(".next"),
    dots: false,
  });
});
// video start
const playBtn = document.getElementById("playBtn");
if (playBtn) {
  const banner = document.getElementById("videoWrapper");
  const video = document.getElementById("video");

  playBtn.addEventListener("click", function () {
    if (video.paused == true) {
      video.play();

      playBtn.classList.toggle("active");
      banner.classList.toggle("active");
    } else {
      video.pause();

      playBtn.classList.remove("active");
      banner.classList.remove("active");
    }
  });

  video.onclick = function () {
    if (video.paused == true) {
      video.play();

      playBtn.classList.toggle("active");
      banner.classList.toggle("active");
    } else {
      video.pause();

      playBtn.classList.remove("active");
      banner.classList.remove("active");
    }
  };
}
// video end
// youtube video
$(document).ready(function () {
  $("#play-video").on("click", function (ev) {
    $("#video-1")[0].src += "&autoplay=1";
    ev.preventDefault();
    $("#video-1").parents("div").addClass("active");
  });
});
// youtube video
// counter start
const counter = (EL) => {
  const duration = 1000;
  const start = parseInt(EL.textContent, 10);
  const end = parseInt(EL.dataset.counter, 10);
  if (start === end) return;

  const range = end - start;
  let curr = start;

  const timeStart = Date.now();
  const loop = () => {
    let elaps = Date.now() - timeStart;
    if (elaps > duration) elaps = duration;
    const frac = elaps / duration;
    const step = frac * range;
    curr = start + step;
    EL.textContent = Math.trunc(curr);
    if (elaps < duration) requestAnimationFrame(loop);
  };

  requestAnimationFrame(loop);
};
let numbers = document.getElementById("numbers");
if (numbers) {
  function scrollCount() {
    if (
      window.scrollY + document.documentElement.clientHeight - 100 >=
      numbers.offsetTop
    ) {
      document.querySelectorAll("[data-counter]").forEach(counter);
    }
  }
  window.addEventListener("scroll", function () {
    scrollCount();
  });
  scrollCount();
}
// counter end
// message start
const message = document.getElementById("message");
const footer = document.getElementById("footer");

if (message) {
  window.addEventListener("scroll", function (e) {
    if (window.scrollY + window.innerHeight > footer.offsetTop + 80) {
      message.classList.add("sticky");
    } else {
      message.classList.remove("sticky");
    }
  });
}
// message end

const zoomWrapper = document.getElementById("zoomWrapper");
if (zoomWrapper) {
  $(".easyzoom").easyZoom({
    loadingNotice: "Loading image",
    errorNotice: "The image could not be loaded",
    errorDuration: 2500,
    linkAttribute: "href",
    preventClicks: true,
    beforeShow: $.noop,
    beforeHide: $.noop,
    onShow: $.noop,
    onHide: $.noop,
    onMove: $.noop,
  });
}
// wow start
var wow = new WOW({
  boxClass: "wow",
  animateClass: "animated",
  offset: 0,
  mobile: true,
  live: true,
  scrollContainer: null,
  resetAnimation: true,
});
wow.init();
// wow end
