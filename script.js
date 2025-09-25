// make surface gone
const surface = document.querySelector(".surface");
const clicked = document.querySelector(".clicked");
const container = document.querySelector(".container");

clicked.addEventListener("click", () => {
  // Add fade-out class
  container.style.display = "block";
  surface.classList.add("fade-out");

  // After animation ends, hide the surface and show the container
  setTimeout(() => {
    surface.style.display = "none";

  }, 1000); // matches the 1s in CSS transition
});











// Toggle personal message













function toggleMessage() {
    const msg = document.getElementById('personalMessage');
    msg.hidden = !msg.hidden;
  }
  
  // Confetti
  function createConfetti() {
    const count = 20;
    const colors = ['#FFB3BA','#FFDFBA','#FFFFBA','#BAFFC9','#BAE1FF',
                    '#FFD6A5','#A7FFEB','#F8BBD0','#B39DDB','#90CAF9'];
  
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.width = confetti.style.height = (5 + Math.random() * 10) + 'px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
  
        document.body.appendChild(confetti);
  
        // remove after 4s
        setTimeout(() => confetti.remove(), 4000);
      }, i * 100);
    }
  }
  
  // Auto confetti when page loads
  window.addEventListener('DOMContentLoaded', () => {
    createConfetti();
    loadWishes();
    updateCountdown();
    setInterval(updateCountdown, 1000);
  });
  
  // Countdown Timer
  const nextBDay = new Date("2025-09-21T00:00:00"); 
  function updateCountdown() {
    const now = new Date();
    let diff = nextBDay - now;
    
    // If birthday passed, set to next year
    if(diff < 0) {
      nextBDay.setFullYear(nextBDay.getFullYear() + 1);
      diff = nextBDay - now;
    }
  
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    document.getElementById("countdown").innerText = `${days}d ${hours}h ${mins}m ${secs}s left 🎉`;
  }
  
  // Music controls
  function pauseMusic() {
    const music = document.getElementById('music');
    music.pause();
    music.currentTime = 0;
  }
  
  // Wishes
  function loadWishes() {
    const wishes = JSON.parse(localStorage.getItem("wishes")) || [];
    const wishList = document.getElementById("wishList");
    wishList.innerHTML = "";
  
    wishes.forEach((wish, index) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span>${wish}</span>
        <button onclick="deleteWish(${index})">❌</button>
      `;
      wishList.appendChild(li);
    });
  }
  
  function addWish() {
    const input = document.getElementById("wishInput");
    const wishText = input.value.trim();
    if (!wishText) return;
  
    const wishes = JSON.parse(localStorage.getItem("wishes")) || [];
    wishes.push(wishText);
    localStorage.setItem("wishes", JSON.stringify(wishes));
  
    input.value = "";
    loadWishes();
  }
  
  function deleteWish(index) {
    let wishes = JSON.parse(localStorage.getItem("wishes")) || [];
    wishes.splice(index, 1);
    localStorage.setItem("wishes", JSON.stringify(wishes));
    loadWishes();
  }
  