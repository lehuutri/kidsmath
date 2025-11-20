<template>
  <div class="lesson">
    <div class="question">
      <span>{{ i18n.t(prompt) }}</span>
    </div>
    <div class="numbers">
      <button
        v-for="(num) in numbers"
        :class="num === selectedNumber ? (isCorrect ? 'correct' : 'wrong') : ''"
        @click="select(num)"
        :disabled="selectedNumber !== null"
      >
        {{ num }}
      </button>
    </div>
    <div class="result">
      <span>✅: {{ correctAnswers }}</span>
      <span>❌: {{ wrongAnswers }}</span>
      <span class="score">Score: <b>{{ correctAnswers - wrongAnswers }}</b></span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { i18n } from '../i18n.js'

defineProps({ i18n: Object })
const prompts = [
    'pickBiggest',
    'pickSmallest'
]

const numbers = ref([0, 0, 0])
const prompt = ref('')
const correctNumber = ref(0)
const selectedNumber = ref(null)
const isCorrect = ref(false)

const correctAnswers = ref(0)
const wrongAnswers = ref(0)

function generateQuestion() {
  // Generate 3 distinct random numbers between 1 and 99
  const count = 3
  const set = new Set()
  while (set.size < count) {
    set.add(Math.floor(Math.random() * 99) + 1)
  }
  numbers.value = Array.from(set)
  const sortedArray = [...numbers.value].sort((a, b) => a - b)
  prompt.value = prompts[Math.floor(Math.random() * prompts.length)]
  if (prompt.value === 'pickBiggest') {
    correctNumber.value = sortedArray[sortedArray.length - 1]
  } else {
    correctNumber.value = sortedArray[0]
  }
  selectedNumber.value = null
  isCorrect.value = false
}

function select(number) {
  if (selectedNumber.value !== null) return
  selectedNumber.value = number
  isCorrect.value = selectedNumber.value === correctNumber.value
  if (isCorrect.value) {
    correctAnswers.value++
  } else {
    wrongAnswers.value++
  }
  setTimeout(() => {
    next()
  }, 1000)
}

function next() {
  generateQuestion()
}

next()
</script>

<style scoped>
.counters {
  display: flex;
  gap: 18px;
  justify-content: center;
  margin-bottom: 12px;
  font-size: 1.05em;
}
.result {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  justify-content: center;
}
.score {
  background: #fffde7;
  color: #1976d2;
  border-radius: 8px;
  padding: 4px 14px;
  font-weight: bold;
  font-size: 1.1em;
  margin-left: 8px;
  box-shadow: 0 2px 8px rgba(25,118,210,0.08);
}
button.correct {
  background: #a5d6a7;
  border-color: #388e3c;
  color: #388e3c;
}
button.wrong {
  background: #ffcdd2;
  border-color: #d32f2f;
  color: #d32f2f;
}
</style>
