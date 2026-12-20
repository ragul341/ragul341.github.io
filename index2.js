const jumpBtn = document.getElementById('jumpBtn');
const yesBtn = document.getElementById('yesBtn')

    const pad = 16;
    const minJump = 120;

    function getBounds() {
        const vw = document.documentElement.clientWidth;
        const vh = document.documentElement.clientHeight;
        const w = jumpBtn.offsetWidth;
        const h = jumpBtn.offsetHeight;
        
        return {
            minX: pad,
            minY: pad,
            maxX: Math.max(pad, vw - w - pad),
            maxY: Math.max(pad, vh - h - pad)
        };
    }

    function clamp(val, min, max) {
      return Math.min(Math.max(val, min), max);
    }

    function place(x, y) {
      const b = getBounds();
      jumpBtn.style.left = `${Math.round(clamp(x, b.minX, b.maxX))}px`;
      jumpBtn.style.top = `${Math.round(clamp(y, b.minY, b.maxY))}px`;
    }

    jumpBtn.addEventListener('click', () => {
    
    const rect = jumpBtn.getBoundingClientRect();
    const b = getBounds();

    let x = rect.left;
    let y = rect.top;

    for (let tries = 0; tries < 20; tries++) {
        const nextX = b.minX + Math.random() * (b.maxX - b.minX);
        const nextY = b.minY + Math.random() * (b.maxY - b.minY);
        if (Math.hypot(nextX - rect.left, nextY - rect.top) >= minJump) {
            x = nextX;
            y = nextY;
            break;
        }
      }

    place(x, y);
    });

    window.addEventListener('resize', () => {
        const rect = jumpBtn.getBoundingClientRect();
        place(rect.left, rect.top);
    });
const gifImg = document.getElementById("gif-img")
const msg = document.getElementById('message')
const msg2 = document.getElementById('message2')
const backGround = document.getElementById("container1")
const loveBtn = document.getElementById("lovebtn")
yesBtn.addEventListener('click',() => {
    jumpBtn.style.display = 'none'
    gifImg.style.display = "block"
    msg.style.display = "inline"
    yesBtn.style.display = 'none'
    msg2.textContent = "You forgived me!😍😍"
    backGround.style.backgroundColor = "lightgreen"
    loveBtn.style.display = "inline"
})
loveBtn.addEventListener('click',()=>{
    window.location.href = "index3.html"

})

