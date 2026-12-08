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