<script setup>
import { ref, watch } from 'vue'
import Menu from './components/Menu.vue'
import BiggerOrSmaller from './components/BiggerOrSmaller.vue'
import BiggestOrSmallest from './components/BiggestOrSmallest.vue'
import SortTheList from './components/SortTheList.vue'
import SortLength from './components/SortLength.vue'
import { i18n } from './i18n.js'

const selectedLesson = ref(null)

function handleSelectLesson(lesson) {
  selectedLesson.value = lesson
}

// Dynamically update document title based on language
watch(() => i18n.lang, (lang) => {
  document.title = i18n.t('appTitle')
}, { immediate: true })
</script>


<template>
  <div class="lang-switcher">
    <button :class="{ active: i18n.lang === 'vi' }" @click="i18n.setLang('vi')">Tiếng Việt</button>
    <button :class="{ active: i18n.lang === 'en' }" @click="i18n.setLang('en')">English</button>
  </div>
  <Menu v-if="!selectedLesson" @selectLesson="handleSelectLesson" :i18n="i18n" />
  <div v-else>
    <div class="lesson-header">
      <button class="back-btn" @click="selectedLesson = null">
        <img src="/src/assets/back-icon.svg" :alt="i18n.t('back')" />
      </button>
      <span class="lesson-title">
        {{ selectedLesson === 'bigOrSmall' ? i18n.t('biggerOrSmaller') : selectedLesson === 'biggestOrSmallest' ? i18n.t('biggestOrSmallest') : selectedLesson === 'sortTheList' ? i18n.t('sortNumbers') : selectedLesson === 'sortLength' ? i18n.t('sortLength') : 'Lesson' }}
      </span>
    </div>
    <BiggerOrSmaller v-if="selectedLesson === 'bigOrSmall'" :i18n="i18n" />
    <BiggestOrSmallest v-if="selectedLesson === 'biggestOrSmallest'" :i18n="i18n" />
    <SortTheList v-if="selectedLesson === 'sortTheList'" :i18n="i18n" />
    <SortLength v-if="selectedLesson === 'sortLength'" :i18n="i18n" />
    <!-- Other lessons will go here -->
  </div>
</template>


<style scoped>
  .lang-switcher {
    display: flex;
    gap: 12px;
    justify-content: flex-start;
    margin-bottom: 16px;
  }
  .lang-switcher button {
    padding: 6px 18px;
    border-radius: 8px;
    border: 1px solid #42b883;
    background: #e0f7fa;
    color: #222;
    cursor: pointer;
    font-size: 1em;
    font-weight: 500;
    transition: background 0.2s;
  }
  .lang-switcher button.active {
    background: #42b883;
    color: white;
    border-color: #2c8f6b;
  }

  .lesson-header {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 24px;
  }
  .back-btn {
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    display: flex;
    align-items: center;
  }
  .back-btn img {
    width: 32px;
    height: 32px;
  }
  .lesson-title {
    font-size: 1.5em;
    font-weight: bold;
    color: #f8fafc;
  }
/* Add any global styles here */
</style>
