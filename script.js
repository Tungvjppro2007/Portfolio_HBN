document.addEventListener("DOMContentLoaded", () => {
    
    /* ==========================================================================
       SPA PAGE ROUTING (NAV TABS)
       ========================================================================== */
    const menuItems = document.querySelectorAll(".menu-item");
    const pages = document.querySelectorAll(".portfolio-page");
    const sidebar = document.querySelector(".sidebar");
    const mobileToggle = document.getElementById("mobile-toggle-btn");

    function switchPage(targetPageId) {
        // Find target page
        const targetPage = document.getElementById(targetPageId);
        if (!targetPage) return;

        // Update active menu item
        menuItems.forEach(item => {
            if (item.getAttribute("data-target") === targetPageId) {
                item.classList.add("active");
            } else {
                item.classList.remove("active");
            }
        });

        // Hide other pages with fading transition
        pages.forEach(page => {
            page.classList.remove("active");
        });

        // Show target page
        targetPage.classList.add("active");

        // Scroll main content to top
        document.querySelector(".main-content").scrollTop = 0;
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Update hash in URL
        history.pushState(null, null, `#${targetPageId}`);
    }

    // Bind click events to menu items
    menuItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const target = item.getAttribute("data-target");
            switchPage(target);
            
            // Auto close mobile sidebar
            if (sidebar.classList.contains("active")) {
                sidebar.classList.remove("active");
                mobileToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            }
        });
    });

    // Mobile menu toggle
    if (mobileToggle) {
        mobileToggle.addEventListener("click", () => {
            sidebar.classList.toggle("active");
            if (sidebar.classList.contains("active")) {
                mobileToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
            } else {
                mobileToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            }
        });
    }

    // Read URL hash on load to open the correct tab
    const urlHash = window.location.hash.replace("#", "");
    if (urlHash) {
        switchPage(urlHash);
    } else {
        switchPage("trang-chu");
    }

    // Listen to browser popstate (back/forward keys)
    window.addEventListener("popstate", () => {
        const hash = window.location.hash.replace("#", "") || "trang-chu";
        switchPage(hash);
    });

    /* ==========================================================================
       BÀI 1: INTERACTIVE STEP-BY-STEP FLOW
       ========================================================================== */
    const stepItems = document.querySelectorAll(".step-list-item");
    const stepDetails = document.querySelectorAll(".step-detail-view");

    stepItems.forEach(item => {
        item.addEventListener("click", () => {
            // Remove active status
            stepItems.forEach(i => i.classList.remove("active"));
            stepDetails.forEach(d => d.classList.remove("active"));

            // Set active clicked item
            item.classList.add("active");
            const stepNum = item.getAttribute("data-step");
            const detailView = document.getElementById(`step-detail-${stepNum}`);
            if (detailView) {
                detailView.classList.add("active");
            }
        });
    });
});
