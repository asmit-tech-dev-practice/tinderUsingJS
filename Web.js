const profiles = [
    {
        name: "Name3, 18",
        bio: "Favorite Word: ",
        image: ""
    },
    {
        name: "Name2, 18",
        bio: "Favorite Word:",
        image: "profile2.jpg"
    },
    {
        name: "Name3, 18",
        bio: "Favorite Word: ",

        image: "profile3.jpg"
    }
];

let currentIndex = 0;
const profileContainer = document.querySelector('.profile-container');

function createProfile(profile) {
    return `
        <div class="profile-card">
            <img src="${profile.image}" alt="Profile Picture" class="profile-img">
            <h1 class="name">${profile.name}</h1>
            <p class="bio">${profile.bio}</p>
            <div class="actions">
                <button class="nope-btn">Nope</button>
                <button class="like-btn">Like</button>
            </div>
        </div>
    `;
}

function loadProfile(index) {
    profileContainer.innerHTML = createProfile(profiles[index]);
    addEventListeners();
}

function addEventListeners() {
    const profileCard = document.querySelector('.profile-card');
    const nopeBtn = document.querySelector('.nope-btn');
    const likeBtn = document.querySelector('.like-btn');
    let isDragging = false;
    let startPos = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    let animationID;

    profileCard.addEventListener('mousedown', dragStart);
    profileCard.addEventListener('mouseup', dragEnd);
    profileCard.addEventListener('mousemove', drag);
    profileCard.addEventListener('touchstart', dragStart);
    profileCard.addEventListener('touchend', dragEnd);
    profileCard.addEventListener('touchmove', drag);

    nopeBtn.addEventListener('click', () => {
        swipe('left');
    });

    likeBtn.addEventListener('click', () => {
        swipe('right');
    });

    function dragStart(event) {
        isDragging = true;
        startPos = getPositionX(event);
        animationID = requestAnimationFrame(animation);
        profileContainer.style.cursor = 'grabbing';
    }

    function dragEnd() {
        isDragging = false;
        cancelAnimationFrame(animationID);
        profileContainer.style.cursor = 'grab';

        const movedBy = currentTranslate - prevTranslate;

        if (movedBy < -100) {
            swipe('left');
        } else if (movedBy > 100) {
            swipe('right');
        } else {
            setPositionByIndex();
        }
    }

    function drag(event) {
        if (isDragging) {
            const currentPosition = getPositionX(event);
            currentTranslate = prevTranslate + currentPosition - startPos;
            setTranslate(currentTranslate);
            profileContainer.style.backgroundColor = currentTranslate > 0 ? '#81c784' : '#e57373';
        }
    }

    function getPositionX(event) {
        return event.type.includes('mouse') ? event.pageX : event.touches[0].clientX;
    }

    function setTranslate(translate) {
        profileCard.style.transform = `translateX(${translate}px) rotate(${translate * 0.05}deg)`;
    }

    function setPositionByIndex() {
        currentTranslate = prevTranslate;
        setTranslate(currentTranslate);
        profileContainer.style.backgroundColor = '#121212';
    }

    function swipe(direction) {
        profileCard.classList.add(direction === 'left' ? 'swipe-left' : 'swipe-right');
        setTimeout(() => {
            profileCard.classList.remove('swipe-left', 'swipe-right');
            profileCard.style.transform = 'translateX(0) rotate(0)';
            profileContainer.style.backgroundColor = '#121212';
            prevTranslate = 0;
            currentTranslate = 0;
            currentIndex = (currentIndex + 1) % profiles.length;
            loadProfile(currentIndex);
        }, 500);
    }

    function animation() {
        setTranslate(currentTranslate);
        if (isDragging) requestAnimationFrame(animation);
    }
}

loadProfile(currentIndex);
