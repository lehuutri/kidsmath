<template>
  <div class="menu">
    <h1>{{ i18n.t('menuTitle') }}</h1>
    <ul>
      <li>
        <button @click="$emit('selectLesson', 'bigOrSmall')">
          <img src="/src/assets/menu/bigger-or-smaller.svg" :alt="i18n.t('biggerOrSmaller')" class="menu-icon" />
          {{ i18n.t('biggerOrSmaller') }}
        </button>
      </li>
      <li>
        <button @click="$emit('selectLesson', 'biggestOrSmallest')">
          <img src="/src/assets/menu/biggest-or-smallest.svg" :alt="i18n.t('biggestOrSmallest')" class="menu-icon" />
          {{ i18n.t('biggestOrSmallest') }}
        </button>
      </li>
      <li>
        <button @click="$emit('selectLesson', 'sortTheList')">
          <img src="/src/assets/menu/sort-numbers.svg" :alt="i18n.t('sortNumbers')" class="menu-icon" />
          {{ i18n.t('sortNumbers') }}
        </button>
      </li>
      <li>
        <button @click="$emit('selectLesson', 'sortLength')">
          <img src="/src/assets/menu/sort-length.svg" :alt="i18n.t('sortLength')" class="menu-icon" />
          {{ i18n.t('sortLength') }}
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup>
defineProps({ i18n: Object })
</script>

<style scoped>
.menu {
  display: flex;
  flex-direction: column;
  align-items: left;
  justify-content: flex-start;
  min-height: 80vh;
  padding-top: 10px;
}
ul {
  list-style: none;
  padding: 0;
}
li {
  margin: 16px 0;
}
button {
  font-size: 1.2em;
  padding: 12px 32px;
  border-radius: 8px;
  border: none;
  background: #42b883;
  color: white;
  cursor: pointer;
  transition: background 0.2s;
  width: 340px;
  max-width: 100%;
  display: flex;
  align-items: center;
  gap: 16px;
  white-space: nowrap;
}

.menu-icon {
  width: 48px;
  height: 48px;
  margin-right: 8px;
  background: #e0f7fa;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  padding: 6px;
}
button:hover {
  background: #2c8f6b;
}
</style>
