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
