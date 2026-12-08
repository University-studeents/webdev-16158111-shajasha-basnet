/* =========================================
   COMMUNITY WELLBEING HUB — script.js
   Navigation, Donations, Volunteers and Forms
   ========================================= */

// MOBILE MENU

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

function closeMobileMenu() {
    document.getElementById('mobile-menu').classList.add('hidden');
}


// OPEN AND CLOSE MODALS

function openDonateModal() {
    const modal = document.getElementById('donate-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function openVolunteerModal() {
    const modal = document.getElementById('volunteer-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}
function openProgramModal(title, desc) {
    document.getElementById('program-modal-title').textContent = title;
    document.getElementById('program-modal-desc').textContent = desc;

    const modal = document.getElementById('program-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

let searchModalOpener = null;

function openSearchModal() {
    const modal = document.getElementById('search-modal');
    const input = document.getElementById('site-search-input');
    searchModalOpener = document.activeElement;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    input.value = '';
    renderSiteSearchResults();
    input.focus();
}

function closeModal(id) {
    const modal = document.getElementById(id);

    if (!modal) {
        return;
    }
    modal.classList.add('hidden');
    modal.classList.remove('flex');

    if (id === 'search-modal' && searchModalOpener?.isConnected) {
        searchModalOpener.focus();
    }
}

function getSiteSearchItems() {
    const excluded = '#search-modal, #donate-modal, #volunteer-modal, #program-modal';

    return Array.from(document.querySelectorAll('h1, h2, h3'))
        .filter(heading => !heading.closest(excluded) && !heading.closest('.hidden'))
        .map(heading => {
            const card = heading.closest('article, .help-card-3d, .glass-3d-card');
            const headingGroup = heading.tagName === 'H3'
                ? heading.parentElement?.parentElement
                : null;
            const target = card || headingGroup || heading.closest('section[id], footer[id]') || heading;

            return {
                title: heading.textContent.trim(),
                text: target.innerText.replace(/\s+/g, ' ').trim(),
                target
            };
        })
        .filter(item => item.title && item.text);
}

function renderSiteSearchResults() {
    const input = document.getElementById('site-search-input');
    const status = document.getElementById('site-search-status');
    const results = document.getElementById('site-search-results');

    if (!input || !status || !results) {
        return;
    }

    const query = input.value.trim().toLocaleLowerCase();
    results.replaceChildren();

    if (!query) {
        status.textContent = 'Type to see matching content.';
        return;
    }
    const terms = query.split(/\s+/);
    const matches = getSiteSearchItems()
        .map(item => {
            const title = item.title.toLocaleLowerCase();
            const text = item.text.toLocaleLowerCase();
            const score = terms.reduce((total, term) => {
                if (title.includes(term)) {
                    return total + 10;
                }
                return text.includes(term) ? total + 2 : total;
            }, title.includes(query) ? 20 : 0);

            return { ...item, score };
        })
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
        .slice(0, 8);

    status.textContent = matches.length
        ? `${matches.length} matching ${matches.length === 1 ? 'result' : 'results'}`
        : 'No matching content found. Try another search.';

    matches.forEach(item => {
        const button = document.createElement('button');
        const title = document.createElement('span');
        const excerpt = document.createElement('span');
button.type = 'button';
        button.className = 'block w-full rounded-xl p-3 text-left transition-colors hover:bg-blush focus-visible:outline focus-visible:outline-2 focus-visible:outline-forestGreen';
        title.className = 'block text-sm font-bold text-navyDeep';
        title.textContent = item.title;
        excerpt.className = 'mt-1 block text-xs text-gray-600';
        excerpt.textContent = item.text.length > 150
            ? `${item.text.slice(0, 147)}...`
            : item.text;

        button.append(title, excerpt);
        button.addEventListener('click', () => {
            closeModal('search-modal');
            item.target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
        results.appendChild(button);
    });
}

document.getElementById('site-search-input')?.addEventListener('input', renderSiteSearchResults);
document.getElementById('site-search-input')?.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        event.preventDefault();
        document.querySelector('#site-search-results button')?.click();
    }
});


// DONATION FREQUENCY

function setDonationFreq(type) {
    const onceBtn = document.getElementById('freq-once');
    const monthlyBtn = document.getElementById('freq-monthly');

    if (type === 'once') {
        onceBtn.className =
            'py-2 text-xs font-bold rounded-lg bg-white text-navyDeep shadow-xs cursor-pointer';

        monthlyBtn.className =
            'py-2 text-xs font-semibold rounded-lg text-gray-600 cursor-pointer';

    } else {
        monthlyBtn.className =
            'py-2 text-xs font-bold rounded-lg bg-white text-navyDeep shadow-xs cursor-pointer';

        onceBtn.className =
            'py-2 text-xs font-semibold rounded-lg text-gray-600 cursor-pointer';
    }
}


// SELECT DONATION AMOUNT

function selectAmount(val, btn) {
    document.getElementById('custom-amount').value = val;

    document.querySelectorAll('.amt-btn').forEach(button => {
        button.className =
            'amt-btn py-2.5 rounded-xl border border-gray-200 font-bold text-sm text-gray-800 hover:border-terracotta cursor-pointer';
    });

    btn.className =
        'amt-btn py-2.5 rounded-xl border-2 border-terracotta bg-blush/50 font-bold text-sm text-terracotta cursor-pointer';
}


// SUBMIT DONATION

function submitDonation(e) {
    e.preventDefault();

    const amount = document.getElementById('custom-amount').value;

    if (!amount || Number(amount) < 1) {
        showToast('Please enter a valid donation amount.');
        return;
    }

    closeModal('donate-modal');

    showToast(`Thank you for your £${amount} gift to Community Wellbeing Hub!`);
}


// SUBMIT VOLUNTEER FORM

function submitVolunteer(e) {
    e.preventDefault();

    closeModal('volunteer-modal');

    showToast('Welcome to the team! We will email you volunteer details shortly.');
}


// CONTACT FORM

function handleContactSubmit(e) {
    e.preventDefault();

    e.target.reset();

    const feedback = document.getElementById('contact-feedback');

    feedback.classList.remove('hidden');

    showToast('Message received! Thank you for contacting us.');
}


// SHARE COMMUNITY

function shareCommunity() {
    const communityEl = document.getElementById('community');

    communityEl.scrollIntoView({
        behavior: 'smooth'
    });

    showToast('Share Community Wellbeing Hub with neighbours and friends!');
}


// TOAST NOTIFICATION

let toastTimer;

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    toastMessage.textContent = message;

    toast.classList.remove('hidden');
    toast.classList.add('flex');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('flex');
    }, 3800);
}


// ACTIVE NAVIGATION ON SCROLL

const sections = [
    'home',
    'about',
    'community',
    'events',
    'volunteer',
    'contact'
];

window.addEventListener('scroll', () => {
    let current = 'home';

    const scrollPosition = window.scrollY + 140;

    sections.forEach(id => {
        const section = document.getElementById(id);

        if (section && section.offsetTop <= scrollPosition) {
            current = id;
        }
    });

    document.querySelectorAll('.nav-item').forEach(link => {
        link.classList.remove('nav-link-active');

        if (link.getAttribute('data-nav') === current) {
            link.classList.add('nav-link-active');
        }
    });
});


// CLOSE MODALS WHEN CLICKING OUTSIDE

document.querySelectorAll(
    '#search-modal, #donate-modal, #volunteer-modal, #program-modal'
).forEach(modal => {

    modal.addEventListener('click', event => {
        if (event.target === modal) {
            closeModal(modal.id);
        }
    });

});


// CLOSE MODALS USING ESCAPE KEY

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        document.querySelectorAll(
            '#search-modal, #donate-modal, #volunteer-modal, #program-modal'
        ).forEach(modal => {
            closeModal(modal.id);
        });
    }
});


