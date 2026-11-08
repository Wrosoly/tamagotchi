const plural = (n) => (n === 1 ? '' : 's')

export const strings = {
  en: {
    walking: 'Walking to school',
    toGo: (n) => `${n} goal${plural(n)} to go`,
    arrived: 'Arrived! 🎉',
    left: (n) => `${n} goal${plural(n)} left today`,
    allDone: 'All done today!',
    water: 'Drink a glass of water',
    lunch: 'Eat a proper lunch',
    bag: 'Pack my bag for tomorrow',
    teeth: 'Brush my teeth',
    anytime: 'Anytime',
    morning: 'Morning',
    afternoon: 'Afternoon',
    evening: 'Evening',
  },
  zh: {
    walking: '走路去学校',
    toGo: (n) => `还有 ${n} 个目标`,
    arrived: '到啦！🎉',
    left: (n) => `今天还剩 ${n} 个目标`,
    allDone: '今天全部完成！',
    water: '喝一杯水',
    lunch: '好好吃午饭',
    bag: '整理明天的书包',
    teeth: '刷牙',
    anytime: '随时',
    morning: '早上',
    afternoon: '下午',
    evening: '晚上',
  },
}
