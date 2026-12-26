
/* ========================================
   FLIPPLAY - MEDIA MANAGEMENT
======================================== */

/* ========================================
   HELPER FUNCTIONS
======================================== */

function mediaEscapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;",
        };

        return entities[char];
    });
}

function getMediaList(response) {
    return Array.isArray(response?.data)
        ? response.data
        : [];
}

function getMediaItem(response) {
    return response?.data ?? response;
}

function getThumbnailUrl(thumbnail) {
    if (!thumbnail) {
        return "https://placehold.co/400x550?text=No+Image";
    }

    if (thumbnail.startsWith("http")) {
        return thumbnail;
    }

    return `http://127.0.0.1:8000/storage/${thumbnail.replace(/^\/+/, "")}`;
}

/* ========================================
   LOAD MEDIA CATALOG
======================================== */

let allMedia = [];
let activeMediaFilter = "All";

async function loadMedia(search = "") {
    const container = document.getElementById("media-container");

    if (!container) return;

    container.innerHTML = "<p>Memuat katalog media...</p>";

    try {
        const response = await MediaAPI.getAll(search);

        allMedia = getMediaList(response);

        renderMedia(allMedia);

    } catch (error) {
        container.innerHTML = `
            <div class="empty-state">
                ${mediaEscapeHTML(error.message)}
            </div>
        `;
    }
}

/* ========================================
   RENDER MEDIA
======================================== */

function renderMedia(mediaList) {
    const container = document.getElementById("media-container");

    if (!container) return;

    const filteredMedia = activeMediaFilter === "All"
        ? mediaList
        : mediaList.filter(
            media => media.type === activeMediaFilter
        );

    if (filteredMedia.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                Media tidak ditemukan.
            </div>
        `;
        return;
    }

    container.innerHTML = filteredMedia.map(media => `
        <article class="media-card">

            <img
                src="${mediaEscapeHTML(getThumbnailUrl(media.thumbnail))}"
                alt="${mediaEscapeHTML(media.title)}"
                onerror="this.src='https://placehold.co/400x550?text=No+Image'"
            >

            <div class="media-card-content">

                <h3>${mediaEscapeHTML(media.title)}</h3>

                <p>Jenis: ${mediaEscapeHTML(media.type)}</p>

                <p>Genre: ${mediaEscapeHTML(media.genre)}</p>

                <p>Tahun: ${mediaEscapeHTML(media.year)}</p>

                <div class="card-actions">
                    <button
                        type="button"
                        class="btn btn-primary"
                        onclick="showMediaDetail(${Number(media.id)})">
                        Detail
                    </button>

                    <button
                        type="button"
                        class="btn btn-outline"
                        onclick="addToCollection(${Number(media.id)})">
                        + Koleksi
                    </button>
                </div>

            </div>
        </article>
    `).join("");
}

/* ========================================
   SEARCH MEDIA
======================================== */

async function searchMedia() {
    const input = document.getElementById("search-input");

    const search = input ? input.value.trim() : "";

    await loadMedia(search);
}

/* ========================================
   FILTER MEDIA
======================================== */

function filterMedia(type) {
    activeMediaFilter = type;

    document.querySelectorAll(".filter-button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.filter === type
        );
    });

    renderMedia(allMedia);
}

/* ========================================
   MEDIA DETAIL
======================================== */

async function showMediaDetail(id) {
    const section = document.getElementById("detail-section");
    const container = document.getElementById("detail-container");

    if (!section || !container) return;

    section.style.display = "block";
    container.innerHTML = "<p>Memuat detail media...</p>";

    try {
        const response = await MediaAPI.getById(id);
        const media = getMediaItem(response);

        container.innerHTML = `
            <div class="detail-container">

                <img
                    src="${mediaEscapeHTML(getThumbnailUrl(media.thumbnail))}"
                    alt="${mediaEscapeHTML(media.title)}"
                >

                <div class="detail-info">

                    <h1>${mediaEscapeHTML(media.title)}</h1>

                    <p>
                        <strong>Jenis:</strong>
                        ${mediaEscapeHTML(media.type)}
                    </p>

                    <p>
                        <strong>Genre:</strong>
                        ${mediaEscapeHTML(media.genre)}
                    </p>

                    <p>
                        <strong>Tahun:</strong>
                        ${mediaEscapeHTML(media.year)}
                    </p>

                    <button
                        type="button"
                        class="btn btn-primary"
                        onclick="addToCollection(${Number(media.id)})">
                        + Tambahkan ke Koleksi
                    </button>

                    <button
                        type="button"
                        class="btn btn-outline"
                        onclick="closeMediaDetail()">
                        Tutup
                    </button>

                </div>

            </div>
        `;

        section.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });

    } catch (error) {
        container.innerHTML = `
            <div class="empty-state">
                ${mediaEscapeHTML(error.message)}
            </div>
        `;
    }
}

function closeMediaDetail() {
    const section = document.getElementById("detail-section");

    if (section) {
        section.style.display = "none";
    }
}

/* ========================================
   USER COLLECTION
======================================== */

async function loadCollection() {
    const container = document.getElementById("collection-container");

    if (!container) return;

    if (!getToken()) {
        container.innerHTML = `
            <div class="empty-state">
                Silakan login untuk melihat koleksi.
            </div>
        `;
        return;
    }

    container.innerHTML = "<p>Memuat koleksi...</p>";

    try {
        const response = await CollectionAPI.getAll();

        const userData = response.data ?? response;

        const media = userData.media?.data
            ?? userData.media
            ?? [];

        renderCollection(media);

    } catch (error) {
        container.innerHTML = `
            <div class="empty-state">
                ${mediaEscapeHTML(error.message)}
            </div>
        `;
    }
}

function renderCollection(mediaList) {
    const container = document.getElementById("collection-container");

    if (!container) return;

    if (!Array.isArray(mediaList) || mediaList.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                Koleksi kamu masih kosong.
            </div>
        `;
        return;
    }

    container.innerHTML = mediaList.map(media => `
        <article class="media-card">

            <img
                src="${mediaEscapeHTML(getThumbnailUrl(media.thumbnail))}"
                alt="${mediaEscapeHTML(media.title)}"
                onerror="this.src='https://placehold.co/400x550?text=No+Image'"
            >

            <div class="media-card-content">

                <h3>${mediaEscapeHTML(media.title)}</h3>

                <p>${mediaEscapeHTML(media.type)}</p>

                <p>${mediaEscapeHTML(media.genre)}</p>

                <div class="card-actions">

                    <button
                        type="button"
                        class="btn btn-primary"
                        onclick="showMediaDetail(${Number(media.id)})">
                        Detail
                    </button>

                    <button
                        type="button"
                        class="btn btn-danger"
                        onclick="removeFromCollection(${Number(media.id)})">
                        Hapus
                    </button>

                </div>

            </div>
        </article>
    `).join("");
}

