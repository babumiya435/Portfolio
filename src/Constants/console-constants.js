const LANGUAGES = Object.freeze({
    JAVASCRIPT: "JAVASCRIPT",
    TYPESCRIPT: "TYPESCRIPT",
    PYTHON: "PYTHON",
});

const LANGUAGES_IFRAMES = Object.freeze({
    JAVASCRIPT: "https://stackblitz.com/edit/stackblitz-starters-nmjzns?embed=1&file=index.js",
    TYPESCRIPT: "https://stackblitz.com/edit/vitejs-vite-6nczlt?embed=1&file=index.html",
    PYTHON: "https://stackblitz.com/edit/secret-python-kjdhzt?embed=1&file=main.py",
});

const LanguagesMap = new Map([
    [LANGUAGES.JAVASCRIPT, LANGUAGES_IFRAMES.JAVASCRIPT],
    [LANGUAGES.TYPESCRIPT, LANGUAGES_IFRAMES.TYPESCRIPT],
    [LANGUAGES.PYTHON, LANGUAGES_IFRAMES.PYTHON],
]);

const UI_FRAMEWORKS = Object.freeze({
    NATIVEJS: "NATIVEJS",
    ANGULAR: "ANGULAR",
    REACTJS_WITH_JS: "REACTJS_WITH_JS",
    REACTJS_WITH_TS: "REACTJS_WITH_TS",
    VUE_WITH_JS: "VUE_WITH_JS",
    VUE_WITH_TS: "VUE_WITH_TS",
    SVELTE_WITH_JS: "SVELTE_WITH_JS",
    SVELTE_WITH_TS: "SVELTE_WITH_TS",
});

const UI_FRAMEWORKS_IFRAMES = Object.freeze({
    NATIVEJS: "https://stackblitz.com/edit/stackblitz-starters-qqgpit?embed=1&file=index.html",
    ANGULAR: "https://stackblitz.com/edit/stackblitz-starters-mjuz78?embed=1&file=src%2Findex.html",
    REACTJS_WITH_JS: "https://stackblitz.com/edit/vitejs-vite-cgq3tt?embed=1&file=index.html",
    REACTJS_WITH_TS: "https://stackblitz.com/edit/vitejs-vite-v2gicm?embed=1&file=index.html",
    VUE_WITH_JS: "https://stackblitz.com/edit/vitejs-vite-mx5tql?embed=1&file=index.html",
    VUE_WITH_TS: "https://stackblitz.com/edit/vitejs-vite-wystdg?embed=1&file=index.html",
    SVELTE_WITH_JS: "https://stackblitz.com/edit/vitejs-vite-txutla?embed=1&file=index.html",
    SVELTE_WITH_TS: "https://stackblitz.com/edit/vitejs-vite-kufach?embed=1&file=index.html",
});

const UIFrameworksMap = new Map([
    [UI_FRAMEWORKS.NATIVEJS, UI_FRAMEWORKS_IFRAMES.NATIVEJS],
    [UI_FRAMEWORKS.ANGULAR, UI_FRAMEWORKS_IFRAMES.ANGULAR],
    [UI_FRAMEWORKS.REACTJS_WITH_JS, UI_FRAMEWORKS_IFRAMES.REACTJS_WITH_JS],
    [UI_FRAMEWORKS.REACTJS_WITH_TS, UI_FRAMEWORKS_IFRAMES.REACTJS_WITH_TS],
    [UI_FRAMEWORKS.VUE_WITH_JS, UI_FRAMEWORKS_IFRAMES.VUE_WITH_JS],
    [UI_FRAMEWORKS.VUE_WITH_TS, UI_FRAMEWORKS_IFRAMES.VUE_WITH_TS],
    [UI_FRAMEWORKS.SVELTE_WITH_JS, UI_FRAMEWORKS_IFRAMES.SVELTE_WITH_JS],
    [UI_FRAMEWORKS.SVELTE_WITH_TS, UI_FRAMEWORKS_IFRAMES.SVELTE_WITH_TS],
]);

const BE_FRAMEWORKS = Object.freeze({
    EXPRESSJS: "EXPRESSJS",
    GRAPHQL: "GRAPHQL",
    GRAPHQL_SERVER: "GRAPHQL_SERVER",
    NESTJS: "NESTJS",
});

const BE_FRAMEWORKS_IFRAMES = Object.freeze({
    EXPRESSJS: "https://stackblitz.com/edit/stackblitz-starters-gmozkv?embed=1&file=README.md",
    GRAPHQL: "https://stackblitz.com/edit/stackblitz-starters-cza5le?embed=1&file=index.js",
    GRAPHQL_SERVER: "https://stackblitz.com/edit/stackblitz-starters-pjarm9?embed=1&file=package.json",
    NESTJS: "https://stackblitz.com/edit/nestjs-typescript-starter-bppddx?embed=1&file=README.md",
});

const BEFrameworksMap = new Map([
    [BE_FRAMEWORKS.EXPRESSJS, BE_FRAMEWORKS_IFRAMES.EXPRESSJS],
    [BE_FRAMEWORKS.GRAPHQL, BE_FRAMEWORKS_IFRAMES.GRAPHQL],
    [BE_FRAMEWORKS.GRAPHQL_SERVER, BE_FRAMEWORKS_IFRAMES.GRAPHQL_SERVER],
    [BE_FRAMEWORKS.NESTJS, BE_FRAMEWORKS_IFRAMES.NESTJS],
]);

const FULLSTACK_FRAMEWORKS = Object.freeze({
    NEXTJS: "NODEJS",
    SVELTEKIT: "EXPRESSJS",
});

const FULLSTACK_FRAMEWORKS_IFRAMES = Object.freeze({
    NEXTJS: "https://stackblitz.com/edit/stackblitz-starters-p7pwr9?embed=1&file=README.md",
    SVELTEKIT: "https://stackblitz.com/edit/sveltejs-kit-template-default-t4mdz3?embed=1&file=src%2Fapp.html",
});

const FullstackFrameworksMap = new Map([
    [FULLSTACK_FRAMEWORKS.EXPRESSJS, FULLSTACK_FRAMEWORKS_IFRAMES.EXPRESSJS],
    [FULLSTACK_FRAMEWORKS.GRAPHQL, FULLSTACK_FRAMEWORKS_IFRAMES.GRAPHQL],
]);


export {LANGUAGES, LanguagesMap, UI_FRAMEWORKS, UIFrameworksMap, BE_FRAMEWORKS, BEFrameworksMap, FULLSTACK_FRAMEWORKS, FullstackFrameworksMap};