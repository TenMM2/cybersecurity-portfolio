// Apply the saved theme before first paint to avoid a flash. Dark is the default.
try {
  var saved = localStorage.getItem('theme')
  document.documentElement.dataset.theme = saved === 'light' ? 'light' : 'dark'
} catch {
  document.documentElement.dataset.theme = 'dark'
}
