const worksData = [
  {
    id: 1,
    title: "IP文创设计",
    category: "PROJECT / 01",
    image: "assets/covers/1.jpg",
    description: "以花楸村文化故事为核心，围绕乡村振兴、文旅融合与 IP 形象开发展开，完成角色形象、绘本、小说、标本集等系列文创产品设计。",
    year: "2025",
    role: "Cultural Creative / IP Design",
    tools: "Photoshop / Illustrator / InDesign"
  },
  {
    id: 2,
    title: "平面设计",
    category: "PROJECT / 02",
    image: "assets/covers/2.jpg",
    description: "通过赛事主题、地标符号与材质工艺研究，完成奖牌、奖杯与相关文创产品方案，兼顾视觉识别度、生产可行性与成本控制。",
    year: "2026",
    role: "Cultural Product Design",
    tools: "Illustrator / Photoshop"
  },
  {
    id: 3,
    title: "UI设计",
    category: "PROJECT / 03",
    image: "assets/covers/3.png",
    description: "围绕海洋环保、自画像与时间维度等主题展开木刻版画实验，探索黑白关系、刀痕语言与叙事表达。",
    year: "2023 - 2025",
    role: "Printmaking / Fine Arts",
    tools: "Woodcut / Sketch / Manual Print"
  },
  {
    id: 4,
    title: "浮雕与公共艺术创作",
    category: "PROJECT / 04",
    image: "assets/covers/4.jpg",
    description: "结合色彩研究、图像处理与 AIGC 辅助创作，探索人物、故事、文化元素与视觉风格之间的表达方式。",
    year: "2023 - 2026",
    role: "Illustration / Visual Experiment",
    tools: "Photoshop / AIGC"
  },
  {
    id: 5,
    title: "丝网版画系列创作",
    category: "PROJECT / 05",
    image: "assets/covers/5.jpg",
    description: "包含校庆主题浮雕、动物主题浮雕等作品，关注材料、体量、空间关系与公共艺术表达。",
    year: "2023 - 2025",
    role: "Relief / Public Art",
    tools: "Sculpture / Relief / Mixed Materials"
  },
  {
    id: 6,
    title: "纤维艺术创作",
    category: "PROJECT / 06",
    image: "assets/covers/6.jpg",
    description: "围绕短视频封面、账号内容运营、视觉物料设计与平台传播需求，完成从视觉创意到内容落地的完整流程。",
    year: "2026",
    role: "New Media / Visual Content",
    tools: "剪映 / Photoshop / Illustrator"
  }
];

const ipProjectData = {
  character: [
    {
      image: "assets/ip_cropped_assets/1.1.png",
      title: "01 CAT Coffee 主形象",
      subtitle: "Brand Character"
    },
    {
      image: "assets/ip_cropped_assets/1.2.png",
      title: "02 QiuQiu 主形象",
      subtitle: "Brand Character"
    },
    {
      image: "assets/ip_cropped_assets/1.3.png",
      title: "03 CAT Coffee 角色贴纸",
      subtitle: "Sticker System"
    },
    {
      image: "assets/ip_cropped_assets/1.4.png",
      title: "04 QiuQiu 品牌延展",
      subtitle: "IP Extension"
    }
  ],
  sticker: [
    {
      image: "assets/ip_cropped_assets/2.1.png",
      title: "01 开心",
      subtitle: "Happy"
    },
    {
      image: "assets/ip_cropped_assets/2.2.png",
      title: "02 害羞",
      subtitle: "Shy"
    },
    {
      image: "assets/ip_cropped_assets/2.3.png",
      title: "03 生气",
      subtitle: "Angry"
    },
    {
      image: "assets/ip_cropped_assets/2.4.png",
      title: "04 惊讶",
      subtitle: "Surprised"
    },
    {
      image: "assets/ip_cropped_assets/2.5.png",
      title: "05 困困",
      subtitle: "Sleepy"
    }
  ],
  merchandise: [
    {
      image: "assets/ip_cropped_assets/3.1.png",
      title: "01 包装袋",
      subtitle: "Packaging Bag"
    },
    {
      image: "assets/ip_cropped_assets/3.2.png",
      title: "02 礼盒与菜单",
      subtitle: "Gift Box & Menu"
    },
    {
      image: "assets/ip_cropped_assets/3.3.png",
      title: "03 咖啡杯与糖包",
      subtitle: "Cup & Wrapper"
    },
    {
      image: "assets/ip_cropped_assets/3.4.png",
      title: "04 场景套装",
      subtitle: "Scene Set"
    }
  ],
  brand: [
    {
      image: "assets/ip_cropped_assets/4.1.png",
      title: "01 CAT Coffee 门店外观",
      subtitle: "Storefront"
    },
    {
      image: "assets/ip_cropped_assets/4.2.png",
      title: "02 CAT Coffee 场景展示",
      subtitle: "Coffee Scene"
    },
    {
      image: "assets/ip_cropped_assets/4.3.png",
      title: "03 QiuQiu 海报系列",
      subtitle: "Poster Series"
    },
    {
      image: "assets/ip_cropped_assets/4.4.png",
      title: "04 QiuQiu 品牌静物",
      subtitle: "Product Display"
    }
  ]
};

const work2Gallery = [
  {
    image: "assets/work2/work2-01.png",
    title: "财经项目挑战折页",
    type: "Brochure Design",
    year: "2026",
    layout: "wide"
  },
  {
    image: "assets/work2/work2-02.png",
    title: "项目列表与晋级体系",
    type: "Information Layout",
    year: "2026",
    layout: "wide"
  },
  {
    image: "assets/work2/work2-03.png",
    title: "袋鼠数学动画片海报",
    type: "Poster Design",
    year: "2025",
    layout: "poster"
  },
  {
    image: "assets/work2/work2-04.png",
    title: "I AM KANGA 角色介绍",
    type: "Character Poster",
    year: "2025",
    layout: "poster"
  },
  {
    image: "assets/work2/work2-05.png",
    title: "经济论坛手册封面",
    type: "Cover Design",
    year: "2025",
    layout: "poster"
  },
  {
    image: "assets/work2/work2-06.png",
    title: "橙子合唱团音乐会海报",
    type: "Event Poster",
    year: "2025",
    layout: "poster"
  },
  {
    image: "assets/work2/work2-07.png",
    title: "AMC China Camp 倒计时海报",
    type: "Campaign Poster",
    year: "2026",
    layout: "poster"
  }
];

const work3Modules = [
  {
    image: "assets/work3/3.1.png",
    number: "01",
    title: "HERO 展示",
    subtitle: "核心功能一览，三大模块快速了解产品价值。"
  },
  {
    image: "assets/work3/3.2.png",
    number: "02",
    title: "设计系统",
    subtitle: "自然清新的色彩与插画风格，传递治愈与探险氛围。"
  },
  {
    image: "assets/work3/3.3.png",
    number: "03",
    title: "用户流程",
    subtitle: "清晰的使用路径，帮助用户高效完成记录与探索需求。"
  },
  {
    image: "assets/work3/3.4.png",
    number: "04",
    title: "关键页面",
    subtitle: "更多关键页面，呈现自然探索的便捷体验。"
  },
  {
    image: "assets/work3/3.5.png",
    number: "05",
    title: "交互与引导",
    subtitle: "通过轻量提示与状态反馈，降低用户理解成本。"
  },
  {
    image: "assets/work3/3.6.png",
    number: "06",
    title: "场景展示",
    subtitle: "自然探索记录与旅程分享，形成持续使用动机。"
  }
];

const work4Gallery = [
  {
    image: "assets/work4/4.1.jpg",
    title: "浮雕作品一"
  },
  {
    image: "assets/work4/4.2.jpg",
    title: "浮雕作品二"
  },
  {
    image: "assets/work4/4.3.jpg",
    title: "公共艺术构成"
  },
  {
    image: "assets/work4/4.4.jpg",
    title: "材料肌理研究"
  },
  {
    image: "assets/work4/4.5.jpg",
    title: "空间视觉表达"
  },
  {
    image: "assets/work4/4.6.jpg",
    title: "综合创作展示"
  }
];

const work5Gallery = [
  {
    image: "assets/work5/5.1.jpg",
    title: "丝网版画作品一"
  },
  {
    image: "assets/work5/5.2.jpg",
    title: "丝网版画作品二"
  },
  {
    image: "assets/work5/5.3.jpg",
    title: "丝网版画作品三"
  },
  {
    image: "assets/work5/5.4.jpg",
    title: "丝网版画作品四"
  },
  {
    image: "assets/work5/5.5.jpg",
    title: "丝网版画作品五"
  }
];

const work6Gallery = [
  {
    image: "assets/work6/6.1.jpg",
    title: "纤维艺术作品一"
  },
  {
    image: "assets/work6/6.2.jpg",
    title: "纤维艺术作品二"
  },
  {
    image: "assets/work6/6.3.jpg",
    title: "纤维艺术作品三"
  }
];

const onReady = (callback) => {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", callback);
  } else {
    callback();
  }
};

