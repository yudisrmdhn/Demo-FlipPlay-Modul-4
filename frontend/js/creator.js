
/* ========================================
   FLIPPLAY - CREATOR STUDIO
======================================== */

// Memeriksa akses Creator
function checkCreatorAccess() {
    const user = getCurrentUser();

    if (!getToken() || !user) {
        alert("Silakan login terlebih dahulu.");
        window.location.href = "login.html";
        return false;
    }

    if (user.role !== "creator") {
        alert("Halaman ini hanya dapat diakses oleh Creator.");
        window.location.href = "index.html";
        return false;
    }

    return true;
}

// Menampilkan pesan
function showCreatorMessage(message, type = "error") {
    const element = document.getElementById("creator-message");

    if (!element) return;

    element.className = type === "success"
        ? "alert alert-success"
        : "alert alert-error";

    element.textContent = message;
}

// Menghindari HTML injection
function escapeCreatorHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// Mengubah path thumbnail menjadi URL
function creatorThumbnailUrl(path) {
    if (!path) return "";

    if (/^https?:\/\//i.test(path)) {
        return path;
    }

    return `${new URL(API_BASE_URL).origin}/storage/${path.replace(/^\/+/, "")}`;
}

// Preview thumbnail
let creatorPreviewURL = null;

function setupThumbnailPreview() {
    const input = document.getElementById("thumbnail");
    const preview = document.getElementById("thumbnail-preview");
    const info = document.getElementById("thumbnail-info");

    if (!input || !preview) return;

    input.addEventListener("change", function () {
        const file = this.files[0];

        if (creatorPreviewURL) {
            URL.revokeObjectURL(creatorPreviewURL);
            creatorPreviewURL = null;
        }

        preview.hidden = true;
        info.textContent = "";

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            showCreatorMessage("Format gambar harus JPG, PNG, atau WEBP.");
            this.value = "";
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            showCreatorMessage("Ukuran gambar maksimal 2 MB.");
            this.value = "";
            return;
        }

        creatorPreviewURL = URL.createObjectURL(file);
        preview.src = creatorPreviewURL;
        preview.hidden = false;

        info.textContent = "Gambar siap diunggah.";
    });
}

// Memuat daftar media dari API
async function loadCreatorMedia() {
    const container = document.getElementById("creator-media-list");

    if (!container) return;

    container.innerHTML = `
        <tr>
            <td colspan="7">Memuat daftar media...</td>
        </tr>
    `;

    try {
        const response = await MediaAPI.getAll();
        const mediaList = response.data ?? [];

        renderCreatorMedia(mediaList);

    } catch (error) {
        container.innerHTML = `
            <tr>
                <td colspan="7">
                    ${escapeCreatorHTML(error.message)}
                </td>
            </tr>
        `;
    }
}

// Menampilkan media beserta thumbnail
function renderCreatorMedia(mediaList) {
    const container = document.getElementById("creator-media-list");

    if (!container) return;

    if (!Array.isArray(mediaList) || mediaList.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="7">Belum ada media.</td>
            </tr>
        `;
        return;
    }

    container.innerHTML = mediaList.map((media, index) => {
        const image = media.thumbnail
            ? `
                <img
                    src="${escapeCreatorHTML(creatorThumbnailUrl(media.thumbnail))}"
                    alt="${escapeCreatorHTML(media.title)}"
                    class="creator-thumbnail"
                    onerror="this.outerHTML='<span>Gambar gagal dimuat</span>'"
                >
            `
            : `<span>Belum tersedia</span>`;

        return `
            <tr>
                <td>${index + 1}</td>
                <td>${image}</td>
                <td>${escapeCreatorHTML(media.title)}</td>
                <td>${escapeCreatorHTML(media.type)}</td>
                <td>${escapeCreatorHTML(media.genre)}</td>
                <td>${escapeCreatorHTML(media.year)}</td>
                <td>
                    <button
                        type="button"
                        class="btn btn-outline"
                        onclick="editCreatorMedia(${Number(media.id)})">
                        Edit
                    </button>

                    <button
                        type="button"
                        class="btn btn-danger"
                        onclick="deleteCreatorMedia(${Number(media.id)})">
                        Hapus
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}

// Reset form
function resetCreatorForm() {
    const form = document.getElementById("creator-form");

    form.reset();

    document.getElementById("media-id").value = "";

    document.getElementById("creator-form-title").textContent =
        "Tambahkan Media Baru";

    document.getElementById("creator-submit").textContent =
        "Tambahkan Media";

    document.getElementById("creator-cancel").style.display =
        "none";

    const preview = document.getElementById("thumbnail-preview");

    preview.hidden = true;
    preview.removeAttribute("src");

    document.getElementById("thumbnail-info").textContent = "";
    document.getElementById("creator-message").textContent = "";

    if (creatorPreviewURL) {
        URL.revokeObjectURL(creatorPreviewURL);
        creatorPreviewURL = null;
    }
}

// Validasi form
function validateCreatorForm() {
    const title = document.getElementById("title").value.trim();
    const type = document.getElementById("type").value;
    const genre = document.getElementById("genre").value.trim();
    const year = Number(document.getElementById("year").value);
    const thumbnail = document.getElementById("thumbnail").files[0];
    const mediaId = document.getElementById("media-id").value;

    if (!title || !type || !genre || !year) {
        return "Semua data media wajib diisi.";
    }

    if (!["Anime", "Film"].includes(type)) {
        return "Jenis media harus Anime atau Film.";
    }

    if (year < 1900 || year > 2100) {
        return "Tahun rilis tidak valid.";
    }

    if (!mediaId && !thumbnail) {
        return "Silakan pilih gambar thumbnail.";
    }

    if (thumbnail) {
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(thumbnail.type)) {
            return "Format gambar harus JPG, PNG, atau WEBP.";
        }

        if (thumbnail.size > 2 * 1024 * 1024) {
            return "Ukuran gambar maksimal 2 MB.";
        }
    }

    return null;
}

