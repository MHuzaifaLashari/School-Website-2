const App = (() => {
    const STORAGE_KEY = "smiu_university_data";
    let state = { user: null, data: null };

    function load() {
        const raw = localStorage.getItem(STORAGE_KEY);
        state.data = raw ? JSON.parse(raw) : null;
        if (!state.data) {
            state.data = {
                users: [
                    { id: 1, name: "Admin User", email: "admin@smiu.edu.pk", password: "admin123", role: "admin" },
                    { id: 2, name: "Ahmed Student", email: "student@smiu.edu.pk", password: "student123", role: "student" },
                    { id: 3, name: "Dr. Fatima", email: "instructor@smiu.edu.pk", password: "instructor123", role: "instructor" }
                ],
                departments: [
                    { id: 1, name: "Computer Science", code: "CS", icon: "💻", description: "Software engineering, AI, cybersecurity, and data science programs." },
                    { id: 2, name: "Business Administration", code: "BA", icon: "📊", description: "Management, finance, marketing, and entrepreneurship programs." },
                    { id: 3, name: "Environmental Sciences", code: "EVS", icon: "🌿", description: "Environmental management, sustainability, and ecology programs." },
                    { id: 4, name: "Education", code: "EDU", icon: "🎓", description: "Teacher training, curriculum development, and educational leadership." },
                    { id: 5, name: "Law", code: "LAW", icon: "⚖️", description: "Legal studies, constitutional law, and jurisprudence programs." }
                ],
                courses: [
                    {
                        id: 101, title: "Introduction to Programming", code: "CS101", category: "Computer Science", level: "Beginner",
                        instructor: "Dr. Fatima Ahmed", duration: "12 weeks", price: 15000, image: "💻", published: true,
                        description: "Learn the fundamentals of programming using JavaScript, including variables, functions, and control flow.",
                        modules: [
                            { id: 1, title: "Getting Started", lessons: [{ id: 101, title: "Setting Up Your Environment", duration: "15 min" }, { id: 102, title: "Your First JavaScript Program", duration: "20 min" }] },
                            { id: 2, title: "Variables and Data Types", lessons: [{ id: 201, title: "Strings and Numbers", duration: "25 min" }, { id: 202, title: "Booleans and Null", duration: "20 min" }] }
                        ]
                    },
                    {
                        id: 102, title: "Web Development Fundamentals", code: "WD101", category: "Computer Science", level: "Beginner",
                        instructor: "Ahmed Khan", duration: "10 weeks", price: 18000, image: "🌐", published: true,
                        description: "Build responsive websites with HTML, CSS, and modern JavaScript.",
                        modules: [
                            { id: 3, title: "HTML Basics", lessons: [{ id: 301, title: "HTML Structure", duration: "30 min" }, { id: 302, title: "Forms and Inputs", duration: "25 min" }] },
                            { id: 4, title: "CSS Styling", lessons: [{ id: 401, title: "Selectors and Box Model", duration: "30 min" }, { id: 402, title: "Flexbox and Grid", duration: "35 min" }] }
                        ]
                    },
                    {
                        id: 103, title: "Database Systems", code: "CS301", category: "Computer Science", level: "Intermediate",
                        instructor: "Dr. Sara Malik", duration: "14 weeks", price: 20000, image: "🗄️", published: true,
                        description: "Relational database design, SQL, and database management.",
                        modules: [
                            { id: 5, title: "SQL Fundamentals", lessons: [{ id: 501, title: "Queries and Joins", duration: "40 min" }, { id: 502, title: "Database Design", duration: "35 min" }] }
                        ]
                    },
                    {
                        id: 104, title: "Financial Accounting", code: "BA201", category: "Business Admin", level: "Beginner",
                        instructor: "Prof. Usman Tariq", duration: "12 weeks", price: 14000, image: "💰", published: true,
                        description: "Principles of accounting, financial statements, and bookkeeping.",
                        modules: [
                            { id: 6, title: "Accounting Basics", lessons: [{ id: 601, title: "Debits and Credits", duration: "30 min" }, { id: 602, title: "Financial Statements", duration: "35 min" }] }
                        ]
                    },
                    {
                        id: 105, title: "Environmental Sustainability", code: "EVS101", category: "Environmental Sciences", level: "Beginner",
                        instructor: "Dr. Aisha Rehman", duration: "10 weeks", price: 13000, image: "🌿", published: false,
                        description: "Sustainable development and environmental conservation.",
                        modules: [
                            { id: 7, title: "Sustainability Intro", lessons: [{ id: 701, title: "Climate Change Basics", duration: "30 min" }] }
                        ]
                    }
                ],
                enrollments: [],
                pages: [],
                news: [
                    { id: 201, title: "SMIU Hosts Annual Tech Conference 2026", excerpt: "Join us for a two-day event featuring industry leaders, workshops, and student project showcases.", date: "2026-11-15", published: true },
                    { id: 202, title: "New Computer Science Lab Inaugurated", excerpt: "The state-of-the-art computing lab is now open for all CS students with high-end workstations.", date: "2026-10-20", published: true },
                    { id: 203, title: "Admissions Open for Fall 2026", excerpt: "Applications are now being accepted for undergraduate and graduate programs. Apply before the deadline.", date: "2026-09-05", published: true },
                    { id: 204, title: "Research Grant Awarded to Faculty", excerpt: "SMIU faculty receive a major research grant for renewable energy studies.", date: "2026-08-12", published: false }
                ],
                events: []
            };
            save();
        }
    }

    function save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
    }

    function getCurrentUser() { return state.user; }
    function setUser(user) { state.user = user; }
    function logout() { state.user = null; if (typeof router !== "undefined") router.navigate("index.html"); }

    function authenticate(email, password) {
        const user = state.data.users.find(u => u.email === email && u.password === password);
        if (user) { const { password: _, ...safe } = user; setUser(safe); return true; }
        return false;
    }

    function register(name, email, password, role = "student") {
        if (state.data.users.find(u => u.email === email)) return false;
        const newUser = { id: Date.now(), name, email, password, role };
        state.data.users.push(newUser); save();
        const { password: _, ...safe } = newUser; setUser(safe);
        return true;
    }

    function isAuthenticated() { return !!state.user; }
    function isAdmin() { return state.user && state.user.role === "admin"; }
    function isInstructor() { return state.user && (state.user.role === "instructor" || state.user.role === "admin"); }

    function getDepartments() { return state.data.departments; }
    function getDepartment(id) { return state.data.departments.find(d => d.id === id); }
    function getCourses() { return state.data.courses; }
    function getCourse(id) { return state.data.courses.find(c => c.id === id); }

    function addCourse(course) {
        course.id = Date.now();
        course.published = course.published === "true" || course.published === true;
        course.modules = course.modules || [];
        state.data.courses.push(course); save(); return course;
    }

    function updateCourse(id, updates) {
        const idx = state.data.courses.findIndex(c => c.id === id);
        if (idx === -1) return false;
        state.data.courses[idx] = { ...state.data.courses[idx], ...updates }; save(); return true;
    }

    function deleteCourse(id) {
        state.data.courses = state.data.courses.filter(c => c.id !== id);
        state.data.enrollments = state.data.enrollments.filter(e => e.courseId !== id); save();
    }

    function getEnrollments(userId) { return state.data.enrollments.filter(e => e.userId === userId); }

    function enroll(userId, courseId) {
        if (state.data.enrollments.find(e => e.userId === userId && e.courseId === courseId)) return false;
        state.data.enrollments.push({ userId, courseId, progress: 0, grade: null, enrolledAt: new Date().toISOString(), completedLessons: [] });
        save(); return true;
    }

    function getProgress(userId, courseId) {
        const e = state.data.enrollments.find(x => x.userId === userId && x.courseId === courseId);
        return e ? e.progress : 0;
    }

    function markLessonCompleted(userId, courseId, lessonId) {
        const e = state.data.enrollments.find(x => x.userId === userId && x.courseId === courseId);
        if (!e) return 0;
        if (!e.completedLessons) e.completedLessons = [];
        if (!e.completedLessons.includes(lessonId)) e.completedLessons.push(lessonId);
        const course = getCourse(courseId);
        const total = course.modules.reduce((s, m) => s + m.lessons.length, 0);
        const pct = total > 0 ? Math.round((e.completedLessons.length / total) * 100) : 0;
        e.progress = pct; save(); return pct;
    }

    function getPages() { return state.data.pages; }
    function getNews() { return state.data.news; }
    function getEvents() { return state.data.events; }

    function showAlert(containerId, message, type = "info") {
        const container = document.getElementById(containerId);
        if (!container) return;
        const div = document.createElement("div");
        div.className = `alert alert-${type}`; div.textContent = message;
        container.prepend(div); setTimeout(() => div.remove(), 4000);
    }

    function formatCurrency(n) { return new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR" }).format(n); }

    return {
        load, getCurrentUser, setUser, logout,
        authenticate, register, isAuthenticated, isAdmin, isInstructor,
        getDepartments, getDepartment, getCourses, getCourse, addCourse, updateCourse, deleteCourse,
        getEnrollments, enroll, getProgress, markLessonCompleted,
        getPages, getNews, getEvents, showAlert, formatCurrency
    };
})();