if (!window.__work3ClickPreviewBound) {
  window.__work3ClickPreviewBound = true;
  window.__work3PreviewInit = true;
  let work3PointerCard = null;
  let work3PointerStartX = 0;
  let work3PointerStartY = 0;
  let work3SuppressClick = false;

  if (new URLSearchParams(window.location.search).get("id") === "3") {
    console.log("WORK3 POPUP INIT");
  }

  const triggerWork3Preview = (event, card) => {
    if (!card) return;

    event.preventDefault();
    event.stopPropagation();

    const imgSrc = card.getAttribute("data-work3-full");
    const title = card.getAttribute("data-work3-title") || "";
    window.__work3PreviewLastClick = imgSrc;
    console.log("WORK3 CLICK", imgSrc);

    openWork3ImagePreview(imgSrc, title);
  };

  const getWork3CardAtPoint = (event) => {
    return Array.from(document.querySelectorAll("[data-work3-full]")).find((card) => {
      const rect = card.getBoundingClientRect();
      return event.clientX >= rect.left
        && event.clientX <= rect.right
        && event.clientY >= rect.top
        && event.clientY <= rect.bottom;
    });
  };

  document.addEventListener("click", function (e) {
    if (work3SuppressClick) {
      work3SuppressClick = false;
      return;
    }

    const rectCard = getWork3CardAtPoint(e);
    const pointedCard = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-work3-full]");
    const card = rectCard || pointedCard || e.target.closest("[data-work3-full]");
    if (!card) return;

    triggerWork3Preview(e, card);
  }, true);

  document.addEventListener("pointerdown", function (e) {
    work3PointerCard = getWork3CardAtPoint(e) || document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-work3-full]") || null;
    work3PointerStartX = e.clientX;
    work3PointerStartY = e.clientY;
  }, true);

  document.addEventListener("pointerup", function (e) {
    const card = getWork3CardAtPoint(e) || document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-work3-full]");
    const moved = Math.hypot(e.clientX - work3PointerStartX, e.clientY - work3PointerStartY);
    if (!card || card !== work3PointerCard || moved > 8) {
      work3PointerCard = null;
      if (moved > 8) {
        work3SuppressClick = true;
        window.setTimeout(() => {
          work3SuppressClick = false;
        }, 0);
      }
      return;
    }

    work3PointerCard = null;
    work3SuppressClick = true;
    window.setTimeout(() => {
      work3SuppressClick = false;
    }, 0);
    triggerWork3Preview(e, card);
  }, true);
}

onReady(() => {
  handleMissingImages();
  initIntro();
  initReveal();
  initHeaderTheme();
  initCarousel();
  initWorkModal();
  initProjectPage();
  initIpProjectInteractions();
  initParallaxCards();
});

function initIntro() {
  const intro = document.querySelector(".intro");
  if (!intro) {
    document.body.classList.add("intro-done");
    return;
  }

  window.setTimeout(() => {
    document.body.classList.add("intro-done");
  }, 2150);

  window.setTimeout(() => {
    document.body.classList.remove("lock-scroll");
    intro.remove();
  }, 2250);
}

function handleMissingImages() {
  const missingImageWarnings = new Set();

  document.querySelectorAll("img").forEach((img) => {
    if (img.dataset.missingHandled === "true") return;
    img.dataset.missingHandled = "true";

    const fallbackParent = img.closest(".image-card, .carousel-card, .detail-card, .modal-image, .blob-frame, .ip-main-image-card, .ip-sub-card, .ip-character-card, .ip-thumb-card, .ip-mini-card, .ip-product-card, .ip-scene-card, .ip-image-card, .work2-card, .work2-lightbox__image, .work3-card, .work4-card, .work4-preview-panel, .work4-lightbox__panel, .work5-card, .work5-preview-panel, .work6-card, .work6-preview-panel");
    const markMissing = () => {
      if (fallbackParent) {
        fallbackParent.classList.add("is-missing");
      }

      if (img.closest("[data-ip-showcase-page]")) {
        const src = img.getAttribute("src");
        if (src && !missingImageWarnings.has(src)) {
          missingImageWarnings.add(src);
          console.warn(`缺少 IP 展示图片文件：${src}`);
        }
      }
    };
    const markLoaded = () => {
      if (fallbackParent) {
        fallbackParent.classList.remove("is-missing");
      }
    };

    img.addEventListener("error", markMissing);
    img.addEventListener("load", markLoaded);

    window.setTimeout(() => {
      if (img.complete && img.naturalWidth === 0) {
        markMissing();
      }
    }, 80);
  });
}

function initReveal() {
  const revealItems = document.querySelectorAll(".section-reveal, .tilt-reveal");
  if (!revealItems.length) return;

  const revealTarget = (target) => {
    target.classList.add("is-visible");
    observer.unobserve(target);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const isTallSection = entry.target.classList.contains("section-reveal")
        && entry.target.offsetHeight > window.innerHeight * 2;

      if (entry.isIntersecting && (entry.intersectionRatio >= 0.18 || isTallSection)) {
        revealTarget(entry.target);
      }
    });
  }, {
    threshold: [0, 0.18],
    rootMargin: "0px 0px -8% 0px"
  });

  revealItems.forEach((item) => observer.observe(item));
}

function initHeaderTheme() {
  const works = document.querySelector("#works");
  if (!works) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      document.body.classList.toggle("nav-dark", entry.isIntersecting);
    });
  }, {
    threshold: 0.38
  });

  observer.observe(works);
}

function initCarousel() {
  const stage = document.querySelector("[data-carousel]");
  if (!stage) return;

  const cards = Array.from(stage.querySelectorAll(".carousel-card"));
  let rotation = 0;
  let targetRotation = 0;
  let rafId = null;

  const updateCards = () => {
    const step = 360 / cards.length;
    let activeIndex = 0;
    let bestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const rawAngle = index * step + rotation;
      const normalized = ((rawAngle % 360) + 360) % 360;
      const distance = Math.min(Math.abs(normalized), Math.abs(360 - normalized));
      const score = Math.abs(distance);
      const opacity = Math.max(0.25, 1 - score / 145);
      const scale = Math.max(0.78, 1.13 - score / 260);

      if (score < bestDistance) {
        bestDistance = score;
        activeIndex = index;
      }

      card.style.setProperty("--rotation", `${rotation}deg`);
      card.style.setProperty("--card-opacity", opacity.toFixed(2));
      card.style.setProperty("--card-scale", scale.toFixed(3));
      card.classList.toggle("is-active", false);
    });

    cards[activeIndex]?.classList.add("is-active");
  };

  const animate = () => {
    rotation += (targetRotation - rotation) * 0.12;
    if (Math.abs(targetRotation - rotation) < 0.01) {
      rotation = targetRotation;
      rafId = null;
    } else {
      rafId = requestAnimationFrame(animate);
    }
    updateCards();
  };

  const requestSpin = () => {
    if (!rafId) rafId = requestAnimationFrame(animate);
  };

  stage.addEventListener("wheel", (event) => {
    if (window.matchMedia("(max-width: 980px)").matches) return;
    event.preventDefault();
    targetRotation += event.deltaY * 0.12;
    requestSpin();
  }, { passive: false });

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const workId = Number(card.dataset.workId);
      if (!workId) return;
      window.location.href = `project.html?id=${workId}`;
    });
  });

  updateCards();
}

function initWorkModal() {
  const modal = document.querySelector("[data-modal]");
  if (!modal) return;

  const closeButton = modal.querySelector("[data-modal-close]");

  closeButton?.addEventListener("click", closeWorkModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeWorkModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeWorkModal();
    }
  });
}

