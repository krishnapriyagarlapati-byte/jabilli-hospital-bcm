document.addEventListener('DOMContentLoaded', () => {
    const mobileToggle = document.getElementById('mobileToggle');
    const navbar = document.getElementById('navbar');

    if (mobileToggle && navbar) {
        mobileToggle.addEventListener('click', () => {
            navbar.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            icon.className = navbar.classList.contains('active') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        });
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navbar) navbar.classList.remove('active');
            if (mobileToggle) {
                const icon = mobileToggle.querySelector('i');
                if (icon) icon.className = 'fa-solid fa-bars';
            }
        });
    });

    const revealElements = document.querySelectorAll('.hero-copy, .hero-visual, .card, .section-title, .dept-card, .doctor-card, .facility-box, .about-section, .stats-section, .cta-section, .footer-col');

    revealElements.forEach((element, index) => {
        element.classList.add('reveal');
        element.style.transitionDelay = `${Math.min(index * 0.08, 0.35)}s`;
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(element => observer.observe(element));
});

function openAppointmentModal(department = '') {
    const modal = document.getElementById('appointmentModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    const deptSelect = document.getElementById('deptSelect');

    if (department && deptSelect) {
        deptSelect.value = department;
    }
}

function closeAppointmentModal() {
    const modal = document.getElementById('appointmentModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

window.addEventListener('click', (event) => {
    const modal = document.getElementById('appointmentModal');
    if (event.target === modal) {
        closeAppointmentModal();
    }
});

function handleAppointmentSubmit(event) {
    event.preventDefault();

    const patientName = document.getElementById('patientName').value.trim();
    const patientPhone = document.getElementById('patientPhone').value.trim();
    const patientDesc = document.getElementById('patientDesc').value.trim();
    const department = document.getElementById('deptSelect').value;
    const appointmentTime = document.getElementById('apptTime').value;

    const whatsappNumber = '917989222741';
    const textMessage = `*NEW APPOINTMENT BOOKING*%0A` +
        `🏥 *Hospital:* Jabilli Multi Speciality Hospital%0A` +
        `👤 *Patient Name:* ${encodeURIComponent(patientName)}%0A` +
        `📞 *Phone Number:* ${encodeURIComponent(patientPhone)}%0A` +
        `🗂️ *Department:* ${encodeURIComponent(department)}%0A` +
        `🕒 *Time:* ${encodeURIComponent(appointmentTime)}%0A` +
        `📝 *Concern:* ${encodeURIComponent(patientDesc || 'No additional details provided')}%0A` +
        `Please confirm my appointment timing.`;

    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${textMessage}`;

    closeAppointmentModal();
    document.getElementById('appointmentForm').reset();
    window.open(whatsappUrl, '_blank');
    showToast(`Redirecting to WhatsApp for ${patientName || 'your appointment'}...`);
}

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');

    if (toast && toastMsg) {
        toastMsg.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 4500);
    }
}