// EVENT CALENDAR

const calendarEvents = {
    6: 'Youth Mentorship',
    14: 'Senior Companionship',
    21: 'Community Drive',
    28: 'Family Activity'
};

let calendarDate = new Date();

function renderEventCalendar() {
    const calendar = document.getElementById('event-calendar');
    const title = document.getElementById('calendar-title');

    if (!calendar || !title) {
        return;
    }

    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const mondayFirstOffset = (firstDay.getDay() + 6) % 7;
    const today = new Date();

    title.textContent = new Intl.DateTimeFormat('en', {
        month: 'long',
        year: 'numeric'
    }).format(calendarDate);

    calendar.replaceChildren();

    for (let i = 0; i < mondayFirstOffset; i++) {
        calendar.appendChild(document.createElement('div'));
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const cell = document.createElement('button');
        const eventName = calendarEvents[day];
        const isToday =
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear();

        cell.type = 'button';
        cell.className =
            'min-h-[48px] sm:min-h-[64px] rounded-lg border border-[#EADBD9] p-1 sm:p-2 text-left hover:border-terracotta hover:bg-blushLight transition-colors';
        cell.innerHTML =
            `<span class="block text-xs sm:text-sm font-bold ${isToday ? 'text-terracotta' : 'text-gray-700'}">${day}</span>` +
            (eventName
                ? `<span class="mt-1 block truncate rounded-md bg-forestGreen px-1 py-1 text-[8px] sm:text-[10px] font-semibold text-white" title="${eventName}">${eventName}</span>`
                : '');

        if (eventName) {
            cell.setAttribute('aria-label', `${day} ${title.textContent}: ${eventName}`);
            cell.addEventListener('click', () => showToast(`${eventName} — ${day} ${title.textContent}`));
        } else {
            cell.setAttribute('aria-label', `${day} ${title.textContent}`);
        }

        calendar.appendChild(cell);
    }

    const totalCells = mondayFirstOffset + daysInMonth;
    const remainingCells = (7 - (totalCells % 7)) % 7;

    for (let i = 0; i < remainingCells; i++) {
        calendar.appendChild(document.createElement('div'));
    }
}

