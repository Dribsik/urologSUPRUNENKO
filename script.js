/* =========================================================
   UROLOG SUPRUNENKO
   GLOBAL JAVASCRIPT
========================================================= */


/* =========================================================
   THEME
========================================================= */

const themeToggle = document.getElementById("themeToggle");

function loadTheme() {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark-mode");

        if (themeToggle) {
            themeToggle.textContent = "☀️";
        }

    } else {

        document.body.classList.remove("dark-mode");

        if (themeToggle) {
            themeToggle.textContent = "🌙";
        }

    }
}

loadTheme();


if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        const isDark =
            document.body.classList.contains("dark-mode");

        localStorage.setItem(
            "theme",
            isDark ? "dark" : "light"
        );

        themeToggle.textContent =
            isDark ? "☀️" : "🌙";

    });

}


/* =========================================================
   COOKIE
========================================================= */

const cookieBanner =
    document.getElementById("cookieBanner");

const acceptCookies =
    document.getElementById("acceptCookies");

const rejectCookies =
    document.getElementById("rejectCookies");

const cookieChoice =
    localStorage.getItem("cookieChoice");

if (cookieBanner && cookieChoice) {

    cookieBanner.classList.add("hidden");

}


if (acceptCookies) {

    acceptCookies.addEventListener("click", () => {

        localStorage.setItem(
            "cookieChoice",
            "accepted"
        );

        cookieBanner.classList.add("hidden");

    });

}


if (rejectCookies) {

    rejectCookies.addEventListener("click", () => {

        localStorage.setItem(
            "cookieChoice",
            "rejected"
        );

        cookieBanner.classList.add("hidden");

    });

}


/* =========================================================
   PERSONAL CABINET
========================================================= */

const PROFILE_KEY = "urologProfile";


function getProfile() {

    const profile =
        localStorage.getItem(PROFILE_KEY);

    if (!profile) {
        return null;
    }

    try {

        return JSON.parse(profile);

    } catch {

        localStorage.removeItem(PROFILE_KEY);

        return null;

    }

}


function saveProfile(profile) {

    localStorage.setItem(
        PROFILE_KEY,
        JSON.stringify(profile)
    );

}


function deleteProfile() {

    localStorage.removeItem(PROFILE_KEY);

}


/* =========================================================
   UPDATE CABINET LINK
========================================================= */

const cabinetLink =
    document.getElementById("cabinetLink");

if (cabinetLink) {

    const profile = getProfile();

    if (profile) {

        cabinetLink.innerHTML =
            "👤 " +
            (profile.name
                ? profile.name.split(" ")[0]
                : "Кабінет");

    }

}


/* =========================================================
   CABINET PAGE
========================================================= */

const authBlock =
    document.getElementById("authBlock");

const dashboard =
    document.getElementById("dashboard");


function updateCabinet() {

    if (!authBlock || !dashboard) {
        return;
    }

    const profile = getProfile();

    if (!profile) {

        authBlock.classList.remove("hidden");

        dashboard.classList.add("hidden");

        return;

    }

    authBlock.classList.add("hidden");

    dashboard.classList.remove("hidden");


    const userName =
        document.getElementById("userName");

    const displayName =
        document.getElementById("displayName");

    const displayPhone =
        document.getElementById("displayPhone");

    const displayEmail =
        document.getElementById("displayEmail");


    if (userName) {
        userName.textContent =
            profile.name || "Користувач";
    }

    if (displayName) {
        displayName.textContent =
            profile.name || "—";
    }

    if (displayPhone) {
        displayPhone.textContent =
            profile.phone || "—";
    }

    if (displayEmail) {
        displayEmail.textContent =
            profile.email || "Не вказано";
    }

}


updateCabinet();


/* =========================================================
   CREATE PROFILE
========================================================= */

const profileForm =
    document.getElementById("profileForm");

if (profileForm) {

    profileForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document
                    .getElementById("profileName")
                    .value
                    .trim();

            const phone =
                document
                    .getElementById("profilePhone")
                    .value
                    .trim();

            const email =
                document
                    .getElementById("profileEmail")
                    .value
                    .trim();


            if (!name || !phone) {

                alert(
                    "Будь ласка, заповніть ім’я та номер телефону."
                );

                return;

            }


            saveProfile({
                name: name,
                phone: phone,
                email: email
            });


            updateCabinet();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });


        }
    );

}


/* =========================================================
   EDIT PROFILE
========================================================= */

const editProfile =
    document.getElementById("editProfile");

const editBox =
    document.getElementById("editBox");

const editForm =
    document.getElementById("editForm");

const cancelEdit =
    document.getElementById("cancelEdit");


if (editProfile && editBox) {

    editProfile.addEventListener(
        "click",
        () => {

            const profile = getProfile();

            if (!profile) {
                return;
            }


            document.getElementById("editName").value =
                profile.name || "";

            document.getElementById("editPhone").value =
                profile.phone || "";

            document.getElementById("editEmail").value =
                profile.email || "";


            editBox.classList.remove("hidden");

            editBox.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }
    );

}


if (cancelEdit && editBox) {

    cancelEdit.addEventListener(
        "click",
        () => {

            editBox.classList.add("hidden");

        }
    );

}


if (editForm) {

    editForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document
                    .getElementById("editName")
                    .value
                    .trim();

            const phone =
                document
                    .getElementById("editPhone")
                    .value
                    .trim();

            const email =
                document
                    .getElementById("editEmail")
                    .value
                    .trim();


            if (!name || !phone) {

                alert(
                    "Ім’я та телефон є обов’язковими."
                );

                return;

            }


            saveProfile({
                name: name,
                phone: phone,
                email: email
            });


            editBox.classList.add("hidden");

            updateCabinet();


            alert(
                "Дані профілю успішно збережено."
            );

        }
    );

}


/* =========================================================
   LOGOUT
========================================================= */

const logoutButton =
    document.getElementById("logoutButton");

if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        () => {

            const confirmed =
                confirm(
                    "Ви дійсно хочете вийти з кабінету?"
                );


            if (!confirmed) {
                return;
            }


            deleteProfile();

            updateCabinet();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}


/* =========================================================
   AUTO-FILL APPOINTMENT FORM
========================================================= */

const appointmentName =
    document.getElementById("name");

const appointmentPhone =
    document.getElementById("phone");

const appointmentEmail =
    document.getElementById("email");


if (
    appointmentName ||
    appointmentPhone ||
    appointmentEmail
) {

    const profile = getProfile();

    if (profile) {

        if (appointmentName) {
            appointmentName.value =
                profile.name || "";
        }

        if (appointmentPhone) {
            appointmentPhone.value =
                profile.phone || "";
        }

        if (appointmentEmail) {
            appointmentEmail.value =
                profile.email || "";
        }

    }

}