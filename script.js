// 1. 커스텀 커서 로직
const cursor = document.getElementById('custom-cursor');
const cursorText = document.getElementById('cursor-text');

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// 부드러운 커서 추적 (Lerp)
function animateCursor() {
    let dx = mouseX - cursorX;
    let dy = mouseY - cursorY;
    
    cursorX += dx * 0.15;
    cursorY += dy * 0.15;
    
    cursor.style.transform = `translate(${cursorX - (cursor.offsetWidth / 2)}px, ${cursorY - (cursor.offsetHeight / 2)}px)`;
    requestAnimationFrame(animateCursor);
}
animateCursor();

// 2. 호버 인터랙션
const navTriggers = document.querySelectorAll('.nav-trigger');
const projectTriggers = document.querySelectorAll('.project-trigger');

navTriggers.forEach(trigger => {
    trigger.addEventListener('mouseenter', () => {
        cursor.style.width = '30px';
        cursor.style.height = '30px';
    });
    trigger.addEventListener('mouseleave', () => {
        cursor.style.width = '12px';
        cursor.style.height = '12px';
    });
});

projectTriggers.forEach(trigger => {
    trigger.addEventListener('mouseenter', () => {
        cursor.classList.add('cursor-active');
        cursorText.style.display = 'block';
    });
    trigger.addEventListener('mouseleave', () => {
        cursor.classList.remove('cursor-active');
        cursorText.style.display = 'none';
    });
});

// 3. 스크롤 애니메이션 (IntersectionObserver)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const mask = entry.target.querySelector('.reveal-mask');
            if (mask) mask.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.project-item').forEach(item => {
    observer.observe(item);
});

// 4. 패럴랙스 스크롤 효과 및 네비게이션 애니메이션
const siteNav = document.querySelector('.site-nav');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const items = document.querySelectorAll('.parallax-item');
    
    items.forEach(item => {
        const speed = item.getAttribute('data-speed') || 0;
        const yPos = -(scrolled * speed / 20);
        item.style.transform = `translateY(${yPos}px)`;
    });

    // 히어로 섹션 페이드 아웃
    const hero = document.getElementById('hero');
    const opacity = 1 - (scrolled / 500);
    const scale = 1 - (scrolled / 2000);
    if (opacity >= 0) {
        hero.style.opacity = opacity;
        hero.style.transform = `scale(${scale})`;
    }

    // 네비게이션 떨어지는 효과
    if (siteNav) {
        if (scrolled > 100) {
            siteNav.classList.add('visible');
        } else {
            siteNav.classList.remove('visible');
        }
    }
});

// 5. 텍스트 위아래 순환 애니메이션
const textTrack = document.querySelector('.text-rotator-track');
let currentTextIndex = 0;
let textInterval;

function updateTextRotation() {
    if (!textTrack) return;
    
    const textItems = document.querySelectorAll('.text-item');
    if (textItems.length === 0) return;
    
    // 텍스트 트랙 이동 (각 텍스트 높이 - 모바일: 348px, 데스크톱: 530px)
    const isDesktop = window.innerWidth >= 1024;
    const textHeight = isDesktop ? 530 : 348;
    const textOffset = -currentTextIndex * textHeight;
    textTrack.style.transform = `translateY(${textOffset}px)`;
}

function nextText() {
    const textItems = document.querySelectorAll('.text-item');
    currentTextIndex = (currentTextIndex + 1) % textItems.length;
    updateTextRotation();
}

function resetTextInterval() {
    clearInterval(textInterval);
    textInterval = setInterval(nextText, 3000);
}

// 초기 실행
if (textTrack) {
    updateTextRotation();
    resetTextInterval();
    
    // 마우스 호버 시 일시 정지
    const textWrapper = document.querySelector('.text-rotator-wrapper');
    if (textWrapper) {
        textWrapper.addEventListener('mouseenter', () => {
            clearInterval(textInterval);
        });
        textWrapper.addEventListener('mouseleave', () => {
            resetTextInterval();
        });
    }
}

// 6. 다크모드 토글 기능
const darkModeToggle = document.getElementById('input');
const body = document.body;
const root = document.documentElement;

// 로컬 스토리지에서 다크모드 상태 불러오기
const savedDarkMode = localStorage.getItem('darkMode') === 'true';

// 초기 상태 설정
if (savedDarkMode) {
    darkModeToggle.checked = true;
    body.classList.add('dark');
    root.classList.add('dark');
} else {
    darkModeToggle.checked = false;
    body.classList.remove('dark');
    root.classList.remove('dark');
}

// 로고 이미지 교체 함수
function updateLogos(isDark) {
    const logos = document.querySelectorAll('img[src*="logoAX2.png"], img[src*="logoax2-white.png"]');
    logos.forEach(img => {
        const currentSrc = img.src;
        if (isDark) {
            // 다크모드: logoAX2.png를 logoax2-white.png로 변경
            if (currentSrc.includes('logoAX2.png')) {
                img.src = currentSrc.replace('logoAX2.png', 'logoax2-white.png');
            }
        } else {
            // 라이트모드: logoax2-white.png를 logoAX2.png로 변경
            if (currentSrc.includes('logoax2-white.png')) {
                img.src = currentSrc.replace('logoax2-white.png', 'logoAX2.png');
            }
        }
    });
}

// 초기 로고 설정
if (savedDarkMode) {
    updateLogos(true);
} else {
    updateLogos(false);
}

// 다크모드 토글 이벤트
darkModeToggle.addEventListener('change', (e) => {
    if (e.target.checked) {
        body.classList.add('dark');
        root.classList.add('dark');
        localStorage.setItem('darkMode', 'true');
        updateLogos(true);
    } else {
        body.classList.remove('dark');
        root.classList.remove('dark');
        localStorage.setItem('darkMode', 'false');
        updateLogos(false);
    }
});

// 7. 아코디언 기능
document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        const content = item.querySelector('.accordion-content');
        const isActive = item.classList.contains('active');
        
        // 모든 아코디언 닫기 (선택사항: 한 번에 하나만 열리게 하려면)
        // document.querySelectorAll('.accordion-item').forEach(otherItem => {
        //     if (otherItem !== item) {
        //         otherItem.classList.remove('active');
        //         const otherContent = otherItem.querySelector('.accordion-content');
        //         otherContent.style.maxHeight = null;
        //     }
        // });
        
        // 현재 항목 토글
        if (isActive) {
            item.classList.remove('active');
            content.style.maxHeight = null;
        } else {
            item.classList.add('active');
            content.style.maxHeight = content.scrollHeight + 'px';
        }
    });
});