function openWorkModal(id) {
  const modal = document.querySelector("[data-modal]");
  const work = worksData.find((item) => item.id === id) || worksData[0];
  if (!modal || !work) return;

  modal.querySelector(".modal-image")?.classList.remove("is-missing");
  modal.querySelector("[data-modal-img]").src = work.image;
  modal.querySelector("[data-modal-img]").alt = work.title;
  modal.querySelector("[data-modal-category]").textContent = work.category;
  modal.querySelector("[data-modal-title]").textContent = work.title;
  modal.querySelector("[data-modal-description]").textContent = work.description;
  modal.querySelector("[data-modal-year]").textContent = work.year;
  modal.querySelector("[data-modal-role]").textContent = work.role;
  modal.querySelector("[data-modal-tools]").textContent = work.tools;
  modal.querySelector("[data-modal-link]").href = `project.html?id=${work.id}`;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeWorkModal() {
  const modal = document.querySelector("[data-modal]");
  if (!modal) return;

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function initProjectPage() {
  const track = document.querySelector("[data-project-track]");
  if (!track) return;

  const params = new URLSearchParams(window.location.search);
  const projectId = params.get("id");
  const heading = document.querySelector("[data-project-heading]");
  const description = document.querySelector("[data-project-description]");
  const detailGallery = document.querySelector(".detail-gallery");
  const ipShowcase = document.querySelector("[data-ip-showcase-page]");
  const work2GallerySection = document.querySelector("[data-work2-gallery]");
  const work3Showcase = document.querySelector("[data-work3-showcase]");
  const work4GallerySection = document.querySelector("[data-work4-gallery]");
  const work5GallerySection = document.querySelector("[data-work5-gallery]");
  const work6GallerySection = document.querySelector("[data-work6-gallery]");
  const projectInfo = document.querySelector(".project-info");

  if (projectId === "1") {
    document.body.classList.add("ip-project-page");
    document.title = "IP文创设计 | 刘梓怡的作品集";

    if (heading) {
      heading.textContent = "IP文创设计";
    }

    if (description) {
      description.textContent = "以“陪伴、治愈、日常”为核心，打造两大原创 IP 及完整文创体系。通过角色设计、表情语言、产品延展与场景落地，构建温暖有趣的品牌世界观。";
    }

    if (projectInfo) {
      projectInfo.innerHTML = `
        <div>
          <dt>项目类型</dt>
          <dd>IP文创设计</dd>
        </div>
        <div>
          <dt>项目周期</dt>
          <dd>2024.02 - 2024.05</dd>
        </div>
        <div>
          <dt>服务内容</dt>
          <dd>IP设计 / 视觉体系 / 文创延展 / 包装设计 / 场景应用</dd>
        </div>
        <div>
          <dt>使用工具</dt>
          <dd>Illustrator / Photoshop / Figma / KeyShot</dd>
        </div>
      `;
    }

    if (detailGallery) {
      detailGallery.hidden = true;
    }

    if (ipShowcase) {
      ipShowcase.hidden = false;
    }
    if (work2GallerySection) {
      work2GallerySection.hidden = true;
    }
    if (work3Showcase) {
      work3Showcase.hidden = true;
    }
    if (work4GallerySection) {
      work4GallerySection.hidden = true;
    }
    if (work5GallerySection) {
      work5GallerySection.hidden = true;
    }
  } else if (projectId === "2") {
    document.body.classList.add("work2-project-page");
    document.title = "平面设计 | 刘梓怡的作品集";

    if (heading) {
      heading.textContent = "平面设计";
    }

    if (description) {
      description.textContent = "本项目整理了品牌宣传、赛事活动、教育项目与视觉海报等平面设计作品。作品涵盖折页排版、活动主视觉、信息层级构建、角色海报与商业传播物料，注重画面识别度、信息清晰度与视觉吸引力之间的平衡。";
    }

    if (projectInfo) {
      projectInfo.innerHTML = `
        <div>
          <dt>项目类型</dt>
          <dd>平面设计</dd>
        </div>
        <div>
          <dt>项目周期</dt>
          <dd>2025 - 2026</dd>
        </div>
        <div>
          <dt>服务内容</dt>
          <dd>海报设计 / 折页排版 / 活动视觉 / 信息设计</dd>
        </div>
        <div>
          <dt>使用工具</dt>
          <dd>Photoshop / Illustrator / InDesign</dd>
        </div>
      `;
    }

    if (detailGallery) {
      detailGallery.hidden = true;
    }

    if (ipShowcase) {
      ipShowcase.hidden = true;
    }

    if (work2GallerySection) {
      work2GallerySection.hidden = false;
      renderWork2Gallery();
      handleMissingImages();
      initWork2GalleryInteractions();
    }
    if (work3Showcase) {
      work3Showcase.hidden = true;
    }
    if (work4GallerySection) {
      work4GallerySection.hidden = true;
    }
    if (work5GallerySection) {
      work5GallerySection.hidden = true;
    }
  } else if (projectId === "3") {
    document.body.classList.add("work3-project-page");
    document.title = "绿野仙踪 App | 刘梓怡的作品集";

    if (heading) {
      heading.textContent = "绿野仙踪 App";
    }

    const kicker = document.querySelector(".project-intro .section-kicker");
    if (kicker) {
      kicker.textContent = "WORK 03 / APP DESIGN";
    }

    const backLink = document.querySelector(".project-intro .back-link");
    if (backLink) {
      backLink.textContent = "< BACK TO WORKS";
    }

    if (description) {
      description.textContent = "一款面向户外爱好者的徒步记录与探索类 App，以自然治愈的视觉风格，帮助用户记录每一次足迹、发现路线灵感、数据化呈现运动成果，建立人与自然的深度连接。";
    }

    if (projectInfo) {
      projectInfo.innerHTML = `
        <div>
          <dt>项目类型</dt>
          <dd>App UI Design</dd>
        </div>
        <div>
          <dt>设计时间</dt>
          <dd>2024.04</dd>
        </div>
        <div>
          <dt>项目周期</dt>
          <dd>4 周</dd>
        </div>
        <div>
          <dt>设计范围</dt>
          <dd>用户研究 / 交互设计 / UI设计 / 插画绘制 / 设计系统</dd>
        </div>
        <div>
          <dt>目标用户</dt>
          <dd>户外徒步爱好者 / 自然探索者</dd>
        </div>
        <div>
          <dt>使用工具</dt>
          <dd>Figma / Illustrator / Photoshop</dd>
        </div>
      `;
    }

    document.querySelector(".project-intro")?.classList.add("work3-sidebar");

    if (detailGallery) {
      detailGallery.hidden = true;
    }
    if (ipShowcase) {
      ipShowcase.hidden = true;
    }
    if (work2GallerySection) {
      work2GallerySection.hidden = true;
    }
    if (work3Showcase) {
      work3Showcase.hidden = false;
      renderWork3Showcase();
      handleMissingImages();
      initWork3Slider();
    }
    if (work4GallerySection) {
      work4GallerySection.hidden = true;
    }
    if (work5GallerySection) {
      work5GallerySection.hidden = true;
    }
  } else if (projectId === "4") {
    document.body.classList.add("work4-project-page");
    document.title = "浮雕与公共艺术创作 | 刘梓怡的作品集";

    if (heading) {
      heading.textContent = "浮雕与公共艺术创作";
    }

    const kicker = document.querySelector(".project-intro .section-kicker");
    if (kicker) {
      kicker.textContent = "WORK 04 / RELIEF & PUBLIC ART";
    }

    const backLink = document.querySelector(".project-intro .back-link");
    if (backLink) {
      backLink.textContent = "< BACK TO WORKS";
    }

    if (description) {
      description.textContent = "本项目围绕浮雕语言、公共艺术表达与空间视觉叙事展开，结合材料肌理、构成关系与场景氛围，探索作品在公共空间中的视觉呈现方式。作品关注形体层次、光影变化与观看路径之间的关系，尝试将艺术创作转化为具有场所感和传播性的公共视觉作品。";
    }

    if (projectInfo) {
      projectInfo.innerHTML = `
        <div>
          <dt>项目类型</dt>
          <dd>浮雕 / 公共艺术</dd>
        </div>
        <div>
          <dt>创作时间</dt>
          <dd>2024 - 2025</dd>
        </div>
        <div>
          <dt>创作内容</dt>
          <dd>浮雕创作 / 公共艺术 / 材料表现 / 空间应用</dd>
        </div>
        <div>
          <dt>使用工具</dt>
          <dd>手工塑形 / Photoshop / Illustrator</dd>
        </div>
      `;
    }

    renderWork4Sidebar();

    if (detailGallery) {
      detailGallery.hidden = true;
    }
    if (ipShowcase) {
      ipShowcase.hidden = true;
    }
    if (work2GallerySection) {
      work2GallerySection.hidden = true;
    }
    if (work3Showcase) {
      work3Showcase.hidden = true;
    }
    if (work4GallerySection) {
      work4GallerySection.hidden = false;
      renderWork4Gallery();
      handleMissingImages();
      initWork4Gallery();
    }
    if (work5GallerySection) {
      work5GallerySection.hidden = true;
    }
  } else if (projectId === "5") {
    document.body.classList.add("work5-project-page");
    document.title = "丝网版画系列创作 | 刘梓怡的作品集";

    if (heading) {
      heading.textContent = "丝网版画系列创作";
    }

    const kicker = document.querySelector(".project-intro .section-kicker");
    if (kicker) {
      kicker.textContent = "WORK 05 / SCREEN PRINTING SERIES";
    }

    const backLink = document.querySelector(".project-intro .back-link");
    if (backLink) {
      backLink.textContent = "< BACK TO WORKS";
    }

    if (description) {
      description.textContent = "本系列以童话般的空间、柔和的色彩和手作质感为主要视觉语言，探索版画创作中图像叙事、色彩层次与装饰性构图之间的关系。作品通过室内场景、玩偶形象和梦境化氛围，呈现温暖、细腻且具有故事感的视觉表达。";
    }

    if (projectInfo) {
      projectInfo.innerHTML = `
        <div>
          <dt>项目类型</dt>
          <dd>丝网版画 / 插画创作</dd>
        </div>
        <div>
          <dt>项目周期</dt>
          <dd>2025</dd>
        </div>
        <div>
          <dt>使用工具</dt>
          <dd>手绘草图 / Photoshop / 丝网版画工艺</dd>
        </div>
      `;
    }

    renderWork5Sidebar();

    if (detailGallery) {
      detailGallery.hidden = true;
    }
    if (ipShowcase) {
      ipShowcase.hidden = true;
    }
    if (work2GallerySection) {
      work2GallerySection.hidden = true;
    }
    if (work3Showcase) {
      work3Showcase.hidden = true;
    }
    if (work4GallerySection) {
      work4GallerySection.hidden = true;
    }
    if (work5GallerySection) {
      work5GallerySection.hidden = false;
      renderWork5Gallery();
      handleMissingImages();
      initWork5Gallery();
    }
    if (work6GallerySection) {
      work6GallerySection.hidden = true;
    }
  } else if (projectId === "6") {
    document.body.classList.add("work6-project-page");
    document.title = "纤维艺术创作 | 刘梓怡的作品集";

    if (heading) {
      heading.textContent = "纤维艺术创作";
    }

    const kicker = document.querySelector(".project-intro .section-kicker");
    if (kicker) {
      kicker.textContent = "WORK 06 / FIBER ART SERIES";
    }

    const backLink = document.querySelector(".project-intro .back-link");
    if (backLink) {
      backLink.textContent = "< BACK TO WORKS";
    }

    if (description) {
      description.textContent = "本系列以纤维材料、肌理叠加与手工编织语言为主要表现方式，探索材料触感、身体记忆与空间叙事之间的关系。作品通过线、布、纸浆与复合材料的组合，呈现柔软、粗粝、流动与沉积并存的视觉质感，尝试以材料本身回应情绪、时间与身体经验。";
    }

    if (projectInfo) {
      projectInfo.innerHTML = `
        <div>
          <dt>项目类型</dt>
          <dd>纤维艺术 / 综合材料</dd>
        </div>
        <div>
          <dt>项目周期</dt>
          <dd>2025</dd>
        </div>
        <div>
          <dt>使用工具</dt>
          <dd>纤维材料 / 手工编织 / 综合材料实验</dd>
        </div>
      `;
    }

    renderWork6Sidebar();

    if (detailGallery) {
      detailGallery.hidden = true;
    }
    if (ipShowcase) {
      ipShowcase.hidden = true;
    }
    if (work2GallerySection) {
      work2GallerySection.hidden = true;
    }
    if (work3Showcase) {
      work3Showcase.hidden = true;
    }
    if (work4GallerySection) {
      work4GallerySection.hidden = true;
    }
    if (work5GallerySection) {
      work5GallerySection.hidden = true;
    }
    if (work6GallerySection) {
      work6GallerySection.hidden = false;
      renderWork6Gallery();
      handleMissingImages();
      initWork6Gallery();
    }
  } else {
    if (ipShowcase) {
      ipShowcase.hidden = true;
    }
    if (work2GallerySection) {
      work2GallerySection.hidden = true;
    }
    if (work3Showcase) {
      work3Showcase.hidden = true;
    }
    if (work4GallerySection) {
      work4GallerySection.hidden = true;
    }
    if (work5GallerySection) {
      work5GallerySection.hidden = true;
    }
    if (work6GallerySection) {
      work6GallerySection.hidden = true;
    }
  }

  const isDesktop = () => window.matchMedia("(min-width: 721px)").matches;

  if (projectId === "1" || projectId === "2" || projectId === "3" || projectId === "4" || projectId === "5" || projectId === "6") return;

  window.addEventListener("wheel", (event) => {
    if (!isDesktop()) return;
    event.preventDefault();
    window.scrollBy({
      left: event.deltaY * 1.05,
      behavior: "smooth"
    });
  }, { passive: false });
}

function renderWork2Gallery() {
  const track = document.querySelector("[data-work2-track]");
  if (!track) return;

  track.replaceChildren();

  work2Gallery.forEach((item, index) => {
    const card = document.createElement("figure");
    card.className = `work2-card work2-card--${item.layout} work2-card--offset-${index % 4}`;
    card.dataset.image = item.image;
    card.dataset.title = item.title;
    card.dataset.type = item.type;
    card.dataset.year = item.year;

    const imageWrap = document.createElement("span");
    imageWrap.className = "work2-card__image";

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.title;
    image.loading = "eager";
    image.decoding = "async";

    const caption = document.createElement("figcaption");
    caption.className = "work2-card__caption";

    const title = document.createElement("strong");
    title.textContent = item.title;

    const meta = document.createElement("small");
    meta.textContent = `${item.type} / ${item.year}`;

    imageWrap.append(image);
    caption.append(title, meta);
    card.append(imageWrap, caption);
    track.append(card);
  });
}

function initWork2GalleryInteractions() {
  const gallery = document.querySelector("[data-work2-gallery]");
  const track = document.querySelector("[data-work2-track]");
  const lightbox = document.querySelector("[data-work2-lightbox]");
  if (!gallery || !track || !lightbox) return;

  const lightboxImg = lightbox.querySelector("[data-work2-lightbox-img]");
  const lightboxTitle = lightbox.querySelector("[data-work2-lightbox-title]");
  const lightboxType = lightbox.querySelector("[data-work2-lightbox-type]");
  const lightboxYear = lightbox.querySelector("[data-work2-lightbox-year]");

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("work2-modal-open");
  };

  const openLightbox = (card) => {
    if (lightboxImg) {
      lightboxImg.src = card.dataset.image || "";
      lightboxImg.alt = card.dataset.title || "平面设计作品";
    }
    if (lightboxTitle) lightboxTitle.textContent = card.dataset.title || "平面设计作品";
    if (lightboxType) lightboxType.textContent = card.dataset.type || "Graphic Design";
    if (lightboxYear) lightboxYear.textContent = card.dataset.year ? `Year / ${card.dataset.year}` : "";

    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("work2-modal-open");
  };

  track.addEventListener("wheel", (event) => {
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    event.preventDefault();
    event.stopPropagation();
    track.scrollBy({ left: event.deltaY * 1.05, behavior: "auto" });
  }, { passive: false });

  gallery.querySelectorAll(".work2-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (card.classList.contains("is-flipping")) return;

      card.classList.add("is-flipping");
      window.setTimeout(() => {
        card.classList.remove("is-flipping");
        openLightbox(card);
      }, 260);
    });
  });

  lightbox.querySelectorAll("[data-work2-lightbox-close]").forEach((button) => {
    button.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
}

function renderWork3Sidebar() {
  const sidebar = document.querySelector(".project-intro");
  const heading = document.querySelector("[data-project-heading]");
  const description = document.querySelector("[data-project-description]");
  const projectInfo = document.querySelector(".project-info");
  if (!sidebar || !heading || !description || !projectInfo) return;

  sidebar.querySelector(".work3-role")?.remove();
  sidebar.querySelector(".work3-label")?.remove();
  sidebar.querySelector(".work3-sidebar-extra")?.remove();

  heading.insertAdjacentHTML("afterend", `<p class="work3-role">UI设计</p>`);
  description.insertAdjacentHTML("beforebegin", `<h2 class="work3-label">项目介绍</h2>`);
  projectInfo.insertAdjacentHTML("beforebegin", `<h2 class="work3-label">项目信息</h2>`);
  projectInfo.insertAdjacentHTML("afterend", `
    <div class="work3-sidebar-extra">
      <h2 class="work3-label">标签</h2>
      <div class="work3-tags" aria-label="项目标签">
        <span>自然治愈感</span>
        <span>户外探索</span>
        <span>数据可视化</span>
        <span>插画风格</span>
      </div>
      <div class="work3-sidebar-bottom">
        <button class="work3-favorite" type="button">☆ 收藏项目</button>
        <div class="work3-project-nav" aria-label="作品序号">
          <span>03 / 06</span>
          <button type="button" data-work3-sidebar-prev aria-label="上一个模块">‹</button>
          <button type="button" data-work3-sidebar-next aria-label="下一个模块">›</button>
        </div>
      </div>
    </div>
  `);
}

function renderWork3Showcase() {
  const track = document.querySelector("[data-work3-track]");
  const dots = document.querySelector("[data-work3-dots]");
  if (!track || !dots) return;

  renderWork3Sidebar();
  track.replaceChildren();
  dots.replaceChildren();

  work3Modules.forEach((item, index) => {
    const card = document.createElement("article");
    const ratioClass = item.image.includes("/3.3.") ? "work3-card--portrait" : "work3-card--landscape";
    card.className = `work3-card ${ratioClass}`;
    card.dataset.index = String(index);
    card.dataset.image = item.image;
    card.dataset.fullImg = item.image;
    card.dataset.title = `${item.number} ${item.title}`;
    card.setAttribute("data-work3-full", item.image);
    card.setAttribute("data-work3-title", `${item.number} ${item.title}`);
    card.setAttribute("aria-label", `${item.number} ${item.title}`);
    card.setAttribute("role", "button");
    card.tabIndex = 0;

    const imageWrap = document.createElement("figure");
    imageWrap.className = "work3-card__image";

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.title;
    image.loading = "eager";
    image.decoding = "async";

    imageWrap.append(image);

    const hint = document.createElement("span");
    hint.className = "work3-card__hint";
    hint.textContent = "点击查看完整图片";

    card.append(imageWrap, hint);
    track.append(card);

    const dot = document.createElement("button");
    dot.className = "work3-dot";
    dot.type = "button";
    dot.dataset.index = String(index);
    dot.setAttribute("aria-label", `查看模块 ${item.number}`);
    dots.append(dot);
  });
}

function initWork3Slider() {
  const track = document.querySelector("[data-work3-track]");
  const cards = Array.from(document.querySelectorAll(".work3-card"));
  const dots = Array.from(document.querySelectorAll(".work3-dot"));
  if (!track || !cards.length) return;

  let activeIndex = 0;
  let isDragging = false;
  let startX = 0;
  let startScroll = 0;
  let scrollTimer = null;
  let ticking = false;

  const getStep = () => {
    if (cards.length < 2) return cards[0]?.offsetWidth || 1;
    return cards[1].offsetLeft - cards[0].offsetLeft;
  };

  const scrollToIndex = (index) => {
    const nextIndex = Math.max(0, Math.min(cards.length - 1, index));
    track.scrollTo({
      left: cards[nextIndex]?.offsetLeft || 0,
      behavior: "smooth"
    });
  };

  const scrollByPage = (direction) => {
    track.scrollBy({
      left: direction * Math.round(track.clientWidth * 0.75),
      behavior: "smooth"
    });
  };

  const requestActiveUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateActive();
      ticking = false;
    });
  };

  const updateActive = () => {
    const step = getStep();
    activeIndex = Math.max(0, Math.min(cards.length - 1, Math.round(track.scrollLeft / step)));
    cards.forEach((card, index) => card.classList.toggle("is-active", index === activeIndex));
    dots.forEach((dot, index) => dot.classList.toggle("is-active", index === activeIndex));
  };

  track.addEventListener("wheel", (event) => {
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    event.preventDefault();
    event.stopPropagation();
    track.scrollBy({ left: event.deltaY * 1.05, behavior: "auto" });
  }, { passive: false });

  track.addEventListener("pointerdown", (event) => {
    isDragging = true;
    startX = event.clientX;
    startScroll = track.scrollLeft;
    track.classList.add("is-dragging");
    track.setPointerCapture?.(event.pointerId);
  });

  track.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    event.preventDefault();
    track.scrollLeft = startScroll - (event.clientX - startX);
  });

  const endDrag = (event) => {
    if (!isDragging) return;
    isDragging = false;
    track.classList.remove("is-dragging");
    track.releasePointerCapture?.(event.pointerId);
  };

  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);
  track.addEventListener("pointerleave", endDrag);

  track.addEventListener("scroll", () => {
    requestActiveUpdate();
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(updateActive, 110);
  }, { passive: true });

  document.querySelectorAll("[data-work3-prev], [data-work3-sidebar-prev]").forEach((button) => {
    button.addEventListener("click", () => scrollByPage(-1));
  });

  document.querySelectorAll("[data-work3-next], [data-work3-sidebar-next]").forEach((button) => {
    button.addEventListener("click", () => scrollByPage(1));
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => scrollToIndex(index));
  });

  document.addEventListener("keydown", (event) => {
    if (!document.body.classList.contains("work3-project-page")) return;
    if (event.key === "ArrowLeft") scrollToIndex(activeIndex - 1);
    if (event.key === "ArrowRight") scrollToIndex(activeIndex + 1);
  });

  updateActive();
}

