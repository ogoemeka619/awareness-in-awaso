/* Spot-the-scam quiz. Edit QUESTIONS to add or change scenarios. */
const QUESTIONS = [
  {
    q: "You receive this SMS. What should you do?",
    scenario: "Dear customer, you have received GHS 500.00 from KWAME ASANTE. Your new balance is GHS 512.40.\nPlease I sent it by mistake, kindly send it back to 024XXXXXXX. God bless you.",
    options: [
      "Send the money back quickly — it's the honest thing to do",
      "Check your real balance with your MoMo short code first",
      "Reply asking them to call you",
    ],
    answer: 1,
    explain: "This is the classic \"wrong transfer\" scam. The SMS is fake and no money arrived. Always confirm your real balance through your MoMo menu — and if money really did arrive, ask the sender to contact the network to reverse it.",
  },
  {
    q: "A caller says they're from your mobile network and need your PIN to \"upgrade\" your account. You should…",
    scenario: "\"Hello, this is customer care. Your MoMo wallet will be suspended today unless we verify it. Please tell me your PIN and the code we just sent you.\"",
    options: [
      "Give the PIN — they already know your name",
      "Give only the code, not the PIN",
      "Hang up. Real staff never ask for your PIN or code",
    ],
    answer: 2,
    explain: "No genuine network or bank staff will ever ask for your PIN or one-time code. Urgency (\"suspended today\") is a pressure tactic. Hang up and call the official customer care number yourself.",
  },
  {
    q: "Which of these is the strongest password?",
    scenario: "",
    options: [
      "Kofi1998",
      "P@ssw0rd!",
      "mango-river-taxi-blue",
    ],
    answer: 2,
    explain: "Length beats complexity. A passphrase of four random words is much harder to guess or crack than a short password based on a name, year or common word — and it's easier to remember.",
  },
  {
    q: "Your friend messages on WhatsApp: \"I sent you a 6-digit code by mistake, please send it to me.\" What's happening?",
    scenario: "",
    options: [
      "Your friend made an honest mistake",
      "Someone is trying to take over your WhatsApp account",
      "WhatsApp is checking your account",
    ],
    answer: 1,
    explain: "That code is the key to your WhatsApp account. Your friend's account has probably already been hijacked, and the scammer wants yours next. Never share it — and turn on Two-step verification.",
  },
  {
    q: "Which link is most likely to be a fake (phishing) website?",
    scenario: "\"Congratulations! You've won 50GB free data. Claim now before midnight 👉 ...\"",
    options: [
      "http://free-data-gh-promo.xyz/claim",
      "The official app from the Play Store",
      "Dialling your network's official short code",
    ],
    answer: 0,
    explain: "Unknown domains, prizes and deadlines are big red flags. Get offers only through the official app, website or short code — never through a link in a message.",
  },
  {
    q: "You're at a café using free public Wi-Fi. Which is the safest thing to do?",
    scenario: "",
    options: [
      "Log in to your banking app",
      "Read the news, and save banking for mobile data or home",
      "Share the Wi-Fi password with everyone",
    ],
    answer: 1,
    explain: "Open public Wi-Fi can be watched or faked by attackers. Browsing is usually fine, but do banking, MoMo and passwords on your own mobile data or a trusted network.",
  },
  {
    q: "A stranger in an online game asks your child for photos and says \"don't tell your parents\". The best response is…",
    scenario: "",
    options: [
      "Delete the game and say nothing",
      "Thank your child for telling you, block and report the account",
      "Punish your child for talking to strangers",
    ],
    answer: 1,
    explain: "\"Keep it secret\" is a major warning sign of grooming. Praise your child for speaking up so they keep telling you, then block, report and keep evidence.",
  },
];

(function () {
  const card = document.querySelector("#quiz-card");
  const bar = document.querySelector(".quiz-progress span");
  if (!card) return;

  let i = 0, score = 0;

  function render() {
    const item = QUESTIONS[i];
    bar.style.width = `${(i / QUESTIONS.length) * 100}%`;
    card.innerHTML = `
      <div class="quiz-count">Question ${i + 1} of ${QUESTIONS.length}</div>
      <h3>${item.q}</h3>
      ${item.scenario ? `<div class="scenario">${item.scenario}</div>` : ""}
      <div class="options">
        ${item.options.map((o, idx) => `<button class="option" data-i="${idx}">${o}</button>`).join("")}
      </div>
      <div class="feedback" role="status"></div>
      <div class="quiz-actions"></div>`;
    card.querySelectorAll(".option").forEach(btn => btn.addEventListener("click", choose));
  }

  function choose(e) {
    const picked = Number(e.currentTarget.dataset.i);
    const item = QUESTIONS[i];
    const buttons = card.querySelectorAll(".option");
    buttons.forEach(b => (b.disabled = true));
    buttons[item.answer].classList.add("correct");
    const right = picked === item.answer;
    if (right) score++; else buttons[picked].classList.add("wrong");

    const fb = card.querySelector(".feedback");
    fb.className = `feedback show ${right ? "good" : "bad"}`;
    fb.innerHTML = `<strong>${right ? "✅ Correct!" : "⚠️ Not quite."}</strong> ${item.explain}`;

    const actions = card.querySelector(".quiz-actions");
    const last = i === QUESTIONS.length - 1;
    actions.innerHTML = `<button class="btn btn-primary">${last ? "See my result" : "Next question →"}</button>`;
    actions.querySelector("button").addEventListener("click", () => {
      i++;
      last ? result() : render();
    });
  }

  function result() {
    bar.style.width = "100%";
    const pct = Math.round((score / QUESTIONS.length) * 100);
    const msg =
      pct === 100 ? "Scam-spotting expert! Share this quiz with your family." :
      pct >= 70 ? "Great job — you know the warning signs. Review the tips to be even safer." :
      "Scammers count on these tricks. Read our Stay Safe tips and try again!";
    card.innerHTML = `
      <div class="result">
        <div class="quiz-count">Your score</div>
        <div class="score grad-text">${score}/${QUESTIONS.length}</div>
        <p>${msg}</p>
        <div class="hero-actions" style="justify-content:center">
          <button class="btn btn-primary" id="retry">Try again</button>
          <a class="btn btn-outline" href="learn.html">Read the tips</a>
        </div>
      </div>`;
    card.querySelector("#retry").addEventListener("click", () => { i = 0; score = 0; render(); });
  }

  render();
})();