// Tambah dan update media
async function handleCreatorSubmit(event) {
    event.preventDefault();

    const errorMessage = validateCreatorForm();

    if (errorMessage) {
        showCreatorMessage(errorMessage);
        return;
    }

    const mediaId = document.getElementById("media-id").value;
    const button = document.getElementById("creator-submit");

    const formData = new FormData();

    formData.append(
        "title",
        document.getElementById("title").value.trim()
    );

    formData.append(
        "type",
        document.getElementById("type").value
    );

    formData.append(
        "genre",
        document.getElementById("genre").value.trim()
    );

    formData.append(
        "year",
        document.getElementById("year").value
    );

    const thumbnail = document.getElementById("thumbnail").files[0];

    if (thumbnail) {
        formData.append("thumbnail", thumbnail);
    }

    button.disabled = true;
    button.textContent = "Mengunggah...";

    try {
        if (mediaId) {
            await MediaAPI.update(mediaId, formData);

            showCreatorMessage(
                "Media berhasil diperbarui.",
                "success"
            );
        } else {
            await MediaAPI.create(formData);

            showCreatorMessage(
                "Media dan thumbnail berhasil ditambahkan.",
                "success"
            );
        }

        resetCreatorForm();

        await loadCreatorMedia();

    } catch (error) {
        console.error("Upload media error:", error);

        const errors = error.data?.errors;

        if (errors) {
            const firstError = Object.values(errors).flat()[0];

            showCreatorMessage(firstError || error.message);
        } else {
            showCreatorMessage(error.message || "Gagal mengunggah media.");
        }

    } finally {
        button.disabled = false;

        button.textContent = document.getElementById("media-id").value
            ? "Simpan Perubahan"
            : "Tambahkan Media";
    }
}

// Edit media
async function editCreatorMedia(id) {
    try {
        const response = await MediaAPI.getById(id);
        const media = getMediaItem(response);

        document.getElementById("media-id").value = media.id;
        document.getElementById("title").value = media.title ?? "";
        document.getElementById("type").value = media.type ?? "";
        document.getElementById("genre").value = media.genre ?? "";
        document.getElementById("year").value = media.year ?? "";

        document.getElementById("creator-form-title").textContent =
            "Edit Media";

        document.getElementById("creator-submit").textContent =
            "Simpan Perubahan";

        document.getElementById("creator-cancel").style.display =
            "inline-block";

        const preview = document.getElementById("thumbnail-preview");

        if (media.thumbnail) {
            preview.src = creatorThumbnailUrl(media.thumbnail);
            preview.hidden = false;

            document.getElementById("thumbnail-info").textContent =
                "Thumbnail saat ini. Pilih gambar baru jika ingin menggantinya.";
        }

        document.getElementById("creator-form").scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {
        alert(error.message);
    }
}

// Hapus media
async function deleteCreatorMedia(id) {
    if (!confirm("Yakin ingin menghapus media ini?")) return;

    try {
        await MediaAPI.delete(id);

        showCreatorMessage("Media berhasil dihapus.", "success");

        await loadCreatorMedia();

    } catch (error) {
        showCreatorMessage(error.message);
    }
}

// Inisialisasi halaman
document.addEventListener("DOMContentLoaded", async () => {
    const form = document.getElementById("creator-form");

    if (!form) return;

    if (!checkCreatorAccess()) return;

    form.addEventListener("submit", handleCreatorSubmit);

    document.getElementById("creator-cancel")
        .addEventListener("click", resetCreatorForm);

    setupThumbnailPreview();

    await loadCreatorMedia();
});
