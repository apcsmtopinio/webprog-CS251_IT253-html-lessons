const { createApp, ref, computed, onMounted, onBeforeUnmount } = Vue;

const PhotoGrid = {
  props: { items: { type: Array, required: true } },
  emits: ["select"],
  template: `
    <div class="gallery-grid">
      <figure v-for="item in items" :key="item.src">
        <img class="zoomable" :src="item.src" :alt="item.alt" loading="lazy"
             tabindex="0" @click="$emit('select', item)"
             @keydown.enter="$emit('select', item)">
        <figcaption>{{ item.caption }}</figcaption>
      </figure>
    </div>`
};

const GalleryTabs = {
  components: { PhotoGrid },
  setup() {
    const tabs = [
      {
        id: "pics",
        label: "My Pictures",
        intro: "Snaps through my lenses.",
        items: [
          { src: "dogs.jpg", alt: "My three dogs", caption: "My 3 doggies" },
          { src: "us.jpg", alt: "My significant other and me", caption: "Us" },
          { src: "37ca6036-e85e-46a6-a1cf-2e4c86526566.jpg", alt: "Me in ROTC uniform", caption: "ROTC" },
          { src: "636c1315-5ac6-4dc6-9376-cb2133fab94d.jpg", alt: "Me with my friends", caption: "Friends" }
        ]
      },
      {
        id: "projects",
        label: "Activities",
        intro: "Simple coding activities.",
        items: [
          { src: "arrange.jpg", alt: "Screenshot of a simple game", caption: "Simple game" },
          { src: "evacuation.jpg", alt: "Screenshot of the evacuation C++ system", caption: "Evacuation C++ System" },
          { src: "pizzaa.jpg", alt: "Screenshot of the pizza shop program", caption: "Pizza shop" },
          { src: "rental.png", alt: "Screenshot of the rental management system", caption: "Rental Management System with Database" }
        ]
      }
    ];

    const activeId = ref("pics");
    const selected = ref(null);
    const current = computed(() => tabs.find(t => t.id === activeId.value));

    const close = () => { selected.value = null; };
    const onKey = e => { if (e.key === "Escape") close(); };
    onMounted(() => document.addEventListener("keydown", onKey));
    onBeforeUnmount(() => document.removeEventListener("keydown", onKey));

    return { tabs, activeId, current, selected, close };
  },
  template: `
    <div>
      <div class="tabs" role="tablist">
        <button v-for="t in tabs" :key="t.id" type="button" role="tab"
                :aria-selected="activeId === t.id ? 'true' : 'false'"
                :class="{ active: activeId === t.id }"
                @click="activeId = t.id">{{ t.label }}</button>
      </div>
      <div class="tab-panel-vue" role="tabpanel">
        <p>{{ current.intro }}</p>
        <photo-grid :items="current.items" @select="selected = $event"></photo-grid>
      </div>
      <div class="lightbox" :class="{ open: selected }"
           :aria-hidden="selected ? 'false' : 'true'" @click="close">
        <img v-if="selected" :src="selected.src" :alt="selected.alt">
      </div>
    </div>`
};

const SiteCard = {
  props: { site: { type: Object, required: true } },
  setup() {
    const failed = ref(false);
    return { failed };
  },
  template: `
    <article class="site">
      <div class="pic">
        <img v-if="!failed" :src="site.pic" :alt="site.name + ' logo'" width="48" height="48"
             loading="lazy" @error="failed = true">
        <span v-else class="initial" aria-hidden="true">{{ site.name.charAt(0) }}</span>
      </div>
      <h3>{{ site.name }}</h3>
      <p>{{ site.info }}</p>
      <a class="visit" :href="site.url" target="_blank" rel="noopener">Visit {{ site.name }}</a>
    </article>`
};

const WebsiteCards = {
  components: { SiteCard },
  setup() {
    const icon = domain => "https://www.google.com/s2/favicons?domain=" + domain + "&sz=128";
    const open = ref(false);
    const sites = [
      { name: "W3Schools", url: "https://www.w3schools.com", pic: icon("w3schools.com"),
        info: "Tutorials and examples for HTML, CSS, and JavaScript. I used it to learn tags, selectors, and layout properties." },
      { name: "Khan Academy", url: "https://www.khanacademy.org", pic: icon("khanacademy.org"),
        info: "Free online lessons and practice exercises that I used for learning and reviewing topics." },
      { name: "Pinterest", url: "https://www.pinterest.com", pic: icon("pinterest.com"),
        info: "An image board I browsed for inspiration on the colors, layout, and overall look of this website." },
      { name: "Claude AI", url: "https://claude.ai", pic: icon("claude.ai"),
        info: "An AI assistant that helped me write and improve parts of this site's code, including the Vue.js components." },
      { name: "Vue.js", url: "https://vuejs.org", pic: icon("vuejs.org"),
        info: "The JavaScript framework behind my gallery and guestbook. I followed its official guide." }
    ];
    return { open, sites };
  },
  template: `
    <div class="flash">
      <h2 class="flash-h">
        <button type="button" class="flash-head" :aria-expanded="open ? 'true' : 'false'"
                aria-controls="site-list" @click="open = !open">
          <span>Websites I Used</span>
          <span class="hint">{{ open ? 'click to close' : 'click to open' }}</span>
          <span class="chev" :class="{ open: open }" aria-hidden="true">&#9660;</span>
        </button>
      </h2>
      <transition name="drop">
        <div v-if="open" id="site-list" class="site-grid">
          <site-card v-for="s in sites" :key="s.name" :site="s"></site-card>
        </div>
      </transition>
    </div>`
};

createApp(GalleryTabs).mount("#gallery-app");
createApp(WebsiteCards).mount("#websites-app");
