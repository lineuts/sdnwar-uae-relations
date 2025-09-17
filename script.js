document.addEventListener('DOMContentLoaded', function () {
    // Section navigation with smooth fade and scroll
    window.showSection = function(sectionId) {
        document.querySelectorAll('.content-section').forEach(sec => {
            sec.classList.remove('visible');
            sec.classList.add('hidden');
        });
        // Show and animate the target section
        const target = document.getElementById(sectionId);
        target.classList.remove('hidden');
        setTimeout(() => {
            target.classList.add('visible');
        }, 10);
        // Animate paragraphs in section
        animateParagraphs(target);
        // Smooth scroll to section
        window.scrollTo({
            top: target.offsetTop - 60,
            behavior: 'smooth'
        });
    };

    // Animate paragraphs in visible sections
    function animateParagraphs(section) {
        const paragraphs = section.querySelectorAll('.expandable p');
        paragraphs.forEach((p, i) => {
            p.classList.remove('visible');
            setTimeout(() => {
                p.classList.add('visible');
            }, 100 + i * 120);
        });
    }

    // Expand/collapse for expandable sections, with smooth transition
    document.querySelectorAll('.expandable').forEach(expandable => {
        if (expandable.children.length > 1) {
            const toggleBtn = document.createElement('span');
            toggleBtn.className = 'expand-toggle';
            toggleBtn.textContent = 'Show More';
            expandable.classList.add('collapsed');
            toggleBtn.addEventListener('click', function () {
                if (expandable.classList.contains('collapsed')) {
                    expandable.classList.remove('collapsed');
                    toggleBtn.textContent = 'Show Less';
                } else {
                    expandable.classList.add('collapsed');
                    toggleBtn.textContent = 'Show More';
                }
                // Animate paragraphs for smooth appearance
                animateParagraphs(expandable.parentElement);
            });
            toggleBtn.tabIndex = 0;
            toggleBtn.addEventListener('keypress', function (e) {
                if (e.key === 'Enter') toggleBtn.click();
            });
            expandable.insertBefore(toggleBtn, expandable.firstChild);
        }
    });

    // Source links
    document.querySelectorAll('.source').forEach(sourceEl => {
        const url = sourceEl.getAttribute('data-src');
        sourceEl.addEventListener('click', function (e) {
            window.open(url, '_blank');
            e.stopPropagation();
        });
        // Make keyboard accessible
        sourceEl.setAttribute('tabindex', '0');
        sourceEl.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                window.open(url, '_blank');
            }
        });
    });

    // Show homepage intro on load
    showSection('background');
});

// Add at the end of your script.js file

function showAnnouncementPopup() {
    var popup = document.getElementById('announcement-popup');
    if (popup) {
        popup.classList.remove('hidden');
        setTimeout(() => {
            popup.classList.add('visible');
        }, 10);

        // Auto-hide after 12 seconds
        setTimeout(() => {
            popup.classList.remove('visible');
            setTimeout(() => popup.classList.add('hidden'), 500);
        }, 12000);
    }
}
document.addEventListener('DOMContentLoaded', function () {
    // Show popup after page loads
    showAnnouncementPopup();

    // Close button handler
    var closeBtn = document.getElementById('popup-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', function () {
            var popup = document.getElementById('announcement-popup');
            popup.classList.remove('visible');
            setTimeout(() => popup.classList.add('hidden'), 500);
        });
    }
});