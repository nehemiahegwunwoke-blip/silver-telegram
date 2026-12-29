(() => {
    const $ = (s) => document.querySelector(s);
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
