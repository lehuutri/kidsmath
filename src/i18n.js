import { reactive } from 'vue'

export const languages = {
  en: {
    appTitle: 'Kids learn math',
    menuTitle: 'Choose a lesson',
    biggerOrSmaller: 'Bigger or Smaller',
    biggestOrSmallest: 'Biggest or Smallest',
    sortNumbers: 'Sort Numbers',
    sortLength: 'Sort Lengths',
    back: 'Back to Menu',
    correct: 'Correct!',
    wrong: 'Try again!',
    next: 'Next',
    sortAscending: 'Sort ASCENDING',
    sortDescending: 'Sort DESCENDING',
    sortBarsAscending: 'Sort bars ASCENDING',
    sortBarsDescending: 'Sort bars DESCENDING',
    pickBiggest: 'Pick the BIGGEST number',
    pickSmallest: 'Pick the SMALLEST number',
    whichBigger: 'Pick the BIGGER number',
    whichSmaller: 'Pick the SMALLER number'
  },
  vi: {
    appTitle: 'Bé học toán',
    menuTitle: 'Chọn bài học',
    biggerOrSmaller: 'Lớn hơn hay nhỏ hơn',
    biggestOrSmallest: 'Lớn nhất hay nhỏ nhất',
    sortNumbers: 'Sắp xếp số',
    sortLength: 'Sắp xếp chiều dài',
    back: 'Quay lại Menu',
    correct: 'Chính xác!',
    wrong: 'Thử lại!',
    next: 'Tiếp theo',
    sortAscending: 'Sắp xếp số TĂNG DẦN',
    sortDescending: 'Sắp xếp số GIẢM DẦN',
    sortBarsAscending: 'Sắp xếp chiều dài TĂNG DẦN',
    sortBarsDescending: 'Sắp xếp chiều dài GIẢM DẦN',
    pickBiggest: 'Chọn số LỚN NHẤT',
    pickSmallest: 'Chọn số NHỎ NHẤT',
    whichBigger: 'Chọn số LỚN HƠN',
    whichSmaller: 'Chọn số NHỎ HƠN'
  }
}

export const i18n = reactive({
  lang: 'vi',
  t(key) {
    return languages[this.lang][key] || key
  },
  setLang(lang) {
    if (languages[lang]) this.lang = lang
  }
})
