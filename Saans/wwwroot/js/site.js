class SaansWebsite {

    constructor() {

        this.elements = {
            nav: document.getElementById("siteNav"),

            // Search
            searchBtn: document.getElementById("searchBtn"),
            searchOverlay: document.getElementById("searchOverlay"),
            closeSearch: document.getElementById("closeSearch"),
            searchInput: document.getElementById("siteSearch"),
            searchResults: document.getElementById("searchResults"),

            // Menu
            menuBtn: document.getElementById("menuBtn"),
            closeMenuBtn: document.getElementById("closeMenu"),
            sideMenu: document.getElementById("sideMenu"),
            menuOverlay: document.getElementById("menuOverlay"),

            // Timeline
            timeline: document.getElementById("timeline"),
            timelineFill: document.getElementById("timelineFill"),

            // Form
            leadForm: document.getElementById("leadForm"),
            successMsg: document.getElementById("successMsg"),
            successFileNo: document.getElementById("successFileNo"),

            // File number
            fileNoLabel: document.getElementById("fileNoLabel")
        };


        // Global search data
        this.searchItems = [

            {
                title: "Home",
                url: "/"
            },

            {
                title: "About Us",
                url: "/about"
            },

            {
                title: "Licenses",
                url: "/license"
            },

            {
                title: "Our Services",
                url: "/services"
            },

            {
                title: "Our Team",
                url: "/team"
            },

            {
                title: "Contact Us",
                url: "/contact"
            },

            {
                title: "FAQ",
                url: "/faq"
            },

            {
                title: "PSARA License",
                url: "/license#psara"
            },

            {
                title: "GST Registration",
                url: "/services#gst"
            },

            {
                title: "PF Registration",
                url: "/services#pf"
            },

            {
                title: "ESIC Registration",
                url: "/services#esic"
            },

            {
                title: "Shop & Establishment",
                url: "/services#shop"
            }

        ];


        // File number
        this.currentFileNo = this.generateFileNo();


        this.init();
    }


    // ==========================================
    // INIT
    // ==========================================

    init() {

        this.initNavbar();

        this.initScrollReveal();

        this.initTimeline();

        this.initCounters();

        this.initFAQ();

        this.initFileNumber();

        this.initForm();

        this.initSearch();

        this.initMenu();

        this.initActivePage();

        this.initMenuLinks();

        this.initEscapeKey();

    }


    // ==========================================
    // NAVBAR
    // ==========================================

    initNavbar() {

        const nav = this.elements.nav;

        if (!nav) {
            return;
        }

        const updateNavbar = () => {

            nav.classList.toggle(
                "scrolled",
                window.scrollY > 40
            );

        };

        window.addEventListener(
            "scroll",
            updateNavbar,
            { passive: true }
        );

        // Run once on page load
        updateNavbar();
    }


    // ==========================================
    // SCROLL REVEAL
    // ==========================================

    initScrollReveal() {

        const revealEls =
            document.querySelectorAll(
                ".reveal, .cert-card, .step"
            );

        if (!revealEls.length) {
            return;
        }

        if (!("IntersectionObserver" in window)) {

            revealEls.forEach(el => {
                el.classList.add("in-view");
            });

            return;
        }


        const revealObserver =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                "in-view"
                            );

                            revealObserver.unobserve(
                                entry.target
                            );
                        }

                    });

                },
                {
                    threshold: 0.18
                }
            );


        revealEls.forEach(el => {

            revealObserver.observe(el);

        });

    }


    // ==========================================
    // TIMELINE
    // ==========================================

    initTimeline() {

        const timeline =
            this.elements.timeline;

        const timelineFill =
            this.elements.timelineFill;


        // Timeline does not exist on every page
        if (!timeline || !timelineFill) {
            return;
        }


        const updateTimelineFill = () => {

            const rect =
                timeline.getBoundingClientRect();

            const vh =
                window.innerHeight;

            const total =
                rect.height;

            const visible =
                Math.min(
                    Math.max(
                        vh * 0.75 - rect.top,
                        0
                    ),
                    total
                );


            const pct =
                total > 0
                    ? (visible / total) * 100
                    : 0;


            timelineFill.style.height =
                pct + "%";
        };


        window.addEventListener(
            "scroll",
            updateTimelineFill,
            { passive: true }
        );


        window.addEventListener(
            "resize",
            updateTimelineFill
        );


        updateTimelineFill();

    }


    // ==========================================
    // COUNTERS
    // ==========================================

    initCounters() {

        const counters =
            document.querySelectorAll(
                "[data-count]"
            );


        if (!counters.length) {
            return;
        }


        if (!("IntersectionObserver" in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            counters.forEach(el => { el.textContent = el.dataset.count + (el.dataset.suffix || ''); });
            return;
        }


        const counterObserver =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) {
                            return;
                        }


                        const el =
                            entry.target;


                        const target =
                            parseInt(
                                el.getAttribute(
                                    "data-count"
                                ),
                                10
                            );


                        const suffix =
                            el.getAttribute(
                                "data-suffix"
                            ) || "";


                        const duration =
                            1400;


                        const start =
                            performance.now();


                        const tick = (now) => {

                            const p =
                                Math.min(
                                    (now - start) /
                                    duration,
                                    1
                                );


                            const eased =
                                1 -
                                Math.pow(
                                    1 - p,
                                    3
                                );


                            el.textContent =
                                Math.round(
                                    eased * target
                                ) + suffix;


                            if (p < 1) {

                                requestAnimationFrame(
                                    tick
                                );

                            }

                        };


                        requestAnimationFrame(tick);


                        counterObserver.unobserve(
                            el
                        );

                    });

                },
                {
                    threshold: 0.5
                }
            );


        counters.forEach(el => {

            counterObserver.observe(el);

        });

    }


    // ==========================================
    // FAQ
    // ==========================================

    initFAQ() {

        const faqItems =
            document.querySelectorAll(
                ".faq-item"
            );


        if (!faqItems.length) {
            return;
        }


        faqItems.forEach(item => {

            const btn =
                item.querySelector(".faq-q");

            const answer =
                item.querySelector(".faq-a");


            if (!btn || !answer) {
                return;
            }


            btn.addEventListener(
                "click",
                () => {

                    const isOpen =
                        item.classList.contains(
                            "open"
                        );


                    // Close other FAQ items
                    document
                        .querySelectorAll(
                            ".faq-item.open"
                        )
                        .forEach(openItem => {

                            if (openItem !== item) {

                                openItem.classList.remove(
                                    "open"
                                );


                                const openAnswer =
                                    openItem.querySelector(
                                        ".faq-a"
                                    );


                                const openButton =
                                    openItem.querySelector(
                                        ".faq-q"
                                    );


                                if (openAnswer) {

                                    openAnswer.style
                                        .maxHeight = null;

                                }


                                if (openButton) {

                                    openButton.setAttribute(
                                        "aria-expanded",
                                        "false"
                                    );

                                }

                            }

                        });


                    // Toggle current FAQ
                    if (isOpen) {

                        item.classList.remove(
                            "open"
                        );

                        answer.style.maxHeight =
                            null;

                        btn.setAttribute(
                            "aria-expanded",
                            "false"
                        );

                    }
                    else {

                        item.classList.add(
                            "open"
                        );

                        answer.style.maxHeight =
                            answer.scrollHeight +
                            "px";

                        btn.setAttribute(
                            "aria-expanded",
                            "true"
                        );

                    }

                }
            );

        });

    }


    // ==========================================
    // FILE NUMBER
    // ==========================================

    generateFileNo() {

        const n =
            Math.floor(
                1000 +
                Math.random() * 8999
            );


        return "VC/2026/" + n;

    }


    initFileNumber() {

        const label =
            this.elements.fileNoLabel;


        if (!label) {
            return;
        }


        label.textContent =
            "FILE NO. " +
            this.currentFileNo;

    }


    // ==========================================
    // FORM
    // ==========================================

    initForm() {

        const form =
            this.elements.leadForm;

        const successMsg =
            this.elements.successMsg;

        const successFileNo =
            this.elements.successFileNo;


        if (!form) {
            return;
        }


        form.addEventListener(
            "submit",
            (e) => {

                e.preventDefault();


                form.style.display =
                    "none";


                if (successFileNo) {

                    successFileNo.textContent =
                        "Reference " +
                        this.currentFileNo +
                        " assigned. A consultant will call within one business day.";

                }


                if (successMsg) {

                    successMsg.classList.add(
                        "show"
                    );

                }

            }
        );

    }


    // ==========================================
    // SEARCH
    // ==========================================

    initSearch() {

        const searchBtn =
            this.elements.searchBtn;

        const searchOverlay =
            this.elements.searchOverlay;

        const closeSearch =
            this.elements.closeSearch;

        const searchInput =
            this.elements.searchInput;

        const searchResults =
            this.elements.searchResults;


        // Search elements are not available
        if (
            !searchBtn ||
            !searchOverlay ||
            !closeSearch ||
            !searchInput ||
            !searchResults
        ) {

            return;

        }


        // Initial results
        this.renderSearch(
            this.searchItems
        );


        // Open search
        searchBtn.addEventListener(
            "click",
            () => {

                searchOverlay.classList.add(
                    "show"
                );


                document.body.style.overflow =
                    "hidden";


                setTimeout(() => {

                    searchInput.focus();

                }, 50);

            }
        );


        // Close search
        closeSearch.addEventListener(
            "click",
            () => {

                this.closeSearchOverlay();

            }
        );


        // Search input
        searchInput.addEventListener(
            "input",
            () => {

                const value =
                    searchInput.value
                        .trim()
                        .toLowerCase();


                const filtered =
                    this.searchItems.filter(
                        item => {

                            return item.title
                                .toLowerCase()
                                .includes(value);

                        }
                    );


                this.renderSearch(
                    filtered
                );

            }
        );


        // ENTER key
        searchInput.addEventListener(
            "keydown",
            (e) => {

                if (e.key !== "Enter") {
                    return;
                }


                const first =
                    searchResults.querySelector(
                        "a"
                    );


                if (first) {

                    window.location.href =
                        first.href;

                }

            }
        );


        // Click outside
        searchOverlay.addEventListener(
            "click",
            (e) => {

                if (
                    e.target === searchOverlay
                ) {

                    this.closeSearchOverlay();

                }

            }
        );

    }


    renderSearch(items) {

        const results =
            this.elements.searchResults;


        if (!results) {
            return;
        }


        results.innerHTML = "";


        if (!items.length) {

            results.innerHTML =
                `
    < div class="text-white p-4 text-center" >
        <i class="bi bi-search fs-4 d-block mb-2"></i>
                    No results found.
                </div >
    `;

            return;
        }


        items.forEach(item => {

            const link =
                document.createElement("a");


            link.href =
                item.url;


            link.textContent =
                item.title;


            results.appendChild(link);

        });

    }


    closeSearchOverlay() {

        const overlay =
            this.elements.searchOverlay;

        const input =
            this.elements.searchInput;


        if (!overlay) {
            return;
        }


        overlay.classList.remove(
            "show"
        );


        document.body.style.overflow =
            "";


        if (input) {

            input.value = "";

        }


        this.renderSearch(
            this.searchItems
        );

    }


    // ==========================================
    // MENU
    // ==========================================

    initMenu() {

        const menuBtn =
            this.elements.menuBtn;

        const closeMenuBtn =
            this.elements.closeMenuBtn;

        const sideMenu =
            this.elements.sideMenu;

        const menuOverlay =
            this.elements.menuOverlay;


        // Your menu is commented out in
        // _Layout.cshtml, so safely exit.
        if (
            !menuBtn ||
            !sideMenu
        ) {

            return;

        }


        menuBtn.addEventListener(
            "click",
            () => {

                this.openMenu();

            }
        );


        if (closeMenuBtn) {

            closeMenuBtn.addEventListener(
                "click",
                () => {

                    this.closeMenu();

                }
            );

        }


        if (menuOverlay) {

            menuOverlay.addEventListener(
                "click",
                () => {

                    this.closeMenu();

                }
            );

        }

    }


    openMenu() {
        this.elements.sideMenu?.removeAttribute('inert');
        this.elements.menuBtn?.setAttribute('aria-expanded', 'true');
        this.elements.closeMenuBtn?.focus();

        const sideMenu =
            this.elements.sideMenu;

        const menuOverlay =
            this.elements.menuOverlay;

        const menuBtn =
            this.elements.menuBtn;


        if (sideMenu) {

            sideMenu.classList.add(
                "show"
            );

        }


        if (menuOverlay) {

            menuOverlay.classList.add(
                "show"
            );

        }


        if (menuBtn) {

            menuBtn.classList.add(
                "active"
            );

        }


        document.body.style.overflow =
            "hidden";

    }


    closeMenu() {
        this.elements.sideMenu?.setAttribute('inert', '');
        this.elements.menuBtn?.setAttribute('aria-expanded', 'false');
        this.elements.menuBtn?.focus();

        const sideMenu =
            this.elements.sideMenu;

        const menuOverlay =
            this.elements.menuOverlay;

        const menuBtn =
            this.elements.menuBtn;


        if (sideMenu) {

            sideMenu.classList.remove(
                "show"
            );

        }


        if (menuOverlay) {

            menuOverlay.classList.remove(
                "show"
            );

        }


        if (menuBtn) {

            menuBtn.classList.remove(
                "active"
            );

        }


        document.body.style.overflow =
            "";

    }


    // ==========================================
    // ESCAPE KEY
    // ==========================================

    initEscapeKey() {

        document.addEventListener(
            "keydown",
            (e) => {

                if (e.key !== "Escape") {
                    return;
                }


                this.closeSearchOverlay();

                this.closeMenu();

            }
        );

    }


    // ==========================================
    // ACTIVE PAGE
    // ==========================================

    initActivePage() {

        const current =
            window.location.pathname
                .toLowerCase()
                .replace(/\/$/, "");


        // Desktop navigation
        document
            .querySelectorAll(
                ".navlinks a"
            )
            .forEach(link => {

                const href =
                    link.getAttribute(
                        "href"
                    );


                if (!href) {
                    return;
                }


                const linkPath =
                    href
                        .split("#")[0]
                        .toLowerCase()
                        .replace(/\/$/, "");


                if (
                    linkPath === current ||
                    (current === "" &&
                        linkPath === "")
                ) {

                    link.classList.add(
                        "active"
                    );

                }

            });


        // Mobile navigation
        document
            .querySelectorAll(
                ".side-menu nav a"
            )
            .forEach(link => {

                const href =
                    link.getAttribute(
                        "href"
                    );


                if (!href) {
                    return;
                }


                const linkPath =
                    href
                        .split("#")[0]
                        .toLowerCase()
                        .replace(/\/$/, "");


                if (
                    linkPath === current
                ) {

                    link.classList.add(
                        "active"
                    );

                }

            });

    }


    // ==========================================
    // MENU LINK CLICK
    // ==========================================

    initMenuLinks() {

        document
            .querySelectorAll(
                ".side-menu a"
            )
            .forEach(link => {

                link.addEventListener(
                    "click",
                    () => {

                        this.closeMenu();

                    }
                );

            });

    }

}

