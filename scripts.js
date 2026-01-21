const lockedScreen = document.getElementById("locked-screen")
const input = lockedScreen.querySelector("input")
const button = lockedScreen.querySelector("button")
const header = document.querySelector("header")
const errorFooter = document.getElementById("error-footer")
const senhaCorreta = "1408"
const bgMusic = document.getElementById("bg-music")
const navButtons = document.querySelectorAll("header nav button")
const sections = document.querySelectorAll(".content-section")
const letterHeader = document.querySelector(".letter-header")
const letterBody = document.querySelector(".letter-body")

function showError() {
  errorFooter.classList.remove("hidden")
  errorFooter.classList.add("active")

  setTimeout(() => {
    errorFooter.classList.remove("active")
    
    setTimeout(() => {
      errorFooter.classList.add("hidden")
    }, 600);
  }, 3000)
}

function startBackgroundMusic() {
  if (!bgMusic.paused) return

  bgMusic.volume = 0
  bgMusic.play().catch(() => {})

  let volume = 0
  const fade = setInterval(() => {
    volume += 0.01
    if (volume >= 0.3) {
      volume = 0.3
      clearInterval(fade)
    }
    bgMusic.volume = volume
  }, 100)
}

function fadeOutMusic(duration = 1200) {
  const startVolume = bgMusic.volume
  const steps = 30
  const stepTime = duration / steps
  let currentStep = 0

  const fade = setInterval(() => {
    currentStep++
    bgMusic.volume = Math.max(
      startVolume * (1 - currentStep / steps),
      0
    )
    if (currentStep >= steps) {
      clearInterval(fade)
      bgMusic.pause()
      bgMusic.volume = startVolume
    }
  }, stepTime)
}

document.body.style.overflow = "hidden"

button.addEventListener("click", () => {
  if (input.value === senhaCorreta) {
    lockedScreen.style.opacity = 0;

    setTimeout(() => {
      lockedScreen.style.display = "none"
      document.body.style.overflow = "auto"
      header.classList.remove("hidden")
      header.classList.add("active")

      startBackgroundMusic()
    }, 500)
  }else {
    showError()
  }
})

navButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.section
    const targetSection = document.getElementById(targetId)

    sections.forEach(sec => {
      sec.classList.remove("active")
      sec.style.display = "none"
    })
    targetSection.style.display = "block"
    setTimeout(() => {
      targetSection.classList.add("active")
    }, 20);
    if (targetId === "music") {
      fadeOutMusic()
    } else {
      startBackgroundMusic()
    }
  })
})

letterHeader.addEventListener("click", () => {
  letterBody.classList.toggle("active")

  const hint = letterHeader.querySelector(".letter-hint")
  if (letterBody.classList.contains("active")) {
    hint.textContent = "Clique para fechar"
  } else {
    hint.textContent = "Clique para abrir"
  }
})