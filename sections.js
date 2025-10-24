function createConfetti(x, y) {
  const colors = ['#ff0','#ff6666','#66ff66','#66ccff','#ff66ff'];
  for(let i=0;i<50;i++){
    const conf = document.createElement('div');
    conf.style.position = 'absolute';
    conf.style.width = '6px';
    conf.style.height = '6px';
    conf.style.background = colors[Math.floor(Math.random()*colors.length)];
    conf.style.left = x + 'px';
    conf.style.top = y + 'px';
    conf.style.borderRadius = '50%';
    conf.style.opacity = 1;
    document.body.appendChild(conf);

    conf.animate(
      [
        { transform: `translate(0,0)`, opacity: 1 },
        { transform: `translate(${Math.random()*200-100}px,${Math.random()*200-100}px)`, opacity: 0 }
      ],
      { duration: 1000 + Math.random()*500, easing: 'ease-out' }
    );

    setTimeout(() => conf.remove(), 1500);
  }
}

document.getElementById('wordsBox').addEventListener('click', e => {
  createConfetti(e.clientX, e.clientY);
  // Optional: show a temporary message div instead of alert
  const msg = document.createElement('div');
  msg.textContent = "Here are my heartfelt words to you! 💛";
  msg.className = "temp-msg";
  document.body.appendChild(msg);
  setTimeout(() => msg.remove(), 2000);
});

document.getElementById('galleryBox').addEventListener('click', e => {
  createConfetti(e.clientX, e.clientY);
  
  // Stop all audio in current tab
  document.getElementById('bgAudio').pause();
  document.getElementById('bgMusic').pause();
  
  // Open gallery in new tab
  window.open("gallery.html", "_blank");
});

const wordsBox = document.getElementById("wordsBox");
const messageBox = document.getElementById("personalMessageBox");
const messageContent = document.getElementById("messageContent");

const messageText = `Hey Morvika di,

I hope you’re doing well and that life’s treating you kindly — both physically and mentally. You truly deserve all the peace, happiness, and success in this world.

There’s something I’ve been wanting to share for a while now. You know I’m quite an introverted person — I overthink everything. Every time I think of talking to you, my mind starts saying maybe I’d disturb you, or maybe you don’t really want to talk to me. I know that’s not true, but still, my overthinking wins most of the time.

Even though it’s only been the last few months since we started talking , it honestly feels like I’ve known you forever. There’s this natural comfort and connection that I can’t really explain — it just feels good. Every time we talk, it brings a strange kind of calm and happiness that I don’t usually feel with many people.

I know I’m still not as mature as you, but someday I’ll get there. Still, I like being the way I am — trying to handle things on the outside while still keeping that simple, genuine side inside me. Maybe I don’t say much, but I value every small interaction we’ve had — they really mean a lot to me.

You’ve always inspired me, di — your calm nature, your confidence, and the way you carry yourself. Ravi bhaiya often tells me about how well you’re doing, and even if I act normal, I actually feel proud. You’ve always been someone I quietly look up to — even if I’ve never said it directly.

Honestly, today I just wanted to talk to you — even for a few minutes — laugh a little, and just feel that warmth again. But somehow, I couldn’t find the courage to say it directly. Maybe that’s just the introvert in me… or maybe I didn’t want to sound too emotional.

If I ever get another life, I truly wish you’d be my real big sister — someone I could talk to freely, someone I could share everything with. You know, being the eldest son isn’t easy — there’s always responsibility and pressure — and sometimes, I just wish I had someone to talk to openly. I know you’d understand.

I know this message is emotional, but writing is the only way I can express what I really feel. I may not be able to say it all out loud, but I hope this reaches your heart the way I mean it. ❤️

Just wanted to say one last thing — no matter how far life takes us, you’ll always have a special place in my heart. I’m genuinely proud of you, and I’ll always keep cheering for you silently, always.

Happy Bhai Dooj, Morvika di. ❤️
You’ll always be more than a cousin to me — you’re my sister, my inspiration, and my quiet strength.
And please, don’t show this message to anyone else😅 — I just needed to share this honestly with you.
With lots of respect and silent admiration,
Your Chotu Bhaiyya,
Adarsh`;

wordsBox.addEventListener("click", () => {
  messageBox.classList.add("show");
  messageContent.textContent = "";
  
  let i = 0;
  const typing = setInterval(() => {
    if (i < messageText.length) {
      messageContent.textContent += messageText.charAt(i);
      i++;
    } else {
      clearInterval(typing);
    }
  }, 40);
});

// close when clicking anywhere outside message
messageBox.addEventListener("click", (e) => {
  if (e.target === messageBox) {
    messageBox.classList.remove("show");
  }
});

