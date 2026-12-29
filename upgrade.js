(() => {
    const $ = (s) => document.querySelector(s);
    const scrollStories = [...document.querySelectorAll("[data-scroll-story]")].map((element) => ({
        element,
        slides: [...element.querySelectorAll("[data-scroll-slide]")],
        progress: [...element.querySelectorAll(".story-progress span")],
        stage: element.querySelector(".hero-stage, .scroll-story-stage")
    })).filter((story) => story.slides.length > 1 && story.stage);

    if (scrollStories.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        scrollStories.forEach((story) => story.element.classList.add("is-scroll-story"));
        let frameRequested = false;

        const updateStories = () => {
            scrollStories.forEach((story) => {
                const scrollDistance = story.element.offsetHeight - story.stage.offsetHeight;
                const progress = scrollDistance > 0
                    ? Math.min(1, Math.max(0, -story.element.getBoundingClientRect().top / scrollDistance))
                    : 0;
                const activeIndex = Math.min(story.slides.length - 1, Math.floor(progress * story.slides.length));

                story.slides.forEach((slide, index) => {
                    const isActive = index === activeIndex;
                    slide.classList.toggle("is-active", isActive);
                    slide.setAttribute("aria-hidden", String(!isActive));
                    slide.inert = !isActive;
                });
                story.progress.forEach((step, index) => {
                    step.classList.toggle("is-active", index === activeIndex);
                    step.classList.toggle("is-complete", index < activeIndex);
                });
            });
            frameRequested = false;
        };

        const requestStoryUpdate = () => {
            if (frameRequested) return;
            frameRequested = true;
            window.requestAnimationFrame(updateStories);
        };

        window.addEventListener("scroll", requestStoryUpdate, { passive: true });
        window.addEventListener("resize", requestStoryUpdate);
        updateStories();
    }

    const header = $(".site-header");
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // A clear path for farmers, not only buyers
    $(".hero-actions .button").insertAdjacentHTML("afterend",
        '<a class="button button-outline" href="#join" data-role="farmer">Sell your harvest</a>');

    $("#signup-form").insertAdjacentHTML("afterbegin",
        '<fieldset class="role-choice"><legend>I want to</legend>' +
        '<label><input type="radio" name="role" value="buyer" checked> Buy produce</label>' +
        '<label><input type="radio" name="role" value="farmer"> Sell my harvest</label></fieldset>');
    $('[data-role="farmer"]').addEventListener("click", () => {
        $('input[value="farmer"]').checked = true;
    });

    // Search that works together with your category filters
    $(".filter-row").insertAdjacentHTML("beforebegin",
        '<input class="market-search" type="search" placeholder="Search crops or places" aria-label="Search listings">');
    $("#market-grid").insertAdjacentHTML("afterend",
        '<p class="market-empty" role="status" hidden>No listings match. Try another word or choose Everything.</p>');

    const search = $(".market-search");
    const cards = [...document.querySelectorAll(".market-card")];
    const buttons = [...document.querySelectorAll(".filter-button")];

    const apply = () => {
        const category = $(".filter-button.is-active").dataset.filter;
        const term = search.value.trim().toLowerCase();
        cards.forEach((card) => {
            const text = card.querySelector(".market-card-info").textContent.toLowerCase();
            card.hidden = (category !== "all" && card.dataset.category !== category) || !text.includes(term);
        });
        $(".market-empty").hidden = cards.some((card) => !card.hidden);
    };
    search.addEventListener("input", apply);
    buttons.forEach((b) => b.addEventListener("click", apply));

    // Show how many listings each filter holds
    buttons.forEach((b) => {
        const f = b.dataset.filter;
        const count = cards.filter((c) => f === "all" || c.dataset.category === f).length;
        const span = b.querySelector("span") || b.appendChild(document.createElement("span"));
        span.textContent = count;
    });

    const snapshotTotal = document.querySelector("[data-market-total]");
    if (snapshotTotal) {
        const categories = new Set(cards.map((card) => card.dataset.category));
        const locations = new Set(cards.map((card) => {
            const location = card.querySelector(".listing-location");
            return location ? location.textContent.trim() : "";
        }).filter(Boolean));

        snapshotTotal.textContent = String(cards.length).padStart(2, "0");
        document.querySelector("[data-market-categories]").textContent = String(categories.size).padStart(2, "0");
        document.querySelector("[data-market-locations]").textContent = String(locations.size).padStart(2, "0");

        document.querySelectorAll("[data-mix-category]").forEach((row) => {
            const count = cards.filter((card) => card.dataset.category === row.dataset.mixCategory).length;
            row.querySelector("[data-mix-count]").textContent = String(count).padStart(2, "0");
            row.querySelector(".market-mix-bar").style.width = cards.length
                ? `${count / cards.length * 100}%`
                : "0%";
        });
    }

    // Remember which product the visitor asked about
    cards.forEach((card) => {
        card.querySelectorAll('a[href="#join"]').forEach((link) => {
            link.addEventListener("click", () => {
                $('input[value="buyer"]').checked = true;
                $("#form-message").textContent =
                    "You're asking about " + card.querySelector("h3").textContent + ". Leave your email below.";
            });
        });
    });
})();
