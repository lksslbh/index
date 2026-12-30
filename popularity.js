'use strict';
// Offline fallback for profiles only. npm /latest and GitHub /repos/{owner}/{repo} on 30 Dec 2026 UTC.
// npm /downloads/point totals checked against /downloads/range for each package.
// Releases count listed x.y.z versions published in the year ending 29 Dec UTC.
// Direct dependencies and non-root package paths come from the install evidence,
// browser checks from the separate implementation report for the same suite.
const projectStats={
  "captured": "2026-12-30",
  "start": "2026-11-30",
  "end": "2026-12-29",
  "previousStart": "2026-10-31",
  "previousEnd": "2026-11-29",
  "projects": {
    "krate": {
      "repo": "kratejs/krate",
      "stars": 3,
      "forks": 2,
      "package": "@krate/core",
      "downloads": 6773,
      "previous": 5422,
      "releases": 13,
      "direct": [
        "@krate/core",
        "@krate/runtime",
        "preact"
      ],
      "locked": 11,
      "checks": 108,
      "pushed": "2026-12-30",
      "archived": false,
      "language": "Go",
      "license": "Apache-2.0",
      "created": "2026",
      "version": "0.6.0",
      "daily": [513,181,49,27,186,158,15,238,355,90,15,438,251,144,68,407,85,40,41,250,38,220,449,562,473,270,362,338,177,333]
    },
    "astro": {
      "repo": "withastro/astro",
      "stars": 65045,
      "forks": 4022,
      "package": "astro",
      "downloads": 61170788,
      "previous": 50510758,
      "releases": 116,
      "direct": [
        "@astrojs/node",
        "@astrojs/react",
        "astro",
        "react",
        "react-dom"
      ],
      "locked": 312,
      "checks": 108,
      "pushed": "2026-12-30",
      "archived": false,
      "language": "TypeScript",
      "license": null,
      "created": "2021",
      "version": "7.5.5",
      "daily": [2038713,2217837,2084483,2103412,2027161,1471373,1512687,2168693,2131251,2123019,2167631,2093031,1568008,1507664,2298692,2272356,2276954,2189176,2144898,1487594,1505471,2255318,2690722,2608265,2231275,1927007,1779675,1748333,2288569,2251520]
    },
    "nuxt": {
      "repo": "nuxt/nuxt",
      "stars": 61189,
      "forks": 5884,
      "package": "nuxt",
      "downloads": 16514929,
      "previous": 14168043,
      "releases": 29,
      "direct": [
        "nuxt",
        "vue",
        "vue-router"
      ],
      "locked": 543,
      "checks": 108,
      "pushed": "2026-12-30",
      "archived": false,
      "language": "TypeScript",
      "license": "MIT",
      "created": "2016",
      "version": "4.7.1",
      "daily": [636290,687465,654091,652411,579583,290332,311474,658201,646357,654330,677421,595479,320376,298342,639024,662940,676747,700308,603515,311779,317513,661100,724013,691456,538854,438041,367854,351410,583243,584980]
    },
    "next-js": {
      "repo": "vercel/next.js",
      "stars": 144192,
      "forks": 32178,
      "package": "next",
      "downloads": 411917510,
      "previous": 384824156,
      "releases": 65,
      "direct": [
        "next",
        "react",
        "react-dom"
      ],
      "locked": 66,
      "checks": 108,
      "pushed": "2026-12-30",
      "archived": false,
      "language": "JavaScript",
      "license": "MIT",
      "created": "2016",
      "version": "16.5.3",
      "daily": [14085951,16268854,15384213,15379525,14219681,8947568,8771610,14997342,15421882,15475770,15480109,14401768,9712187,9119829,15682348,16111511,16121147,15472125,14006353,9209304,9120860,15148495,17952804,17546270,14612743,11818854,10674090,10931758,14877547,14965012]
    },
    "react-router": {
      "repo": "remix-run/react-router",
      "stars": 56673,
      "forks": 11000,
      "package": "react-router",
      "downloads": 359656986,
      "previous": 319403155,
      "releases": 37,
      "direct": [
        "@react-router/dev",
        "@react-router/serve",
        "isbot",
        "react",
        "react-dom",
        "react-router",
        "vite"
      ],
      "locked": 191,
      "checks": 108,
      "pushed": "2026-12-30",
      "archived": false,
      "language": "TypeScript",
      "license": "MIT",
      "created": "2014",
      "version": "8.5.5",
      "daily": [13370448,15686543,14661758,14403097,13300705,7322609,7233061,14153036,14584971,14676961,14526989,12960027,7198286,7267386,14260644,14912791,14753927,14399006,12989614,7210409,7087792,13096829,15259943,14432169,11352515,8600251,7929114,7900902,11845525,12279678]
    },
    "sveltekit": {
      "repo": "sveltejs/kit",
      "stars": 20962,
      "forks": 2446,
      "package": "@sveltejs/kit",
      "downloads": 23095886,
      "previous": 20707046,
      "releases": 62,
      "direct": [
        "@sveltejs/adapter-node",
        "@sveltejs/adapter-static",
        "@sveltejs/kit",
        "@sveltejs/vite-plugin-svelte",
        "svelte",
        "vite"
      ],
      "locked": 74,
      "checks": 108,
      "pushed": "2026-12-30",
      "archived": false,
      "language": "JavaScript",
      "license": "MIT",
      "created": "2020",
      "version": "3.7.0",
      "daily": [750398,842296,808537,839566,826205,560798,532832,857769,908367,907460,876361,814207,549064,492338,857325,923864,934258,911928,818874,541139,527226,814653,1008500,947132,763962,701131,634757,596401,788588,759950]
    },
    "vite-react": {
      "repo": "vitejs/vite",
      "stars": 85149,
      "forks": 9355,
      "package": "vite",
      "downloads": 1360374077,
      "previous": 1143402831,
      "releases": 58,
      "direct": [
        "react",
        "react-dom",
        "vite"
      ],
      "locked": 45,
      "checks": 108,
      "pushed": "2026-12-30",
      "archived": false,
      "language": "TypeScript",
      "license": "MIT",
      "created": "2020",
      "version": "8.4.6",
      "daily": [46618244,53137484,50991915,51171832,47288492,29843532,29624543,50181300,51609223,52194852,51944615,47872436,31214660,30471100,52083100,54346236,54209563,53036596,47463489,30650993,30084539,49553371,57925237,56271772,46755244,37620361,34274134,34834496,47855463,49245255]
    }
  }
};