function renderWork4Sidebar() {
  const sidebar = document.querySelector(".project-intro");
  const heading = document.querySelector("[data-project-heading]");
  const description = document.querySelector("[data-project-description]");
  const projectInfo = document.querySelector(".project-info");
  if (!sidebar || !heading || !description || !projectInfo) return;

  sidebar.querySelector(".work4-role")?.remove();
  sidebar.querySelector(".work4-label")?.remove();
  sidebar.querySelector(".work4-tags")?.remove();
  sidebar.querySelector(".work3-role")?.remove();
  sidebar.querySelector(".work3-label")?.remove();
  sidebar.querySelector(".work3-sidebar-extra")?.remove();

  heading.insertAdjacentHTML("afterend", `<p class="work4-role">Relief & Public Art</p>`);
  description.insertAdjacentHTML("beforebegin", `<h2 class="work4-label">项目介绍</h2>`);
  projectInfo.insertAdjacentHTML("beforebegin", `<h2 class="work4-label">项目信息</h2>`);
  projectInfo.insertAdjacentHTML("afterend", `
    <div class="work4-tags" aria-label="项目标签">
      <span>浮雕语言</span>
      <span>公共艺术</span>
      <span>材料肌理</span>
      <span>空间叙事</span>
      <span>光影层次</span>
    </div>
  `);
}

