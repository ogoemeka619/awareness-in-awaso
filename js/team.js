/* Team members — edit names, roles, LinkedIn links and photos here.
   photo: put the file in images/team/ and write e.g. "images/team/ama.jpg" (leave "" for initials).
   lead: true highlights the group leader. */
const TEAM = [
  { name: "Adu Gyamfi Bossman", role: "Group Leader & Lead Speaker", lead: true, linkedin: "https://www.linkedin.com/in/bossman-adugyamfi-558652447", photo: "images/team/adu-gyamfi-bossman.jpg" },
  { name: "Okafor George", role: "Campaign Coordinator & Website", linkedin: "https://www.linkedin.com/in/george-okafor-a8a914344", photo: "images/team/okafor-george.webp" },
  { name: "Yirchiir Joseph", role: "Media & Publicity", linkedin: "https://www.linkedin.com/in/joseph-yirchiir-791577359", photo: "images/team/yirchiir-joseph.jpg" },
  { name: "Ezekiel Nkrumah", role: "Community Educator", linkedin: "https://www.linkedin.com/in/ezekiel-nkrumah-a69763459", photo: "images/team/ezekiel-nkrumah.jpg" },
];

(function () {
  const grid = document.querySelector("#team-grid");
  if (!grid) return;
  const initials = n => n.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const li = `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>`;
  grid.innerHTML = TEAM.map(m => `
    <div class="card member reveal visible${m.lead ? " lead" : ""}">
      <div class="avatar">${m.photo ? `<img src="${m.photo}" alt="${m.name}">` : initials(m.name)}</div>
      <h3>${m.name}</h3>
      <div class="role">${m.role}</div>
      ${m.linkedin ? `<a class="linkedin" href="${m.linkedin}" aria-label="${m.name} on LinkedIn">${li}</a>` : ""}
    </div>`).join("");
})();