/* ========================================
   ADD TO COLLECTION
======================================== */

async function addToCollection(mediaId) {
    if (!getToken()) {
        alert("Silakan login terlebih dahulu.");
        window.location.href = "login.html";
        return;
    }

    try {
        await CollectionAPI.add(mediaId);

        alert("Media berhasil ditambahkan ke koleksi.");

        await loadCollection();

    } catch (error) {
        alert(error.message);
    }
}

/* ========================================
   REMOVE FROM COLLECTION
======================================== */

async function removeFromCollection(mediaId) {
    const confirmed = confirm(
        "Yakin ingin menghapus media dari koleksi?"
    );

    if (!confirmed) return;

    try {
        await CollectionAPI.remove(mediaId);

        alert("Media berhasil dihapus dari koleksi.");

        await loadCollection();

    } catch (error) {
        alert(error.message);
    }
}

/* ========================================
   INITIALIZE MEDIA EVENTS
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    const searchButton = document.getElementById("search-button");
    const searchInput = document.getElementById("search-input");

    if (searchButton) {
        searchButton.addEventListener("click", searchMedia);
    }

    if (searchInput) {
        searchInput.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                searchMedia();
            }
        });
    }

    document.querySelectorAll(".filter-button").forEach(button => {
        button.addEventListener("click", () => {
            filterMedia(button.dataset.filter);
        });
    });

    loadMedia();
    loadCollection();
});