function renderWork4Gallery() {
  const track = document.querySelector("[data-work4-track]");
  const dots = document.querySelector("[data-work4-dots]");
  if (!track || !dots) return;

  track.replaceChildren();
  dots.replaceChildren();

  work4Gallery.forEach((item, index) => {
    const number = String(index + 1).padStart(2, "0");
    const card = document.createElement("figure");
    card.className = "work4-card work4-gallery-card";
    card.dataset.work4Index = String(index);
    card.dataset.work4Full = item.image;
    card.dataset.work4Title = item.title;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${number} ${item.title}`);
    card.tabIndex = 0;

    const imageWrap = document.createElement("span");
    imageWrap.className = "work4-card__image";

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.title;
    image.loading = "lazy";
    image.decoding = "async";

    const caption = document.createElement("figcaption");
    caption.className = "work4-card__caption";

    const indexText = document.createElement("span");
    indexText.textContent = number;

    const title = document.createElement("strong");
    title.textContent = item.title;

    imageWrap.append(image);
    caption.append(indexText, title);
    card.append(imageWrap, caption);
    track.append(card);

    const dot = document.createElement("button");
    dot.className = "work4-dot";
    dot.type = "button";
    dot.dataset.work4Dot = String(index);
    dot.setAttribute("aria-label", `查看 ${item.title}`);
    dots.append(dot);
  });
}

function initWork4Gallery() {
  const gallery = document.querySelector("[data-work4-gallery]");
  const track = document.querySelector("[data-work4-track]");
  const prev = document.querySelector("[data-work4-prev]");
  const next = document.querySelector("[data-work4-next]");
  if (!gallery || !track || gallery.dataset.bound === "true") return;

  gallery.dataset.bound = "true";

  let activeIndex = 0;
  let isDragging = false;
  let startX = 0;
  let startScroll = 0;
  let suppressClick = false;
  let ticking = false;
  let pressedCard = null;
  let lastPreviewOpenAt = 0;

  const getCards = () => Array.from(track.querySelectorAll(".work4-card"));
  const getDots = () => Array.from(gallery.querySelectorAll(".work4-dot"));

  const scrollToIndex = (index) => {
    const cards = getCards();
    if (!cards.length) return;

    const nextIndex = Math.max(0, Math.min(cards.length - 1, index));
    const card = cards[nextIndex];
    activeIndex = nextIndex;
    track.scrollTo({
      left: card.offsetLeft - ((track.clientWidth - card.offsetWidth) / 2),
      behavior: "smooth"
    });
    updateWork4Active();
  };

  const updateWork4Active = () => {
    const cards = getCards();
    const dots = getDots();
    if (!cards.length) return;

    const center = track.scrollLeft + (track.clientWidth / 2);
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + (card.offsetWidth / 2);
      const distance = Math.abs(center - cardCenter);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    activeIndex = nearestIndex;
    cards.forEach((card, index) => card.classList.toggle("is-active", index === activeIndex));
    dots.forEach((dot, index) => dot.classList.toggle("is-active", index === activeIndex));
  };

  const requestActiveUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateWork4Active();
      ticking = false;
    });
  };

  const openCardPreview = (event, card) => {
    if (!card) return;

    const imgSrc = card.getAttribute("data-work4-full");
    const title = card.getAttribute("data-work4-title") || card.querySelector("img")?.alt || "";
    if (!imgSrc) return;

    const now = Date.now();
    if (now - lastPreviewOpenAt < 220) return;
    lastPreviewOpenAt = now;

    event?.preventDefault();
    event?.stopPropagation();

    card.classList.add("is-pressing");
    window.setTimeout(() => card.classList.remove("is-pressing"), 180);
    console.log("WORK4 CLICK:", imgSrc);
    openWork4PreviewModal(imgSrc, title);
  };

  const bindWork4CardClicks = () => {
    getCards().forEach((card) => {
      if (card.dataset.work4ClickBound === "true") return;

      card.dataset.work4ClickBound = "true";
      let mouseStartX = 0;
      let mouseStartY = 0;

      card.addEventListener("mousedown", (event) => {
        mouseStartX = event.clientX;
        mouseStartY = event.clientY;
      }, true);

      card.addEventListener("mouseup", (event) => {
        const moved = Math.hypot(event.clientX - mouseStartX, event.clientY - mouseStartY);
        if (moved >= 8 || suppressClick) return;
        openCardPreview(event, card);
      }, true);

      card.addEventListener("click", (event) => {
        if (suppressClick) return;
        openCardPreview(event, card);
      }, true);

      card.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        openCardPreview(event, card);
      });
    });
  };

  track.addEventListener("wheel", (event) => {
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    event.preventDefault();
    event.stopPropagation();
    track.scrollBy({
      left: event.deltaY * 1.05,
      behavior: "auto"
    });
  }, { passive: false });

  track.addEventListener("pointerdown", (event) => {
    isDragging = true;
    startX = event.clientX;
    startScroll = track.scrollLeft;
    suppressClick = false;
    pressedCard = event.target.closest("[data-work4-full]");
    track.classList.add("is-dragging");
    track.setPointerCapture?.(event.pointerId);
  });

  track.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    const moved = event.clientX - startX;
    if (Math.abs(moved) > 8) suppressClick = true;
    event.preventDefault();
    track.scrollLeft = startScroll - moved;
  });

  const endDrag = (event) => {
    if (!isDragging) return;
    const moved = Math.abs(event.clientX - startX);
    const cardToOpen = pressedCard;

    isDragging = false;
    pressedCard = null;
    track.classList.remove("is-dragging");
    track.releasePointerCapture?.(event.pointerId);

    if (cardToOpen && moved < 8 && !suppressClick) {
      openCardPreview(event, cardToOpen);
      return;
    }

    if (suppressClick) {
      window.setTimeout(() => {
        suppressClick = false;
      }, 180);
    }
  };

  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);
  track.addEventListener("pointerleave", endDrag);

  track.addEventListener("click", (event) => {
    const card = event.target.closest("[data-work4-full]");
    if (!card) return;

    if (suppressClick) return;
    openCardPreview(event, card);
  });

  track.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest("[data-work4-full]");
    if (!card) return;

    openCardPreview(event, card);
  });

  track.addEventListener("scroll", requestActiveUpdate, { passive: true });
  prev?.addEventListener("click", () => scrollToIndex(activeIndex - 1));
  next?.addEventListener("click", () => scrollToIndex(activeIndex + 1));

  gallery.addEventListener("click", (event) => {
    const dot = event.target.closest("[data-work4-dot]");
    if (!dot) return;
    scrollToIndex(Number(dot.dataset.work4Dot || 0));
  });

  document.addEventListener("keydown", (event) => {
    if (!document.body.classList.contains("work4-project-page")) return;
    if (event.key === "ArrowLeft") scrollToIndex(activeIndex - 1);
    if (event.key === "ArrowRight") scrollToIndex(activeIndex + 1);
    if (event.key === "Escape") closeWork4PreviewModal();
  });

  bindWork4CardClicks();
  window.setTimeout(() => scrollToIndex(0), 60);
}

function openWork4Lightbox(src, title) {
  openWork4PreviewModal(src, title);
}

function closeWork4Lightbox() {
  closeWork4PreviewModal();
}

function openWork4PreviewModal(src, title) {
  if (!src) return;

  let modal = document.querySelector(".work4-preview-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.className = "work4-preview-modal";
    modal.innerHTML = `
      <div class="work4-preview-backdrop"></div>
      <div class="work4-preview-panel" role="dialog" aria-modal="true" aria-label="浮雕与公共艺术创作完整图片预览">
        <button class="work4-preview-close" type="button" aria-label="关闭完整图片">×</button>
        <img class="work4-preview-img" src="" alt="">
        <div class="work4-preview-title"></div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener("click", (event) => {
      if (event.target.classList.contains("work4-preview-backdrop") || event.target.closest(".work4-preview-close")) {
        closeWork4PreviewModal();
      }
    });
  }

  const image = modal.querySelector(".work4-preview-img");
  const caption = modal.querySelector(".work4-preview-title");
  if (image) {
    image.src = src;
    image.alt = title || "浮雕与公共艺术创作";
  }
  if (caption) caption.textContent = title || "";

  modal.classList.add("is-open");
  document.body.classList.add("work4-modal-open");
}

function closeWork4PreviewModal() {
  const modal = document.querySelector(".work4-preview-modal");
  if (!modal) return;

  modal.classList.remove("is-open");
  document.body.classList.remove("work4-modal-open");
}

function renderWork5Sidebar() {
  const sidebar = document.querySelector(".project-intro");
  const heading = document.querySelector("[data-project-heading]");
  const description = document.querySelector("[data-project-description]");
  const projectInfo = document.querySelector(".project-info");
  if (!sidebar || !heading || !description || !projectInfo) return;

  sidebar.querySelector(".work5-role")?.remove();
  sidebar.querySelector(".work5-label")?.remove();
  sidebar.querySelector(".work3-role")?.remove();
  sidebar.querySelector(".work3-label")?.remove();
  sidebar.querySelector(".work3-sidebar-extra")?.remove();
  sidebar.querySelector(".work4-role")?.remove();
  sidebar.querySelector(".work4-label")?.remove();
  sidebar.querySelector(".work4-tags")?.remove();

  heading.insertAdjacentHTML("afterend", `<p class="work5-role">SCREEN PRINTING SERIES</p>`);
  description.insertAdjacentHTML("beforebegin", `<h2 class="work5-label">项目介绍</h2>`);
  projectInfo.insertAdjacentHTML("beforebegin", `<h2 class="work5-label">项目信息</h2>`);
}

function renderWork5Gallery() {
  const track = document.querySelector("[data-work5-track]");
  const dots = document.querySelector("[data-work5-dots]");
  if (!track || !dots) return;

  track.replaceChildren();
  dots.replaceChildren();

  work5Gallery.forEach((item, index) => {
    const number = String(index + 1).padStart(2, "0");
    const card = document.createElement("figure");
    card.className = "work5-card work5-gallery-card";
    card.dataset.work5Index = String(index);
    card.dataset.work5Full = item.image;
    card.dataset.work5Title = item.title;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${number} ${item.title}`);
    card.tabIndex = 0;

    const imageWrap = document.createElement("span");
    imageWrap.className = "work5-card__image";

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.title;
    image.loading = "lazy";
    image.decoding = "async";

    const caption = document.createElement("figcaption");
    caption.className = "work5-card__caption";

    const indexText = document.createElement("span");
    indexText.textContent = number;

    const title = document.createElement("strong");
    title.textContent = item.title;

    imageWrap.append(image);
    caption.append(indexText, title);
    card.append(imageWrap, caption);
    track.append(card);

    const dot = document.createElement("button");
    dot.className = "work5-dot";
    dot.type = "button";
    dot.dataset.work5Dot = String(index);
    dot.setAttribute("aria-label", `查看 ${item.title}`);
    dots.append(dot);
  });
}

function initWork5Gallery() {
  const gallery = document.querySelector("[data-work5-gallery]");
  const track = document.querySelector("[data-work5-track]");
  const prev = document.querySelector("[data-work5-prev]");
  const next = document.querySelector("[data-work5-next]");
  if (!gallery || !track || gallery.dataset.bound === "true") return;

  gallery.dataset.bound = "true";

  let activeIndex = 0;
  let isDragging = false;
  let startX = 0;
  let startScroll = 0;
  let suppressClick = false;
  let ticking = false;
  let pressedCard = null;
  let lastPreviewOpenAt = 0;

  const getCards = () => Array.from(track.querySelectorAll(".work5-card"));
  const getDots = () => Array.from(gallery.querySelectorAll(".work5-dot"));

  const updateActive = () => {
    const cards = getCards();
    const dots = getDots();
    if (!cards.length) return;

    const center = track.scrollLeft + (track.clientWidth / 2);
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + (card.offsetWidth / 2);
      const distance = Math.abs(center - cardCenter);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    activeIndex = nearestIndex;
    cards.forEach((card, index) => card.classList.toggle("is-active", index === activeIndex));
    dots.forEach((dot, index) => dot.classList.toggle("is-active", index === activeIndex));
  };

  const requestActiveUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateActive();
      ticking = false;
    });
  };

  const scrollToIndex = (index) => {
    const cards = getCards();
    if (!cards.length) return;

    const nextIndex = Math.max(0, Math.min(cards.length - 1, index));
    const card = cards[nextIndex];
    activeIndex = nextIndex;
    track.scrollTo({
      left: card.offsetLeft - ((track.clientWidth - card.offsetWidth) / 2),
      behavior: "smooth"
    });
    updateActive();
  };

  const openCardPreview = (event, card) => {
    if (!card) return;

    const imgSrc = card.getAttribute("data-work5-full");
    const title = card.getAttribute("data-work5-title") || card.querySelector("img")?.alt || "";
    if (!imgSrc) return;

    const now = Date.now();
    if (now - lastPreviewOpenAt < 220) return;
    lastPreviewOpenAt = now;

    event?.preventDefault();
    event?.stopPropagation();

    card.classList.add("is-pressing");
    window.setTimeout(() => card.classList.remove("is-pressing"), 180);
    console.log("WORK5 CLICK:", imgSrc);
    openWork5PreviewModal(imgSrc, title);
  };

  const bindCardClicks = () => {
    getCards().forEach((card) => {
      if (card.dataset.work5ClickBound === "true") return;

      card.dataset.work5ClickBound = "true";
      let mouseStartX = 0;
      let mouseStartY = 0;

      card.addEventListener("mousedown", (event) => {
        mouseStartX = event.clientX;
        mouseStartY = event.clientY;
      }, true);

      card.addEventListener("mouseup", (event) => {
        const moved = Math.hypot(event.clientX - mouseStartX, event.clientY - mouseStartY);
        if (moved >= 8 || suppressClick) return;
        openCardPreview(event, card);
      }, true);

      card.addEventListener("click", (event) => {
        if (suppressClick) return;
        openCardPreview(event, card);
      }, true);

      card.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        openCardPreview(event, card);
      });
    });
  };

  track.addEventListener("wheel", (event) => {
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    event.preventDefault();
    event.stopPropagation();
    track.scrollBy({
      left: event.deltaY * 1.05,
      behavior: "auto"
    });
  }, { passive: false });

  track.addEventListener("pointerdown", (event) => {
    isDragging = true;
    startX = event.clientX;
    startScroll = track.scrollLeft;
    suppressClick = false;
    pressedCard = event.target.closest("[data-work5-full]");
    track.classList.add("is-dragging");
    track.setPointerCapture?.(event.pointerId);
  });

  track.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    const moved = event.clientX - startX;
    if (Math.abs(moved) > 8) suppressClick = true;
    event.preventDefault();
    track.scrollLeft = startScroll - moved;
  });

  const endDrag = (event) => {
    if (!isDragging) return;
    const moved = Math.abs(event.clientX - startX);
    const cardToOpen = pressedCard;

    isDragging = false;
    pressedCard = null;
    track.classList.remove("is-dragging");
    track.releasePointerCapture?.(event.pointerId);

    if (cardToOpen && moved < 8 && !suppressClick) {
      openCardPreview(event, cardToOpen);
      return;
    }

    if (suppressClick) {
      window.setTimeout(() => {
        suppressClick = false;
      }, 180);
    }
  };

  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);
  track.addEventListener("pointerleave", endDrag);
  track.addEventListener("scroll", requestActiveUpdate, { passive: true });

  prev?.addEventListener("click", () => scrollToIndex(activeIndex - 1));
  next?.addEventListener("click", () => scrollToIndex(activeIndex + 1));

  gallery.addEventListener("click", (event) => {
    const dot = event.target.closest("[data-work5-dot]");
    if (!dot) return;
    scrollToIndex(Number(dot.dataset.work5Dot || 0));
  });

  document.addEventListener("keydown", (event) => {
    if (!document.body.classList.contains("work5-project-page")) return;
    if (event.key === "ArrowLeft") scrollToIndex(activeIndex - 1);
    if (event.key === "ArrowRight") scrollToIndex(activeIndex + 1);
    if (event.key === "Escape") closeWork5PreviewModal();
  });

  bindCardClicks();
  window.setTimeout(() => scrollToIndex(0), 60);
}

function openWork5PreviewModal(src, title) {
  if (!src) return;

  let modal = document.querySelector(".work5-preview-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.className = "work5-preview-modal";
    modal.innerHTML = `
      <div class="work5-preview-backdrop"></div>
      <div class="work5-preview-panel" role="dialog" aria-modal="true" aria-label="丝网版画完整图片预览">
        <button class="work5-preview-close" type="button" aria-label="关闭完整图片">×</button>
        <img class="work5-preview-img" src="" alt="">
        <div class="work5-preview-title"></div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener("click", (event) => {
      if (event.target.classList.contains("work5-preview-backdrop") || event.target.closest(".work5-preview-close")) {
        closeWork5PreviewModal();
      }
    });
  }

  const image = modal.querySelector(".work5-preview-img");
  const caption = modal.querySelector(".work5-preview-title");
  if (image) {
    image.src = src;
    image.alt = title || "丝网版画系列创作";
  }
  if (caption) caption.textContent = title || "";

  modal.classList.add("is-open");
  document.body.classList.add("work5-modal-open");
}

function closeWork5PreviewModal() {
  const modal = document.querySelector(".work5-preview-modal");
  if (!modal) return;

  modal.classList.remove("is-open");
  document.body.classList.remove("work5-modal-open");
}

function renderWork6Sidebar() {
  const sidebar = document.querySelector(".project-intro");
  const heading = document.querySelector("[data-project-heading]");
  const description = document.querySelector("[data-project-description]");
  const projectInfo = document.querySelector(".project-info");
  if (!sidebar || !heading || !description || !projectInfo) return;

  sidebar.querySelector(".work6-role")?.remove();
  sidebar.querySelector(".work6-label")?.remove();
  sidebar.querySelector(".work3-role")?.remove();
  sidebar.querySelector(".work3-label")?.remove();
  sidebar.querySelector(".work3-sidebar-extra")?.remove();
  sidebar.querySelector(".work4-role")?.remove();
  sidebar.querySelector(".work4-label")?.remove();
  sidebar.querySelector(".work4-tags")?.remove();
  sidebar.querySelector(".work5-role")?.remove();
  sidebar.querySelector(".work5-label")?.remove();

  heading.insertAdjacentHTML("afterend", `<p class="work6-role">FIBER ART SERIES</p>`);
  description.insertAdjacentHTML("beforebegin", `<h2 class="work6-label">项目介绍</h2>`);
  projectInfo.insertAdjacentHTML("beforebegin", `<h2 class="work6-label">项目信息</h2>`);
}

function renderWork6Gallery() {
  const track = document.querySelector("[data-work6-track]");
  const dots = document.querySelector("[data-work6-dots]");
  if (!track || !dots) return;

  track.replaceChildren();
  dots.replaceChildren();

  work6Gallery.forEach((item, index) => {
    const number = String(index + 1).padStart(2, "0");
    const card = document.createElement("figure");
    card.className = "work6-card work6-gallery-card";
    card.dataset.work6Index = String(index);
    card.dataset.work6Full = item.image;
    card.dataset.work6Title = item.title;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${number} ${item.title}`);
    card.tabIndex = 0;

    const imageWrap = document.createElement("span");
    imageWrap.className = "work6-card__image";

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.title;
    image.loading = "lazy";
    image.decoding = "async";

    const caption = document.createElement("figcaption");
    caption.className = "work6-card__caption";

    const indexText = document.createElement("span");
    indexText.textContent = number;

    const title = document.createElement("strong");
    title.textContent = item.title;

    imageWrap.append(image);
    caption.append(indexText, title);
    card.append(imageWrap, caption);
    track.append(card);

    const dot = document.createElement("button");
    dot.className = "work6-dot";
    dot.type = "button";
    dot.dataset.work6Dot = String(index);
    dot.setAttribute("aria-label", `查看 ${item.title}`);
    dots.append(dot);
  });
}

function initWork6Gallery() {
  const gallery = document.querySelector("[data-work6-gallery]");
  const track = document.querySelector("[data-work6-track]");
  const prev = document.querySelector("[data-work6-prev]");
  const next = document.querySelector("[data-work6-next]");
  if (!gallery || !track || gallery.dataset.bound === "true") return;

  gallery.dataset.bound = "true";

  let activeIndex = 0;
  let isDragging = false;
  let startX = 0;
  let startScroll = 0;
  let suppressClick = false;
  let ticking = false;
  let pressedCard = null;
  let lastPreviewOpenAt = 0;

  const getCards = () => Array.from(track.querySelectorAll(".work6-card"));
  const getDots = () => Array.from(gallery.querySelectorAll(".work6-dot"));

  const updateActive = () => {
    const cards = getCards();
    const dots = getDots();
    if (!cards.length) return;

    const center = track.scrollLeft + (track.clientWidth / 2);
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + (card.offsetWidth / 2);
      const distance = Math.abs(center - cardCenter);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    activeIndex = nearestIndex;
    cards.forEach((card, index) => card.classList.toggle("is-active", index === activeIndex));
    dots.forEach((dot, index) => dot.classList.toggle("is-active", index === activeIndex));
  };

  const requestActiveUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateActive();
      ticking = false;
    });
  };

  const scrollToIndex = (index) => {
    const cards = getCards();
    if (!cards.length) return;

    const nextIndex = Math.max(0, Math.min(cards.length - 1, index));
    const card = cards[nextIndex];
    activeIndex = nextIndex;
    track.scrollTo({
      left: card.offsetLeft - ((track.clientWidth - card.offsetWidth) / 2),
      behavior: "smooth"
    });
    updateActive();
  };

  const openCardPreview = (event, card) => {
    if (!card) return;

    const imgSrc = card.getAttribute("data-work6-full");
    const title = card.getAttribute("data-work6-title") || card.querySelector("img")?.alt || "";
    if (!imgSrc) return;

    const now = Date.now();
    if (now - lastPreviewOpenAt < 220) return;
    lastPreviewOpenAt = now;

    event?.preventDefault();
    event?.stopPropagation();

    card.classList.add("is-pressing");
    window.setTimeout(() => card.classList.remove("is-pressing"), 180);
    console.log("WORK6 CLICK:", imgSrc);
    openWork6PreviewModal(imgSrc, title);
  };

  const bindCardClicks = () => {
    getCards().forEach((card) => {
      if (card.dataset.work6ClickBound === "true") return;

      card.dataset.work6ClickBound = "true";
      let mouseStartX = 0;
      let mouseStartY = 0;

      card.addEventListener("mousedown", (event) => {
        mouseStartX = event.clientX;
        mouseStartY = event.clientY;
      }, true);

      card.addEventListener("mouseup", (event) => {
        const moved = Math.hypot(event.clientX - mouseStartX, event.clientY - mouseStartY);
        if (moved >= 8 || suppressClick) return;
        openCardPreview(event, card);
      }, true);

      card.addEventListener("click", (event) => {
        if (suppressClick) return;
        openCardPreview(event, card);
      }, true);

      card.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        openCardPreview(event, card);
      });
    });
  };

  track.addEventListener("wheel", (event) => {
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    event.preventDefault();
    event.stopPropagation();
    track.scrollBy({
      left: event.deltaY * 1.05,
      behavior: "auto"
    });
  }, { passive: false });

  track.addEventListener("pointerdown", (event) => {
    isDragging = true;
    startX = event.clientX;
    startScroll = track.scrollLeft;
    suppressClick = false;
    pressedCard = event.target.closest("[data-work6-full]");
    track.classList.add("is-dragging");
    track.setPointerCapture?.(event.pointerId);
  });

  track.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    const moved = event.clientX - startX;
    if (Math.abs(moved) > 8) suppressClick = true;
    event.preventDefault();
    track.scrollLeft = startScroll - moved;
  });

  const endDrag = (event) => {
    if (!isDragging) return;
    const moved = Math.abs(event.clientX - startX);
    const cardToOpen = pressedCard;

    isDragging = false;
    pressedCard = null;
    track.classList.remove("is-dragging");
    track.releasePointerCapture?.(event.pointerId);

    if (cardToOpen && moved < 8 && !suppressClick) {
      openCardPreview(event, cardToOpen);
      return;
    }

    if (suppressClick) {
      window.setTimeout(() => {
        suppressClick = false;
      }, 180);
    }
  };

  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);
  track.addEventListener("pointerleave", endDrag);
  track.addEventListener("scroll", requestActiveUpdate, { passive: true });

  prev?.addEventListener("click", () => scrollToIndex(activeIndex - 1));
  next?.addEventListener("click", () => scrollToIndex(activeIndex + 1));

  gallery.addEventListener("click", (event) => {
    const dot = event.target.closest("[data-work6-dot]");
    if (!dot) return;
    scrollToIndex(Number(dot.dataset.work6Dot || 0));
  });

  document.addEventListener("keydown", (event) => {
    if (!document.body.classList.contains("work6-project-page")) return;
    if (event.key === "ArrowLeft") scrollToIndex(activeIndex - 1);
    if (event.key === "ArrowRight") scrollToIndex(activeIndex + 1);
    if (event.key === "Escape") closeWork6PreviewModal();
  });

  bindCardClicks();
  window.setTimeout(() => scrollToIndex(0), 60);
}

function openWork6PreviewModal(src, title) {
  if (!src) return;

  let modal = document.querySelector(".work6-preview-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.className = "work6-preview-modal";
    modal.innerHTML = `
      <div class="work6-preview-backdrop"></div>
      <div class="work6-preview-panel" role="dialog" aria-modal="true" aria-label="纤维艺术完整图片预览">
        <button class="work6-preview-close" type="button" aria-label="关闭完整图片">×</button>
        <img class="work6-preview-img" src="" alt="">
        <div class="work6-preview-title"></div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener("click", (event) => {
      if (event.target.classList.contains("work6-preview-backdrop") || event.target.closest(".work6-preview-close")) {
        closeWork6PreviewModal();
      }
    });
  }

  const image = modal.querySelector(".work6-preview-img");
  const caption = modal.querySelector(".work6-preview-title");
  if (image) {
    image.src = src;
    image.alt = title || "纤维艺术创作";
  }
  if (caption) caption.textContent = title || "";

  modal.classList.add("is-open");
  document.body.classList.add("work6-modal-open");
}

function closeWork6PreviewModal() {
  const modal = document.querySelector(".work6-preview-modal");
  if (!modal) return;

  modal.classList.remove("is-open");
  document.body.classList.remove("work6-modal-open");
}

function initWork3Lightbox() {
  const lightbox = document.querySelector("[data-work3-lightbox]");
  const image = document.querySelector("[data-work3-lightbox-img]");
  const title = document.querySelector("[data-work3-lightbox-title]");
  if (!lightbox || !image || lightbox.dataset.bound === "true") return;

  lightbox.dataset.bound = "true";
  console.log("WORK3 POPUP INIT");

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("work3-modal-open");
    image.removeAttribute("src");
  };

  const openWork3Preview = (src, label = "完整图片") => {
    if (!src) return;
    console.log(`WORK3 CARD CLICK: ${src.split("/").pop()}`);

    image.src = src;
    image.alt = label;
    title.textContent = label;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("work3-modal-open");
  };

  document.addEventListener("click", (event) => {
    if (!document.body.classList.contains("work3-project-page")) return;

    if (event.target.closest("[data-work3-lightbox-close]")) {
      closeLightbox();
      return;
    }

    const card = event.target.closest("[data-full-img]");
    if (!card) return;
    event.preventDefault();

    card.classList.add("is-pressing");
    window.setTimeout(() => card.classList.remove("is-pressing"), 180);
    openWork3Preview(card.dataset.fullImg, card.dataset.title || card.querySelector("img")?.alt);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
      return;
    }

    if (!document.body.classList.contains("work3-project-page")) return;
    if (event.key !== "Enter" && event.key !== " ") return;

    const card = document.activeElement?.closest?.("[data-full-img]");
    if (!card) return;
    event.preventDefault();
    openWork3Preview(card.dataset.fullImg, card.dataset.title || card.querySelector("img")?.alt);
  });
}

function initIpProjectInteractions() {
  const params = new URLSearchParams(window.location.search);
  const projectId = params.get("id");

  if (projectId !== "1") return;

  document.body.classList.add("ip-project-page");
  renderIpProjectCards();
  handleMissingImages();

  const tabs = document.querySelector("[data-ip-tabs]");
  const panels = document.querySelectorAll(".ip-tab-panel");

  tabs?.querySelectorAll(".ip-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.panel;
      if (!target) return;

      tabs.querySelectorAll(".ip-tab").forEach((item) => {
        item.classList.remove("active", "is-active");
      });
      tab.classList.add("active", "is-active");

      panels.forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.panel === target);
      });
    });
  });

  document.querySelectorAll(".ip-scroll-row").forEach((row) => {
    const track = row.querySelector(".ip-scroll-track");
    const prev = row.querySelector(".ip-scroll-btn.prev");
    const next = row.querySelector(".ip-scroll-btn.next");

    if (!track) return;

    prev?.addEventListener("click", () => {
      track.scrollBy({ left: -260, behavior: "smooth" });
    });

    next?.addEventListener("click", () => {
      track.scrollBy({ left: 260, behavior: "smooth" });
    });

    track.addEventListener("wheel", (event) => {
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        event.preventDefault();
        track.scrollBy({ left: event.deltaY, behavior: "auto" });
      }
    }, { passive: false });
  });

  initIpCardModal();
}

