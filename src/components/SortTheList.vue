<template>
  <div class="lesson">
    <div class="question">
      <span>{{ i18n.t(selectedPrompt) }}</span>
    </div>
    <draggable
      v-model="userList"
      animation="200"
      class="draggable-list"
      :item-key="itemKey"
      @end="check"
    >
      <template #item="{element}">
        <button class="draggable-item">{{ element }}</button>
      </template>
    </draggable>
    <div><br></div>
    <div v-if="isCorrect" class="result">
      <span>🎉 {{ i18n.t('correct') }}</span>
      <button @click="next">{{ i18n.t('next') }}</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import draggable from 'vuedraggable'
import { i18n } from '../i18n.js'

defineProps({ i18n: Object })
const itemKey = (element) => element

const prompts = [
  'sortAscending',
  'sortDescending'
]

const originalList = ref([])
const userList = ref([])
const selectedPrompt = ref('')
const isCorrect = ref(false)

function generateNumberList() {
  // Always generate 4 distinct random lengths between 1 and 10
  const count = 4
  const set = new Set()
  while (set.size < count) {
    set.add(Math.floor(Math.random() * 10) + 1)
  }
  const arr = Array.from(set)
  originalList.value = [...arr]
  if (selectedPrompt.value === 'sortAscending') {
    originalList.value.sort((a, b) => a - b)
  } else {
    originalList.value.sort((a, b) => b - a)
  }
  userList.value = [...arr]
}

function pickRandomPrompt() {
  selectedPrompt.value = prompts[Math.floor(Math.random() * prompts.length)]
}

function check() {
  isCorrect.value = userList.value.every((num, idx) => num === originalList.value[idx])
}

function next() {
  pickRandomPrompt()
  generateNumberList()
  isCorrect.value = false
}

next()
</script>

<style scoped>
.draggable-list {
  display: flex;
  gap: 16px;
}
.draggable-item {
  font-size: 2em;
  padding: 24px 0;
  border-radius: 12px;
  border: 2px solid #42b883;
  background: #e0f7fa;
  color: #222;
  cursor: grab;
  width: 120px;
  text-align: center;
  box-sizing: border-box;
  margin-bottom: 0;
}
.sortable-ghost {
  background: #ffd54f !important;
  border: 2px dashed #ff9800 !important;
  opacity: 0.7 !important;
}
</style>