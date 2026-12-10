
const wrapper = document.querySelector(".wrapper");
const toggleButton = document.getElementById("toggleSidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

// Sidebar collapse / expand
toggleButton.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
        wrapper.classList.toggle("mobile-open");
    } else {
        wrapper.classList.toggle("collapsed");
    }
});

// Close mobile sidebar
sidebarOverlay.addEventListener("click", () => {
    wrapper.classList.remove("mobile-open");
});

// Submenus
document.querySelectorAll(".has-submenu > a").forEach(link => {

    link.addEventListener("click", event => {
        event.preventDefault();

        link.parentElement.classList.toggle("open");
    });

});

// Search menu
const searchInput = document.querySelector(".sidebar-search input");

searchInput.addEventListener("input", () => {

    const search = searchInput.value.toLowerCase().trim();

    document.querySelectorAll(".menu-item").forEach(item => {

        const matches = item.textContent.toLowerCase().includes(search);

        item.style.display = matches ? "" : "none";

        if (item.classList.contains("has-submenu")) {
            if (search && matches) {
                item.classList.add("open");
            } else if (!search) {
                item.classList.remove("open");
            }
        }

    });

});


// =====================================
// URL ROUTING FOR IFRAME APPLICATIONS
// =====================================


const contentFrame = document.getElementById('contentFrame');

const routeMap = {
    '/dashboard': 'pages/dashboard.html',
    '/tasks': 'apps/to-do-list/index.html',
    '/excel-to-word': 'apps/excel-to-word/index.html',
    '/employee-files': 'apps/word-register/dist/word-register.html',
    '/employees': 'apps/word-register/dist/employees.html',
    '/add-employee': 'apps/word-register/dist/add-employee.html',
    '/educations': 'apps/word-register/dist/educations.html',
    '/add-education': 'apps/word-register/dist/add-education.html',
    '/education-types': 'apps/word-register/dist/education-types.html',
    '/add-education-type': 'apps/word-register/dist/add-education-type.html',
    '/word-register': 'apps/word-register/dist/word-register.html',
    '/tablets': 'apps/calculations/pages/dashboard.html',
    '/average-mass-total': 'apps/calculations/pages/average-mass-total.html',
    '/average-mass-10': 'apps/calculations/pages/average-mass-10.html',
    '/average-mass-20': 'apps/calculations/pages/average-mass-20.html',
    '/assay': 'apps/calculations/pages/assay.html',
    '/dissolution': 'apps/calculations/pages/dissolution.html',
    '/uniformity': 'apps/calculations/pages/uniformity.html',
    '/bulls-and-cows': 'apps/bulls-and-cows/index.html'
};



const routeConfig = {
    '/dashboard': {
        title: 'Dashboard',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' }
        ]
    },

    '/tasks': {
        title: 'Tasks',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Tasks' }
        ]
    },

    '/excel-to-word': {
        title: 'Excel to Word',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Excel to Word' }
        ]
    },

    '/employees': {
        title: 'Employees',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Employee Files', route: '/word-register' },
            { label: 'Employees' }
        ]
    },

    '/add-employee': {
        title: 'Add Employee',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Employee Files', route: '/word-register' },
            { label: 'Add Employee' }
        ]
    },

    '/educations': {
        title: 'Educations',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Employee Files', route: '/word-register' },
            { label: 'Educations' }
        ]
    },

    '/add-education': {
        title: 'Add Education',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Employee Files', route: '/word-register' },
            { label: 'Add Education' }
        ]
    },

    '/education-types': {
        title: 'Education Types',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Employee Files', route: '/word-register' },
            { label: 'Education Types' }
        ]
    },

    '/add-education-type': {
        title: 'Add Education Type',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Employee Files', route: '/word-register' },
            { label: 'Add Education Type' }
        ]
    },

    '/word-register': {
        title: 'Create File',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Employee Files', route: '/word-register' },
            { label: 'Create File' }
        ]
    },

    '/tablets': {
        title: 'Tablets',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Tablets' }
        ]
    },

    '/average-mass-total': {
        title: 'Average Mass - Total',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Tablets', route: '/tablets' },
            { label: 'Average Mass' },
            { label: 'Total' }
        ]
    },

    '/average-mass-10': {
        title: 'Average Mass - 10',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Tablets', route: '/tablets' },
            { label: 'Average Mass' },
            { label: '10' }
        ]
    },

    '/average-mass-20': {
        title: 'Average Mass - 20',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Tablets', route: '/tablets' },
            { label: 'Average Mass' },
            { label: '20' }
        ]
    },

    '/assay': {
        title: 'Assay',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Tablets', route: '/tablets' },
            { label: 'Assay' }
        ]
    },

    '/dissolution': {
        title: 'Dissolution',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Tablets', route: '/tablets' },
            { label: 'Dissolution' }
        ]
    },

    '/uniformity': {
        title: 'Uniformity',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Tablets', route: '/tablets' },
            { label: 'Uniformity' }
        ]
    },

    '/bulls-and-cows': {
        title: 'Bulls and Cows',
        breadcrumb: [
            { label: 'Dashboard', route: '/dashboard' },
            { label: 'Bulls and Cows' }
        ]
    }
};