// ==========================================
// CREATE OBJECT
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        window.saansWebsite =
            new SaansWebsite();

    }
);


// Theme preference, scroll progress and restrained pointer-based depth.
(() => {
    const root = document.documentElement;
    const button = document.getElementById('themeToggle');
    const preference = window.matchMedia('(prefers-color-scheme: dark)');
    let explicit = false;
    try { explicit = ['light', 'dark'].includes(localStorage.getItem('saans-theme')); } catch (_) { }
    const applyTheme = (theme) => {
        root.dataset.theme = theme;
        root.style.colorScheme = theme;
        if (!button) return;
        const dark = theme === 'dark';
        button.setAttribute('aria-pressed', String(dark));
        button.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
        button.querySelector('i').className = `bi ${dark ? 'bi-sun' : 'bi-moon-stars'}`;
        button.querySelector('.theme-label').textContent = dark ? 'Light' : 'Dark';
    };
    applyTheme(root.dataset.theme || (preference.matches ? 'dark' : 'light'));
    button?.addEventListener('click', () => {
        const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        explicit = true;
        applyTheme(theme);
        try { localStorage.setItem('saans-theme', theme); } catch (_) { }
    });
    preference.addEventListener('change', event => { if (!explicit) applyTheme(event.matches ? 'dark' : 'light'); });
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    document.querySelectorAll('[data-tilt], .cert-card').forEach(card => {
        let frame = 0;
        const reset = () => {
            cancelAnimationFrame(frame);
            ['--tilt-x', '--tilt-y', '--shine-x', '--shine-y'].forEach(key => card.style.removeProperty(key));
        };
        card.addEventListener('pointermove', event => {
            if (reduced.matches || !fine.matches) return;
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const box = card.getBoundingClientRect();
                const x = (event.clientX - box.left) / box.width;
                const y = (event.clientY - box.top) / box.height;
                card.style.setProperty('--tilt-x', `${(0.5 - y) * 8}deg`);
                card.style.setProperty('--tilt-y', `${(x - 0.5) * 12}deg`);
                card.style.setProperty('--shine-x', `${x * 100}%`);
                card.style.setProperty('--shine-y', `${y * 100}%`);
            });
        }, { passive: true });
        card.addEventListener('pointerleave', reset);
        reduced.addEventListener('change', reset);
    });
    const reveal = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            if (!reduced.matches && entry.target.animate) entry.target.animate(
                [{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'translateY(0)' }],
                { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)' }
            );
            observer.unobserve(entry.target);
        }), { threshold: .12 });
        reveal.forEach(el => observer.observe(el));
    }
    let pending = false;
    const progress = () => {
        const distance = root.scrollHeight - window.innerHeight;
        root.style.setProperty('--reading', distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0);
        pending = false;
    };
    window.addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(progress); } }, { passive: true });
    window.addEventListener('resize', progress);
    progress();
})();
// Keep keyboard focus inside the open mobile navigation.
document.addEventListener('keydown', event => {
    const menu = document.getElementById('sideMenu');
    if (event.key !== 'Tab' || !menu?.classList.contains('show')) return;
    const controls = [...menu.querySelectorAll('a[href], button:not([disabled])')];
    const first = controls[0], last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
});
