(function () {
const { createApp, ref, computed, onMounted, onBeforeUnmount } = Vue;

const GuestbookForm = {
  setup() {
    const STORAGE_KEY = "tep-guestbook";
    const sections = ["About", "Education", "Experience", "Hobbies", "Goals", "Gallery"];

    const form = ref({ name: "", favorite: "", rating: "5", message: "" });
    const errors = ref({});
    const entries = ref([]);
    const justSent = ref(false);

    try {
      entries.value = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      entries.value = [];
    }

    const save = () => {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.value)); } catch (e) {  }
    };

    const validate = () => {
      const e = {};
      if (form.value.name.trim().length < 2) e.name = "Please enter your name (at least 2 characters).";
      if (!form.value.favorite) e.favorite = "Please pick your favorite section.";
      if (form.value.message.trim().length < 5) e.message = "Message must be at least 5 characters.";
      errors.value = e;
      return Object.keys(e).length === 0;
    };

    const submit = () => {
      justSent.value = false;
      if (!validate()) return;
      entries.value.unshift({
        id: Date.now(),
        name: form.value.name.trim(),
        favorite: form.value.favorite,
        rating: Number(form.value.rating),
        message: form.value.message.trim(),
        date: new Date().toLocaleDateString()
      });
      save();
      form.value = { name: "", favorite: "", rating: "5", message: "" };
      errors.value = {};
      justSent.value = true;
    };

    const remove = id => {
      entries.value = entries.value.filter(en => en.id !== id);
      save();
    };

    const average = computed(() => {
      if (!entries.value.length) return null;
      const sum = entries.value.reduce((t, en) => t + en.rating, 0);
      return (sum / entries.value.length).toFixed(1);
    });

    return { sections, form, errors, entries, justSent, submit, remove, average };
  },
  template: `
    <div class="guestbook">
      <form novalidate @submit.prevent="submit">
        <div class="field">
          <label for="gb-name">Your name</label>
          <input id="gb-name" type="text" v-model="form.name" autocomplete="name">
          <p class="error" v-if="errors.name">{{ errors.name }}</p>
        </div>

        <div class="field">
          <label for="gb-fav">Favorite section of my page</label>
          <select id="gb-fav" v-model="form.favorite">
            <option value="">-- choose one --</option>
            <option v-for="s in sections" :key="s" :value="s">{{ s }}</option>
          </select>
          <p class="error" v-if="errors.favorite">{{ errors.favorite }}</p>
        </div>

        <fieldset class="field">
          <legend>Rate this website</legend>
          <label v-for="n in 5" :key="n" class="radio">
            <input type="radio" name="gb-rating" :value="String(n)" v-model="form.rating"> {{ n }}
          </label>
        </fieldset>

        <div class="field">
          <label for="gb-msg">Comment</label>
          <textarea id="gb-msg" rows="4" v-model="form.message"></textarea>
          <p class="error" v-if="errors.message">{{ errors.message }}</p>
        </div>

        <button type="submit" class="btn">Sign guestbook</button>
        <p class="success" v-if="justSent" role="status">Thank you for signing!</p>
      </form>

      <h3 class="gb-title">
        Guestbook entries ({{ entries.length }})
        <span v-if="average" class="avg">Average rating: {{ average }} / 5</span>
      </h3>
      <p v-if="!entries.length">No entries yet. Be the first!</p>
      <ul class="entries">
        <li v-for="en in entries" :key="en.id">
          <strong>{{ en.name }}</strong>
          <span class="meta">{{ en.date }} &middot; Favorite: {{ en.favorite }} &middot; {{ en.rating }}/5</span>
          <p>{{ en.message }}</p>
          <button type="button" class="link-btn" @click="remove(en.id)">Delete</button>
        </li>
      </ul>
    </div>`
};

createApp(GuestbookForm).mount("#guestbook-app");
})();