function renderIpProjectCards() {
  Object.entries(ipProjectData).forEach(([panelName, items]) => {
    const track = document.querySelector(`.ip-tab-panel[data-panel="${panelName}"] .ip-scroll-track`);
    if (!track) return;

    track.replaceChildren();

    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "ip-image-card ip-flip-card";
      card.dataset.img = item.image;
      card.dataset.title = item.title;
      card.dataset.subtitle = item.subtitle;
      card.dataset.desc = item.subtitle;

      const imageWrap = document.createElement("span");
      imageWrap.className = "ip-card-image";

      const image = document.createElement("img");
      image.src = item.image;
      image.alt = item.title;

      const title = document.createElement("strong");
      title.className = "ip-card-title";
      title.textContent = item.title;

      const subtitle = document.createElement("small");
      subtitle.className = "ip-card-subtitle";
      subtitle.textContent = item.subtitle;

      imageWrap.append(image);
      card.append(imageWrap, title, subtitle);
      track.append(card);
    });
  });
}

function initIpCardModal() {
  const modal = document.querySelector(".ip-card-modal");
  if (!modal) return;

  const closeButton = modal.querySelector(".ip-card-modal-close");
  const backdrop = modal.querySelector(".ip-card-modal-backdrop");
  const modalImg = modal.querySelector(".ip-card-modal-img");
  const modalTitle = modal.querySelector(".ip-card-modal-text h3");
  const modalDesc = modal.querySelector(".ip-card-modal-text p");

  const closeModal = () => {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("ip-modal-open");
  };

  const openModal = ({ img, title, desc }) => {
    if (modalImg) {
      modalImg.src = img;
      modalImg.alt = title;
    }
    if (modalTitle) modalTitle.textContent = title;
    if (modalDesc) modalDesc.textContent = desc;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("ip-modal-open");
  };

  document.querySelectorAll(".ip-flip-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (card.classList.contains("is-flipping")) return;

      card.classList.add("is-flipping");

      window.setTimeout(() => {
        card.classList.remove("is-flipping");

        const img = card.dataset.img || card.querySelector("img")?.getAttribute("src") || "";
        const title = card.dataset.title
          || card.querySelector(".ip-card-title")?.textContent
          || card.querySelector(".ip-mini-card-title")?.textContent
          || card.querySelector("strong")?.textContent
          || "作品详情";
        const desc = card.dataset.subtitle
          || card.dataset.desc
          || card.querySelector(".ip-card-subtitle")?.textContent
          || "IP 文创设计细节展示。";

        openModal({ img, title, desc });
      }, 520);
    });
  });

  closeButton?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", closeModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });
}