document.getElementById('calendar-prev')?.addEventListener('click', () => {
    calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1);
    renderEventCalendar();
});

document.getElementById('calendar-next')?.addEventListener('click', () => {
    calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1);
    renderEventCalendar();
});

renderEventCalendar();


// EVENTS PAGE TABS

function showEventsTab(tabName) {
    const calendarTab = document.getElementById('events-calendar-tab');
    const storiesTab = document.getElementById('success-stories-tab');
    const calendarPane = document.getElementById('events-calendar-pane');
    const storiesPane = document.getElementById('success-stories-pane');

    if (!calendarTab || !storiesTab || !calendarPane || !storiesPane) {
        return;
    }

    const showCalendar = tabName === 'calendar';

    calendarPane.classList.toggle('hidden', !showCalendar);
    storiesPane.classList.toggle('hidden', showCalendar);

    calendarTab.setAttribute('aria-selected', showCalendar ? 'true' : 'false');
    storiesTab.setAttribute('aria-selected', showCalendar ? 'false' : 'true');

    calendarTab.className =
        showCalendar
            ? 'events-tab px-5 sm:px-7 py-2.5 rounded-full bg-navyDeep text-white text-sm font-bold'
            : 'events-tab px-5 sm:px-7 py-2.5 rounded-full text-gray-600 text-sm font-bold';

    storiesTab.className =
        showCalendar
            ? 'events-tab px-5 sm:px-7 py-2.5 rounded-full text-gray-600 text-sm font-bold'
            : 'events-tab px-5 sm:px-7 py-2.5 rounded-full bg-navyDeep text-white text-sm font-bold';
}

document.getElementById('events-calendar-tab')?.addEventListener('click', () => showEventsTab('calendar'));
document.getElementById('success-stories-tab')?.addEventListener('click', () => showEventsTab('stories'));


// 3D CARD TILT

const supportsCardTilt = window.matchMedia(
    '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
).matches;

if (supportsCardTilt) {
    document.querySelectorAll('.glass-3d-card, .help-card-3d').forEach(card => {
        card.addEventListener('pointermove', event => {
            const bounds = card.getBoundingClientRect();
            const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
            const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
            const rotateX = -vertical * 6;
            const rotateY = horizontal * 6;

            card.style.transform =
                `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
        });

        card.addEventListener('pointerleave', () => {
            card.style.transform = '';
        });
    });
}

