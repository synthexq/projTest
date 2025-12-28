const priorityWeight = {
  high: 3,
  medium: 2,
  low: 1,
};

export function smartSort(tasks) {
  return [...tasks]
    .filter((t) => !t.completed)
    .sort((a, b) => {
      if (priorityWeight[b.priority] !== priorityWeight[a.priority]) {
        return priorityWeight[b.priority] - priorityWeight[a.priority];
      }
      return new Date(a.date || a.createdAt) - new Date(b.date || b.createdAt);
    });
}
