(() => {
try {
  const boot = document.querySelector('.pkb-boot')
  if (!boot) return
  if (localStorage.getItem('pkb:ambient-motion') === 'paused') boot.setAttribute('data-still','')
  if (localStorage.getItem('pkb:ui-language') === 'en') boot.querySelector('span').textContent = 'Personal Knowledge Base'
} catch {}
})()