function initParallaxCards() {
  const cards = document.querySelectorAll(".detail-card");
  if (!cards.length) return;

  cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 16;
      card.style.setProperty("--px", `${x}px`);
      card.style.setProperty("--py", `${y}px`);
    });

    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--px", "0px");
      card.style.setProperty("--py", "0px");
    });
  });
}

function openWork3ImagePreview(imgSrc, title) {
  if (!imgSrc) return;

  let modal = document.querySelector(".work3-preview-modal");

  if (!modal) {
    modal = document.createElement("div");
    modal.className = "work3-preview-modal";
    modal.innerHTML = `
      <div class="work3-preview-backdrop"></div>
      <div class="work3-preview-content">
        <button class="work3-preview-close" type="button" aria-label="关闭完整图片">×</button>
        <div class="work3-preview-title"></div>
        <img class="work3-preview-img" src="" alt="">
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector(".work3-preview-close")?.addEventListener("click", closeWork3ImagePreview);
    modal.querySelector(".work3-preview-backdrop")?.addEventListener("click", closeWork3ImagePreview);

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeWork3ImagePreview();
    });
  }

  modal.querySelector(".work3-preview-img").src = imgSrc;
  modal.querySelector(".work3-preview-img").alt = title || "work3 full preview";
  modal.querySelector(".work3-preview-title").textContent = title || "";
  modal.classList.add("is-open");
  document.body.classList.add("work3-preview-lock");
}

function closeWork3ImagePreview() {
  const modal = document.querySelector(".work3-preview-modal");
  if (modal) modal.classList.remove("is-open");
  document.body.classList.remove("work3-preview-lock");
}

window.openWork3ImagePreview = openWork3ImagePreview;
window.closeWork3ImagePreview = closeWork3ImagePreview;

if (!window.__work3ClickPreviewBound) {
  window.__work3ClickPreviewBound = true;
  window.__work3PreviewInit = true;

  if (new URLSearchParams(window.location.search).get("id") === "3") {
    console.log("WORK3 POPUP INIT");
  }

  document.addEventListener("click", function (e) {
    const rectCard = Array.from(document.querySelectorAll("[data-work3-full]")).find((cardItem) => {
      const rect = cardItem.getBoundingClientRect();
      return e.clientX >= rect.left
        && e.clientX <= rect.right
        && e.clientY >= rect.top
        && e.clientY <= rect.bottom;
    });
    const pointedCard = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-work3-full]");
    const card = rectCard || pointedCard || e.target.closest("[data-work3-full]");
    if (!card) return;

    e.preventDefault();
    e.stopPropagation();

    const imgSrc = card.getAttribute("data-work3-full");
    const title = card.getAttribute("data-work3-title") || "";
    window.__work3PreviewLastClick = imgSrc;
    console.log("WORK3 CLICK", imgSrc);

    openWork3ImagePreview(imgSrc, title);
  }, true);
}
