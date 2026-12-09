/**
 * Simple router for single-page navigation between HTML files.
 * Since we're using separate HTML files, this handles shared nav state.
 */
const router = (() => {
    const pages = {
        "home": "index.html",
        "about": "about.html",
        "courses": "courses.html",
        "course": "course.html",
        "dashboard": "dashboard.html",
        "login": "login.html",
        "register": "register.html",
        "admin": "admin.html"
    };

    function navigate(page, id) {
        if (page === "course" && id) {
            window.location.href = `course.html?id=${id}`;
        } else if (pages[page]) {
            window.location.href = pages[page];
        } else {
            window.location.href = pages["home"];
        }
    }

    function getCurrentPage() {
        const path = window.location.pathname.split("/").pop();
        for (const [name, file] of Object.entries(pages)) {
            if (path === file || path === "") return name;
        }
        return "home";
    }

    function getUrlParam(param) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(param);
    }

    return { navigate, getCurrentPage, getUrlParam };
})();