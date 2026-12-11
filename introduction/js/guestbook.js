(function () {
const { createApp, ref, computed } = Vue;

const GuestbookForm = {
  setup() {
    const STORAGE_KEY = "tep-guestbook";

    const form = ref({ name: "", rating: "5", message: "" });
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

    const nextAnonymous = () => {
      let highest = 0;
      entries.value.forEach(en => {
        const match = /^Anonymous (\d+)$/.exec(en.name);
        if (match) highest = Math.max(highest, Number(match[1]));
      });
      return "Anonymous " + (highest + 1);
    };

    const validate = () => {
      const e = {};
      if (form.value.message.trim().length < 5) e.message = "Message must be at least 5 characters.";
      errors.value = e;
      return Object.keys(e).length === 0;
    };

    const submit = () => {
      justSent.value = false;
      if (!validate()) return;
      const name = form.value.name.trim() || nextAnonymous();
      entries.value.unshift({
        id: Date.now(),
        name: name,
        rating: Number(form.value.rating),
        message: form.value.message.trim(),
        date: new Date().toLocaleDateString()
      });
      save();
      form.value = { name: "", rating: "5", message: "" };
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

    return { form, errors, entries, justSent, submit, remove, average };
  },
  template: `
    <div class="guestbook">
      <form novalidate @submit.prevent="submit">
        <div class="field">
          <label for="gb-name">Your name (optional)</label>
          <input id="gb-name" type="text" v-model="form.name" autocomplete="name">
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

        <button type="submit" class="btn">Post comment</button>
        <p class="success" v-if="justSent" role="status">Thank you for your comment!</p>
      </form>

      <h3 class="gb-title">
        All comments ({{ entries.length }})
        <span v-if="average" class="avg">Average rating: {{ average }} / 5</span>
      </h3>
      <p v-if="!entries.length">No comments yet</p>
      <ul class="entries">
        <li v-for="en in entries" :key="en.id">
          <strong>{{ en.name }}</strong>
          <span class="meta">{{ en.date }} &middot; {{ en.rating }}/5</span>
          <p>{{ en.message }}</p>
          <button type="button" class="link-btn" @click="remove(en.id)">Delete</button>
        </li>
      </ul>
    </div>`
};

createApp(GuestbookForm).mount("#guestbook-app");
})();