function updateBreadcrumb(route) {

    const container = document.getElementById('breadcrumb');
    const config = routeConfig[route];

    if (!container || !config) return;

    container.replaceChildren();

    config.breadcrumb.forEach((item, index) => {

        if (index > 0) {

            const separator = document.createElement('span');

            separator.className = 'breadcrumb-separator';
            separator.textContent = '/';

            container.appendChild(separator);
        }

        const isLast = index === config.breadcrumb.length - 1;

        if (item.route && !isLast) {

            const link = document.createElement('button');

            link.type = 'button';
            link.className = 'breadcrumb-link';
            link.textContent = item.label;

            link.addEventListener('click', () => {
                navigateTo(item.route);
            });

            container.appendChild(link);

        } else {

            const element = document.createElement('span');

            element.className = 'breadcrumb-item current';
            element.textContent = item.label;

            container.appendChild(element);
        }

    });

}


let frameController = null;


// =====================================
// UPDATE ACTIVE MENU
// =====================================


function updateActiveMenu(route) {

    // Remove old active states
    document.querySelectorAll('.sidebar-menu .menu-item')
        .forEach(item => {
            item.classList.remove('active');
        });

    // Find current route
    const activeLink = document.querySelector(
        `.sidebar-menu a[data-route="${route}"]`
    );

    if (!activeLink) return;

    // Activate current item
    const activeItem = activeLink.closest('.menu-item');

    if (activeItem) {
        activeItem.classList.add('active');
    }

    // Open all parent submenus
    let parent = activeItem?.parentElement;

    while (parent) {

        if (parent.classList?.contains('has-submenu')) {
            parent.classList.add('open');
        }

        parent = parent.parentElement;
    }
}

// =====================================
// NAVIGATION
// =====================================


function navigateTo(route, updateHistory = true) {

    const page = routeMap[route];

    if (!page) {
        console.error('Unknown route:', route);
        return;
    }

    // Avoid unnecessary reload
    const currentRoute = history.state?.route;

    if (currentRoute === route && !updateHistory) {
        updateActiveMenu(route);
        updateBreadcrumb(route);
        return;
    }

    // Load application
    contentFrame.src = page;

    // Update browser history
    if (updateHistory) {
        history.pushState({ route }, '', route);
    }

    // Update interface
    updateActiveMenu(route);
    updateBreadcrumb(route);
}

// =====================================
// MAIN INDEX NAVIGATION
// =====================================

document.addEventListener('click', function(event) {

    const link = event.target.closest('a[data-route]');

    if (!link) return;

    event.preventDefault();

    navigateTo(link.dataset.route);

});


// =====================================
// IFRAME NAVIGATION
// Dashboard and other applications
// =====================================

contentFrame.addEventListener('load', function() {

    if (frameController) {
        frameController.abort();
    }

    frameController = new AbortController();

    try {

        const frameDocument = contentFrame.contentDocument;

        if (!frameDocument) return;

        frameDocument.addEventListener('click', function(event) {

            const link = event.target.closest('a[data-route]');

            if (!link) return;

            event.preventDefault();

            navigateTo(link.dataset.route);

        }, {
            signal: frameController.signal
        });

    } catch (error) {

        console.error('Iframe navigation error:', error);

    }

});


// =====================================
// BROWSER BACK / FORWARD
// =====================================

window.addEventListener('popstate', function(event) {

    const route = event.state?.route || '/dashboard';

    navigateTo(route, false);

});


// =====================================
// INITIAL ROUTE
// =====================================

const initialRoute = routeMap[location.pathname]
    ? location.pathname
    : '/dashboard';

navigateTo(initialRoute, false);

history.replaceState(
    { route: initialRoute },
    '',
    initialRoute
);