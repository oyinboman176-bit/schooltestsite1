const STORAGE_KEY = "campusly-prototype-v1";
const DAY = 24 * 60 * 60 * 1000;

const avatarTones = {
  teal: ["#dff3f0", "#087f78"],
  blue: ["#e8edff", "#315ddc"],
  coral: ["#fbeae7", "#c84f3d"],
  gold: ["#fff4d9", "#a66a00"],
  plum: ["#f0e8f8", "#7355a6"],
};

const routeItems = [
  ["home", "Home", "H"],
  ["voting", "Voting", "V"],
  ["discover", "Discover", "D"],
  ["communities", "Communities", "C"],
  ["notifications", "Updates", "U"],
  ["profile", "Profile", "P"],
  ["admin", "Admin", "A"],
];

function createSeedState() {
  const now = Date.now();

  return {
    institutions: [
      { id: "i1", name: "Northbridge Polytechnic" },
      { id: "i2", name: "Lakeside College of Technology" },
      { id: "i3", name: "Westfield Institute" },
    ],
    departments: [
      "Computer Science",
      "Business Administration",
      "Mass Communication",
      "Electrical Engineering",
      "Public Administration",
    ],
    levels: ["ND 1", "ND 2", "HND 1", "HND 2"],
    users: [
      {
        id: "u1",
        name: "Maya Okafor",
        email: "maya@northbridge.demo",
        institutionId: "i1",
        department: "Computer Science",
        level: "HND 1",
        bio: "Building small tools, collecting good study methods, and always up for a thoughtful project chat.",
        initials: "MO",
        tone: "teal",
        role: "student",
        verified: false,
        connections: ["u2", "u3"],
        communities: ["c1", "c4"],
        blocked: [],
        joinedAt: now - 214 * DAY,
      },
      {
        id: "u2",
        name: "Daniel Mensah",
        email: "daniel@northbridge.demo",
        institutionId: "i1",
        department: "Computer Science",
        level: "HND 2",
        bio: "Frontend learner. I make time for football, UI critiques, and peer reviews.",
        initials: "DM",
        tone: "blue",
        role: "student",
        verified: false,
        connections: ["u1", "u4"],
        communities: ["c1", "c4"],
        blocked: [],
        joinedAt: now - 290 * DAY,
      },
      {
        id: "u3",
        name: "Zainab Bello",
        email: "zainab@northbridge.demo",
        institutionId: "i1",
        department: "Mass Communication",
        level: "ND 2",
        bio: "Campus reporter and volunteer photographer. Send me stories worth sharing.",
        initials: "ZB",
        tone: "coral",
        role: "student",
        verified: false,
        connections: ["u1"],
        communities: ["c3"],
        blocked: [],
        joinedAt: now - 178 * DAY,
      },
      {
        id: "u4",
        name: "Kelechi Nwosu",
        email: "kelechi@northbridge.demo",
        institutionId: "i1",
        department: "Business Administration",
        level: "HND 1",
        bio: "Interested in enterprise, research, and campus initiatives that keep moving after launch day.",
        initials: "KN",
        tone: "gold",
        role: "student",
        verified: false,
        connections: ["u2"],
        communities: ["c2", "c4"],
        blocked: [],
        joinedAt: now - 250 * DAY,
      },
      {
        id: "u5",
        name: "Tomi Adewale",
        email: "tomi@northbridge.demo",
        institutionId: "i1",
        department: "Electrical Engineering",
        level: "ND 2",
        bio: "Lab notes, circuit sketches, and a slowly improving sleep schedule.",
        initials: "TA",
        tone: "plum",
        role: "student",
        verified: false,
        connections: [],
        communities: ["c4"],
        blocked: [],
        joinedAt: now - 102 * DAY,
      },
      {
        id: "u6",
        name: "Student Affairs Desk",
        email: "affairs@northbridge.demo",
        institutionId: "i1",
        department: "Campus Services",
        level: "Staff",
        bio: "Verified student support and campus updates.",
        initials: "SA",
        tone: "teal",
        role: "staff",
        verified: true,
        connections: [],
        communities: ["c4"],
        blocked: [],
        joinedAt: now - 610 * DAY,
      },
      {
        id: "u7",
        name: "Rina Adeyemi",
        email: "rina@northbridge.demo",
        institutionId: "i1",
        department: "Student Support",
        level: "Staff",
        bio: "Campus moderator for the prototype environment.",
        initials: "RA",
        tone: "blue",
        role: "admin",
        verified: true,
        connections: [],
        communities: ["c1", "c2", "c3", "c4"],
        blocked: [],
        joinedAt: now - 440 * DAY,
      },
      {
        id: "u8",
        name: "Ifeoma Nnaji",
        email: "ifeoma@lakeside.demo",
        institutionId: "i2",
        department: "Computer Science",
        level: "ND 2",
        bio: "A visitor account from a partner institution, included to demonstrate multi-campus scope.",
        initials: "IN",
        tone: "plum",
        role: "student",
        verified: false,
        connections: [],
        communities: [],
        blocked: [],
        joinedAt: now - 89 * DAY,
      },
    ],
    communities: [
      {
        id: "c1",
        name: "Computer Science Circle",
        shortName: "CS",
        tone: "code",
        cover: "cover-code",
        description: "Peer help, project partners, technical events, and useful study notes.",
        department: "Computer Science",
        memberIds: ["u1", "u2", "u7"],
      },
      {
        id: "c2",
        name: "Business Lab",
        shortName: "BL",
        tone: "business",
        cover: "cover-business",
        description: "For ideas that turn into proposals, surveys, and better presentations.",
        department: "Business Administration",
        memberIds: ["u4", "u7"],
      },
      {
        id: "c3",
        name: "Campus Media Room",
        shortName: "CM",
        tone: "arts",
        cover: "cover-arts",
        description: "Stories, design, photography, and the student voice behind campus life.",
        department: "Mass Communication",
        memberIds: ["u3", "u7"],
      },
      {
        id: "c4",
        name: "Study Exchange",
        shortName: "SE",
        tone: "study",
        cover: "cover-study",
        description: "A quiet place to trade resources, revise together, and stay accountable.",
        department: "All departments",
        memberIds: ["u1", "u2", "u4", "u5", "u6", "u7"],
      },
    ],
    announcements: [
      {
        id: "a1",
        title: "Course registration support opens Friday",
        body: "Student Affairs will be available in the library annex from 10:00 to 15:00.",
        createdAt: now - 3 * 60 * 60 * 1000,
        authorId: "u6",
      },
      {
        id: "a2",
        title: "Innovation week project booths",
        body: "Applications close Tuesday. Teams from any department may apply.",
        createdAt: now - DAY - 2 * 60 * 60 * 1000,
        authorId: "u6",
      },
    ],
    posts: [
      {
        id: "p1",
        authorId: "u2",
        communityId: "c1",
        text: "The revision group for database systems is meeting in Lab 3 tomorrow at 16:00. I will bring the query practice sheet.",
        media: "media-lab",
        mediaLabel: "Computer lab study table",
        likes: ["u1", "u4", "u5"],
        comments: [
          {
            id: "cm1",
            authorId: "u1",
            text: "Count me in. I have a few normalization questions too.",
            createdAt: now - 88 * 60 * 1000,
          },
        ],
        createdAt: now - 2 * 60 * 60 * 1000,
        removed: false,
      },
      {
        id: "p2",
        authorId: "u3",
        communityId: "c3",
        text: "Looking for two students to help cover the inter-department debate. Short write-up, a few portraits, and full credit on the piece.",
        media: "media-courtyard",
        mediaLabel: "Campus courtyard at sunset",
        likes: ["u1", "u2"],
        comments: [],
        createdAt: now - 7 * 60 * 60 * 1000,
        removed: false,
      },
      {
        id: "p3",
        authorId: "u4",
        communityId: "c2",
        text: "I made a simple template for our entrepreneurship pitches: problem, audience, proof, costs, and one clear next step. It is already making our group discussions less chaotic.",
        media: "media-study",
        mediaLabel: "Notebook and presentation notes",
        likes: ["u2", "u3"],
        comments: [
          {
            id: "cm2",
            authorId: "u2",
            text: "This is exactly the kind of structure I needed for Friday.",
            createdAt: now - 5 * 60 * 60 * 1000,
          },
        ],
        createdAt: now - DAY - 3 * 60 * 60 * 1000,
        removed: false,
      },
      {
        id: "p4",
        authorId: "u5",
        communityId: "c4",
        text: "Small win: I finally understand the difference between a summary sheet and trying to rewrite the entire course handbook the night before an exam.",
        media: "",
        mediaLabel: "",
        likes: ["u1", "u3", "u4"],
        comments: [],
        createdAt: now - 2 * DAY,
        removed: false,
      },
      {
        id: "p5",
        authorId: "u6",
        communityId: "c4",
        text: "The student wellbeing desk has added afternoon appointment slots for the next two weeks. Please book through the normal college channel.",
        media: "",
        mediaLabel: "",
        likes: ["u1", "u2", "u3", "u4"],
        comments: [],
        createdAt: now - 3 * DAY,
        removed: false,
      },
    ],
    notifications: [
      {
        id: "n1",
        recipientId: "u1",
        type: "comment",
        text: "Daniel Mensah commented on a discussion you joined.",
        createdAt: now - 46 * 60 * 1000,
        read: false,
      },
      {
        id: "n2",
        recipientId: "u1",
        type: "community",
        text: "A new revision group was posted in Computer Science Circle.",
        createdAt: now - 2 * 60 * 60 * 1000,
        read: false,
      },
      {
        id: "n3",
        recipientId: "u1",
        type: "announcement",
        text: "Student Affairs posted a registration support update.",
        createdAt: now - DAY,
        read: true,
      },
    ],
    reports: [
      {
        id: "r1",
        targetType: "post",
        targetId: "p4",
        reporterId: "u3",
        reason: "Could use a moderator review",
        status: "open",
        createdAt: now - 4 * 60 * 60 * 1000,
      },
    ],
    sessionUserId: "u1",
    voting: {
      elections: [],
      positions: [],
      candidates: [],
      loading: true,
      error: "",
      selectedElectionId: "",
      votedElectionIds: [],
    },
  };
}

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (stored && Array.isArray(stored.users) && Array.isArray(stored.posts)) {
      return {
        ...stored,
        voting: {
          elections: [],
          positions: [],
          candidates: [],
          loading: true,
          error: "",
          selectedElectionId: "",
          votedElectionIds: [],
          ...(stored.voting || {}),
        },
      };
    }
  } catch (error) {
    console.warn("Campusly local data could not be read.", error);
  }
  return createSeedState();
}

let state = loadState();
let ui = {
  route: "home",
  authOpen: false,
  authMode: "login",
  authError: "",
  selectedCommunityId: "c1",
  openComments: {},
  discoverFilters: { query: "", department: "", level: "", community: "" },
  flash: null,
  loading: true,
};

const app = document.querySelector("#app");

const cloud = (() => {
  const config = window.CAMPUSLY_CONFIG;
  if (!config?.appwriteProjectId || !window.Appwrite) return null;
  const client = new Appwrite.Client()
    .setEndpoint(config.appwriteEndpoint)
    .setProject(config.appwriteProjectId);
  return {
    config,
    account: new Appwrite.Account(client),
    tables: new Appwrite.TablesDB(client),
    ID: Appwrite.ID,
  };
})();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function cloudTable(name) {
  return cloud?.config?.appwriteTables?.[name] || "";
}

function cloudErrorMessage(error) {
  return error?.message || "Appwrite could not be reached. Check the table permissions and deployment settings.";
}

function ensureCloudProfile(authUser, profile = {}) {
  if (!authUser?.$id) return null;
  let user = userById(authUser.$id);
  const name = profile.name || authUser.name || authUser.email?.split("@")[0] || "Student";
  if (!user) {
    user = {
      id: authUser.$id,
      name,
      email: authUser.email || "",
      institutionId: profile.institutionId || "i1",
      department: profile.department || state.departments[0],
      level: profile.level || state.levels[0],
      bio: "New to Campusly and ready to meet the campus community.",
      initials: name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "CU",
      tone: "teal",
      role: "student",
      verified: Boolean(authUser.emailVerification),
      connections: [],
      communities: [],
      blocked: [],
      joinedAt: Date.now(),
    };
    state.users.push(user);
  }
  state.sessionUserId = user.id;
  return user;
}

async function refreshCloudSession() {
  if (!cloud || cloud.config.useCloudAuth === false) return null;
  try {
    const authUser = await cloud.account.get();
    ensureCloudProfile(authUser);
    saveState();
    return authUser;
  } catch {
    return null;
  }
}

async function refreshVotingData() {
  if (!cloud) {
    state.voting.loading = false;
    state.voting.error = "Cloud configuration is missing. Add config.js before deploying.";
    return;
  }
  state.voting.loading = true;
  state.voting.error = "";
  render();
  try {
    const databaseId = cloud.config.appwriteDatabaseId;
    const [elections, positions, candidates] = await Promise.all([
      cloud.tables.listRows({ databaseId, tableId: cloudTable("elections") }),
      cloud.tables.listRows({ databaseId, tableId: cloudTable("positions") }),
      cloud.tables.listRows({ databaseId, tableId: cloudTable("candidates") }),
    ]);
    state.voting.elections = elections.rows || [];
    state.voting.positions = positions.rows || [];
    state.voting.candidates = candidates.rows || [];
    if (!state.voting.selectedElectionId && state.voting.elections[0]) {
      state.voting.selectedElectionId = state.voting.elections[0].$id;
    }
  } catch (error) {
    state.voting.error = cloudErrorMessage(error);
  } finally {
    state.voting.loading = false;
    render();
  }
}

function currentUser() {
  return state.users.find((user) => user.id === state.sessionUserId) || null;
}

function userById(id) {
  return state.users.find((user) => user.id === id) || null;
}

function communityById(id) {
  return state.communities.find((community) => community.id === id) || null;
}

function institutionById(id) {
  return state.institutions.find((institution) => institution.id === id) || null;
}

function isAdmin(user = currentUser()) {
  return Boolean(user && (user.role === "admin" || user.role === "staff"));
}

function idFor(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>'"]/g, (character) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#039;", '"': "&quot;" };
    return entities[character];
  });
}

function relativeTime(timestamp) {
  const seconds = Math.max(0, Math.floor((Date.now() - Number(timestamp)) / 1000));
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 172800) return "yesterday";
  return `${Math.floor(seconds / 86400)}d ago`;
}

function avatar(user, size = "") {
  const [background, foreground] = avatarTones[user?.tone] || avatarTones.blue;
  const sizeClass = size ? ` ${size}` : "";
  const name = escapeHTML(user?.name || "Unknown member");
  const initials = escapeHTML(user?.initials || "??");
  const image = user?.imageUrl
    ? `<img src="${escapeHTML(user.imageUrl)}" alt="${name}" />`
    : initials;
  return `<span class="avatar${sizeClass}" style="--avatar-bg:${background};--avatar-fg:${foreground}">${image}</span>`;
}

function verifiedMark(user) {
  return user?.verified ? `<span class="verified" aria-label="Verified account">Verified</span>` : "";
}

function navButtons(className) {
  return routeItems
    .filter(([route]) => className !== "bottom-nav" || route !== "admin")
    .map(([route, label, icon]) => {
      const active = ui.route === route ? " active" : "";
      return `<button class="${active.trim()}" data-action="navigate" data-route="${route}" type="button"><span>${icon}</span><span>${label}</span></button>`;
    })
    .join("");
}

function sidebarMarkup() {
  return `<aside class="sidebar">
    <a class="brand" href="#home" data-action="navigate" data-route="home"><span class="brand-mark">C</span><span>Campusly</span></a>
    <nav class="side-nav" aria-label="Primary navigation">${navButtons("side-nav")}</nav>
    <div class="sidebar-footer"><p>Private student communities for focused campus life.</p></div>
  </aside>`;
}

function topbarMarkup() {
  const user = currentUser();
  const unread = user ? state.notifications.filter((item) => item.recipientId === user.id && !item.read).length : 0;
  const userContent = user
    ? `<span class="account-name">${escapeHTML(user.name)}</span>${avatar(user, "small")}<button class="button secondary compact" data-action="logout" type="button">Log out</button>`
    : `<button class="button primary" data-action="open-auth" type="button">Sign in</button>`;
  return `<header class="topbar">
    <a class="brand" href="#home" data-action="navigate" data-route="home"><span class="brand-mark">C</span><span>Campusly</span></a>
    <div class="topbar-actions">
      <button class="button secondary compact" data-action="create-focus" type="button">Post</button>
      <button class="button icon secondary compact" aria-label="Open updates" title="Updates" data-action="navigate" data-route="notifications" type="button">U${unread ? "*" : ""}</button>
      <div class="account-row">${userContent}</div>
    </div>
  </header>`;
}

function flashMarkup() {
  if (!ui.flash) return "";
  return `<div class="notice ${ui.flash.type === "warning" ? "warning" : ""}" role="status"><h3>${escapeHTML(ui.flash.title)}</h3><p>${escapeHTML(ui.flash.body)}</p></div>`;
}

function render() {
  if (ui.loading) {
    app.innerHTML = `<main class="loading-screen"><div><div class="loading-mark"></div><p>Preparing your campus space...</p></div></main>`;
    return;
  }

  app.innerHTML = `<div class="app-shell">
    ${sidebarMarkup()}
    <main class="main">
      ${topbarMarkup()}
      ${routeMarkup()}
    </main>
    <nav class="bottom-nav" aria-label="Mobile navigation">${navButtons("bottom-nav")}</nav>
    ${ui.authOpen ? authModalMarkup() : ""}
  </div>`;
}

function routeMarkup() {
  switch (ui.route) {
    case "voting":
      return votingMarkup();
    case "discover":
      return discoverMarkup();
    case "communities":
      return communitiesMarkup();
    case "notifications":
      return notificationsMarkup();
    case "profile":
      return profileMarkup();
    case "admin":
      return adminMarkup();
    case "home":
    default:
      return homeMarkup();
  }
}

function votingMarkup() {
  const elections = state.voting.elections || [];
  const selected = elections.find((item) => item.$id === state.voting.selectedElectionId) || elections[0];
  const voted = selected && state.voting.votedElectionIds.includes(selected.$id);
  const positions = selected ? state.voting.positions.filter((item) => item.electionId === selected.$id) : [];
  const status = String(selected?.status || "").toLowerCase();
  const open = ["open", "active", "published"].includes(status);

  return `<section class="page">
    ${flashMarkup()}
    ${pageTitle("School voting", "Secure campus elections", `<button class="button secondary compact" data-action="refresh-voting" type="button">Refresh</button>`)}
    ${state.voting.error ? `<section class="notice warning"><h3>Voting data could not load</h3><p>${escapeHTML(state.voting.error)}</p><p class="field-note">Confirm that authenticated users have read access to the elections, positions, and candidates tables.</p></section>` : ""}
    ${state.voting.loading ? `<section class="empty-state"><div class="empty-symbol">V</div><h2>Loading elections</h2><p>Connecting to the Appwrite voting database.</p></section>` : ""}
    ${!state.voting.loading && !elections.length ? emptyMarkup("No election is published yet", "Once an election row is added to Appwrite, it will appear here automatically.") : ""}
    ${elections.length ? `<section class="voting-layout"><aside class="panel election-list"><div class="section-heading"><h2>Available elections</h2><span class="meta">${elections.length}</span></div>${elections.map((election) => `<button class="election-option ${election.$id === selected?.$id ? "selected" : ""}" data-action="select-election" data-id="${escapeHTML(election.$id)}" type="button"><strong>${escapeHTML(election.name || "Untitled election")}</strong><span>${escapeHTML(election.status || "Draft")}</span></button>`).join("")}</aside><div class="panel voting-panel">${selected ? `<div class="section-heading"><div><p class="eyebrow">${escapeHTML(selected.status || "Election")}</p><h2>${escapeHTML(selected.name || "Campus election")}</h2></div><span class="tag ${open ? "teal" : "gold"}">${open ? "Open" : "Not open"}</span></div>${selected.description ? `<p class="subtle-copy">${escapeHTML(selected.description)}</p>` : ""}${voted ? `<section class="notice"><h3>Vote recorded</h3><p>Your participation for this election has already been recorded on this device.</p></section>` : positions.length ? `<form id="vote-form" data-election-id="${escapeHTML(selected.$id)}"><div class="vote-groups">${positions.map((position) => { const candidates = state.voting.candidates.filter((candidate) => candidate.positionId === position.$id && candidate.electionId === selected.$id && candidate.approved !== false); return `<fieldset class="vote-group"><legend>${escapeHTML(position.name || "Position")}</legend>${candidates.length ? candidates.map((candidate) => `<label class="candidate-option"><input type="radio" name="vote-${escapeHTML(position.$id)}" value="${escapeHTML(candidate.$id)}" /><span><strong>${escapeHTML(candidate.name || "Candidate")}</strong><small>${escapeHTML([candidate.department, candidate.level].filter(Boolean).join(" · "))}</small>${candidate.manifesto ? `<small>${escapeHTML(candidate.manifesto).slice(0, 180)}</small>` : ""}</span></label>`).join("") : `<p class="field-note">No approved candidates have been added for this position.</p>`}</fieldset>`; }).join("")}</div><button class="button primary" type="submit" ${open ? "" : "disabled"}>Submit vote</button></form>` : emptyMarkup("Positions are not ready", "Add positions and approved candidates in Appwrite before opening this election.")}` : ""}</div></section>` : ""}
  </section>`;
}

function pageTitle(title, eyebrow, right = "") {
  return `<div class="page-title-row"><div><p class="eyebrow">${escapeHTML(eyebrow)}</p><h1>${escapeHTML(title)}</h1></div>${right}</div>`;
}

function homeMarkup() {
  const user = currentUser();
  const posts = visiblePosts();
  return `<section class="page">
    ${flashMarkup()}
    <div class="content-grid">
      <div class="feed-stack">
        ${pageTitle("Your campus, in one place", "Northbridge Polytechnic")}
        ${user ? composerMarkup(user) : signedOutComposerMarkup()}
        <div class="section-heading"><h2>Community feed</h2><span class="meta">${posts.length} posts</span></div>
        ${posts.length ? `<div class="feed-stack">${posts.map(postMarkup).join("")}</div>` : emptyMarkup("No posts yet", "Start a conversation with people in your student community.")}
      </div>
      <aside class="right-rail">
        ${announcementsMarkup()}
        ${trendingCommunitiesMarkup()}
      </aside>
    </div>
  </section>`;
}

function signedOutComposerMarkup() {
  return `<section class="composer"><div class="composer-head"><span class="avatar">C</span><div><h2>Join the conversation</h2><p class="subtle-copy">Sign in to share a campus update.</p></div></div><div class="form-actions" style="margin-top:12px"><button class="button primary" data-action="open-auth" type="button">Sign in</button></div></section>`;
}

function composerMarkup(user) {
  const options = state.communities
    .filter((community) => community.memberIds.includes(user.id))
    .map((community) => `<option value="${community.id}">${escapeHTML(community.name)}</option>`)
    .join("");
  return `<form class="composer" id="post-form">
    <div class="composer-head">${avatar(user)}<div><h2>Share something useful</h2><p class="subtle-copy">Visible to your college community.</p></div></div>
    <textarea name="postText" maxlength="500" placeholder="What is happening on campus?" aria-label="Post text"></textarea>
    <div class="composer-footer">
      <div class="form-grid two">
        <div class="field"><label for="post-community">Community</label><select id="post-community" name="communityId">${options}</select></div>
        <div class="field"><label for="post-image">Image URL</label><input id="post-image" name="imageUrl" type="url" placeholder="Optional image link" /></div>
      </div>
      <button class="button primary" type="submit">Publish post</button>
    </div>
  </form>`;
}

function announcementsMarkup() {
  return `<section class="panel"><div class="rail-heading"><h2>Official updates</h2><span class="announcement-badge">Verified</span></div>${state.announcements
    .slice()
    .sort((a, b) => b.createdAt - a.createdAt)
    .map((announcement) => `<article class="announcement-item"><span class="meta">${relativeTime(announcement.createdAt)}</span><h3>${escapeHTML(announcement.title)}</h3><p class="card-description">${escapeHTML(announcement.body)}</p></article>`)
    .join("")}</section>`;
}

function trendingCommunitiesMarkup() {
  const items = state.communities
    .slice()
    .sort((a, b) => b.memberIds.length - a.memberIds.length)
    .slice(0, 3)
    .map((community) => `<div class="member-row"><div><strong>${escapeHTML(community.name)}</strong><span class="meta">${community.memberIds.length} members</span></div><button class="button quiet compact" data-action="select-community" data-id="${community.id}" type="button">View</button></div>`)
    .join("");
  return `<section class="panel"><div class="rail-heading"><h2>Active communities</h2><button class="button quiet compact" data-action="navigate" data-route="communities" type="button">All</button></div>${items}</section>`;
}

function visiblePosts() {
  const user = currentUser();
  const blocked = new Set(user?.blocked || []);
  return state.posts
    .filter((post) => !post.removed && !blocked.has(post.authorId))
    .sort((a, b) => b.createdAt - a.createdAt);
}

function postMarkup(post) {
  const author = userById(post.authorId);
  const community = communityById(post.communityId);
  const user = currentUser();
  const liked = Boolean(user && post.likes.includes(user.id));
  const commentsOpen = Boolean(ui.openComments[post.id]);
  const ownPost = Boolean(user && post.authorId === user.id);
  const media = post.imageUrl
    ? `<img class="remote-image" src="${escapeHTML(post.imageUrl)}" alt="Shared by ${escapeHTML(author?.name || "student")}" />`
    : post.media
      ? `<div class="post-media ${escapeHTML(post.media)}"><span>${escapeHTML(post.mediaLabel)}</span></div>`
      : "";
  return `<article class="card post" aria-label="Post by ${escapeHTML(author?.name || "student")}">
    <div class="post-main">
      <div class="post-head">
        <div class="author">${avatar(author)}<div><span class="author-name">${escapeHTML(author?.name || "Unknown member")}${verifiedMark(author)}</span><span class="author-meta">${escapeHTML(community?.name || "Campus feed")} / ${relativeTime(post.createdAt)}</span></div></div>
        ${ownPost ? `<button class="button danger compact" data-action="delete-post" data-id="${post.id}" type="button">Delete</button>` : ""}
      </div>
      <p class="post-copy">${escapeHTML(post.text)}</p>
    </div>
    ${media}
    <div class="post-actions">
      <div class="post-actions-left">
        <button class="button compact ${liked ? "active-action" : ""}" data-action="like-post" data-id="${post.id}" type="button">Like ${post.likes.length}</button>
        <button class="button compact" data-action="toggle-comments" data-id="${post.id}" type="button">Comments ${post.comments.length}</button>
      </div>
      ${user && !ownPost ? `<button class="button quiet compact" data-action="report-post" data-id="${post.id}" type="button">Report</button>` : ""}
    </div>
    ${commentsOpen ? commentsMarkup(post) : ""}
  </article>`;
}

function commentsMarkup(post) {
  const user = currentUser();
  const comments = post.comments
    .map((comment) => {
      const author = userById(comment.authorId);
      return `<article class="comment"><div class="comment-head">${avatar(author, "small")}<div><span class="author-name">${escapeHTML(author?.name || "Member")}</span><span class="meta">${relativeTime(comment.createdAt)}</span></div></div><p class="comment-copy">${escapeHTML(comment.text)}</p></article>`;
    })
    .join("");
  return `<div class="comments-wrap"><div class="comment-list">${comments || `<span class="meta">No comments yet.</span>`}</div>${user ? `<form class="comment-form" data-post-id="${post.id}"><input name="commentText" maxlength="280" aria-label="Add a comment" placeholder="Add a thoughtful comment" /><button class="button primary compact" type="submit">Reply</button></form>` : ""}</div>`;
}

function discoverMarkup() {
  const users = filteredUsers();
  const filters = ui.discoverFilters;
  const departmentOptions = state.departments.map((item) => `<option value="${escapeHTML(item)}" ${filters.department === item ? "selected" : ""}>${escapeHTML(item)}</option>`).join("");
  const levelOptions = state.levels.map((item) => `<option value="${escapeHTML(item)}" ${filters.level === item ? "selected" : ""}>${escapeHTML(item)}</option>`).join("");
  const communityOptions = state.communities.map((item) => `<option value="${item.id}" ${filters.community === item.id ? "selected" : ""}>${escapeHTML(item.name)}</option>`).join("");
  return `<section class="page">
    ${flashMarkup()}
    ${pageTitle("Find your people", "Discover students")}
    <form class="panel discover-toolbar" id="discover-form">
      <div class="field"><label for="student-search">Search students</label><input id="student-search" name="query" value="${escapeHTML(filters.query)}" placeholder="Name, interest, or department" /></div>
      <div class="filter-grid">
        <div class="field"><label for="filter-department">Department</label><select id="filter-department" name="department"><option value="">All departments</option>${departmentOptions}</select></div>
        <div class="field"><label for="filter-level">Level</label><select id="filter-level" name="level"><option value="">All levels</option>${levelOptions}</select></div>
        <div class="field"><label for="filter-community">Community</label><select id="filter-community" name="community"><option value="">All communities</option>${communityOptions}</select></div>
      </div>
      <div class="filter-actions"><button class="button primary" type="submit">Apply filters</button><button class="button secondary" data-action="clear-filters" type="button">Clear</button></div>
    </form>
    ${users.length ? `<div class="student-grid">${users.map(studentCardMarkup).join("")}</div>` : emptyMarkup("No students match", "Try a broader search or clear one of the filters.")}
  </section>`;
}

function filteredUsers() {
  const user = currentUser();
  const filters = ui.discoverFilters;
  const query = filters.query.trim().toLowerCase();
  const blocked = new Set(user?.blocked || []);
  return state.users.filter((candidate) => {
    if (candidate.id === user?.id || candidate.role === "admin" || blocked.has(candidate.id)) return false;
    if (user && candidate.institutionId !== user.institutionId) return false;
    const inCommunity = !filters.community || candidate.communities.includes(filters.community);
    const haystack = `${candidate.name} ${candidate.department} ${candidate.bio}`.toLowerCase();
    return (!query || haystack.includes(query))
      && (!filters.department || candidate.department === filters.department)
      && (!filters.level || candidate.level === filters.level)
      && inCommunity;
  });
}

function studentCardMarkup(student) {
  const user = currentUser();
  const connected = Boolean(user?.connections.includes(student.id));
  const institution = institutionById(student.institutionId);
  return `<article class="card student-card"><div class="student-top">${avatar(student)}<div><span class="student-name">${escapeHTML(student.name)}${verifiedMark(student)}</span><span class="meta">${escapeHTML(student.department)} / ${escapeHTML(student.level)}</span><span class="meta">${escapeHTML(institution?.name || "Campus member")}</span><p class="student-bio">${escapeHTML(student.bio)}</p></div></div>
    ${user ? `<div class="inline-actions"><button class="button ${connected ? "secondary" : "primary"} compact" data-action="toggle-connect" data-id="${student.id}" type="button">${connected ? "Connected" : "Connect"}</button><button class="button quiet compact" data-action="report-user" data-id="${student.id}" type="button">Report</button><button class="button quiet compact" data-action="block-user" data-id="${student.id}" type="button">Block</button></div>` : `<button class="button primary compact" data-action="open-auth" type="button">Sign in to connect</button>`}
  </article>`;
}

function communitiesMarkup() {
  const user = currentUser();
  const selected = communityById(ui.selectedCommunityId) || state.communities[0];
  const selectedPosts = visiblePosts().filter((post) => post.communityId === selected.id).slice(0, 3);
  return `<section class="page">
    ${flashMarkup()}
    ${pageTitle("Communities", "Campus groups")}
    ${selected ? `<section class="community-detail"><div class="community-detail-head"><span class="community-icon ${escapeHTML(selected.tone)}">${escapeHTML(selected.shortName)}</span><div><h2>${escapeHTML(selected.name)}</h2><p class="subtle-copy">${escapeHTML(selected.description)}</p><div class="profile-meta"><span class="tag teal">${selected.memberIds.length} members</span><span class="tag blue">${escapeHTML(selected.department)}</span></div></div>${communityJoinButton(selected, user)}</div></section>` : ""}
    <div class="content-grid">
      <div class="community-list"><div class="section-heading"><h2>Browse groups</h2></div><div class="community-grid">${state.communities.map((community) => communityCardMarkup(community, user)).join("")}</div></div>
      <aside class="right-rail"><section class="panel"><div class="rail-heading"><h2>Recent in ${escapeHTML(selected?.shortName || "group")}</h2></div>${selectedPosts.length ? selectedPosts.map((post) => `<div class="announcement-item"><strong>${escapeHTML(userById(post.authorId)?.name || "Member")}</strong><p class="card-description">${escapeHTML(post.text).slice(0, 122)}${post.text.length > 122 ? "..." : ""}</p></div>`).join("") : `<p class="subtle-copy">No posts in this group yet.</p>`}</section></aside>
    </div>
  </section>`;
}

function communityCardMarkup(community, user) {
  const selected = community.id === ui.selectedCommunityId;
  return `<article class="card community-card"><div class="community-cover ${escapeHTML(community.cover)}"></div><div class="community-card-body"><div class="community-card-head"><div><h3>${escapeHTML(community.name)}</h3><span class="meta">${community.memberIds.length} members</span></div><span class="community-icon ${escapeHTML(community.tone)}" style="width:32px;height:32px;font-size:11px">${escapeHTML(community.shortName)}</span></div><p class="card-description">${escapeHTML(community.description)}</p><div class="inline-actions"><button class="button ${selected ? "secondary" : "quiet"} compact" data-action="select-community" data-id="${community.id}" type="button">${selected ? "Viewing" : "View"}</button>${communityJoinButton(community, user, true)}</div></div></article>`;
}

function communityJoinButton(community, user, compact = false) {
  if (!user) return `<button class="button primary ${compact ? "compact" : ""}" data-action="open-auth" type="button">Sign in to join</button>`;
  const member = community.memberIds.includes(user.id);
  return `<button class="button ${member ? "secondary" : "primary"} ${compact ? "compact" : ""}" data-action="toggle-community" data-id="${community.id}" type="button">${member ? "Joined" : "Join"}</button>`;
}

function notificationsMarkup() {
  const user = currentUser();
  if (!user) return signedOutPage("Updates are waiting", "Sign in to see replies, community activity, and official notices.");
  const notifications = state.notifications
    .filter((item) => item.recipientId === user.id)
    .sort((a, b) => b.createdAt - a.createdAt);
  const unread = notifications.filter((item) => !item.read).length;
  return `<section class="page">
    ${flashMarkup()}
    ${pageTitle("Updates", `${unread} unread`, `<button class="button secondary compact" data-action="mark-all-read" type="button">Mark all read</button>`)}
    ${notifications.length ? `<div class="notification-list">${notifications.map(notificationMarkup).join("")}</div>` : emptyMarkup("All caught up", "New replies and campus notices will appear here.")}
  </section>`;
}

function notificationMarkup(item) {
  const symbol = item.type === "announcement" ? "!" : item.type === "comment" ? "C" : "G";
  return `<article class="card notification-item ${item.read ? "" : "unread"}"><span class="avatar small">${symbol}</span><div class="notification-copy"><p>${escapeHTML(item.text)}</p><span class="meta">${relativeTime(item.createdAt)}</span></div>${item.read ? "" : `<button class="button quiet compact" data-action="mark-read" data-id="${item.id}" type="button">Read</button>`}</article>`;
}

function profileMarkup() {
  const user = currentUser();
  if (!user) return signedOutPage("Your profile is private", "Sign in to manage your profile and your campus posts.");
  const userPosts = visiblePosts().filter((post) => post.authorId === user.id);
  const institution = institutionById(user.institutionId);
  return `<section class="page">
    ${flashMarkup()}
    ${pageTitle("Your profile", "Student account")}
    <section class="profile-hero"><div class="profile-head">${avatar(user, "large")}<div><h2>${escapeHTML(user.name)}${verifiedMark(user)}</h2><span class="meta">${escapeHTML(user.department)} / ${escapeHTML(user.level)}</span><span class="meta">${escapeHTML(institution?.name || "Campus member")}</span><p class="profile-copy">${escapeHTML(user.bio)}</p><div class="stats-row"><span class="stat"><strong>${userPosts.length}</strong><span>Posts</span></span><span class="stat"><strong>${user.connections.length}</strong><span>Connections</span></span><span class="stat"><strong>${user.communities.length}</strong><span>Communities</span></span></div></div></div></section>
    <div class="profile-layout"><div><div class="section-heading"><h2>Your posts</h2></div>${userPosts.length ? `<div class="feed-stack">${userPosts.map(postMarkup).join("")}</div>` : emptyMarkup("Nothing posted yet", "Your posts will stay connected to your campus communities.")}</div>${profileFormMarkup(user)}</div>
  </section>`;
}

function profileFormMarkup(user) {
  const institutionOptions = state.institutions.map((item) => `<option value="${item.id}" ${item.id === user.institutionId ? "selected" : ""}>${escapeHTML(item.name)}</option>`).join("");
  const departmentOptions = state.departments.map((item) => `<option value="${escapeHTML(item)}" ${item === user.department ? "selected" : ""}>${escapeHTML(item)}</option>`).join("");
  const levelOptions = state.levels.map((item) => `<option value="${escapeHTML(item)}" ${item === user.level ? "selected" : ""}>${escapeHTML(item)}</option>`).join("");
  return `<form class="panel form-grid" id="profile-form"><div class="section-heading"><h2>Edit profile</h2></div><div class="field"><label for="profile-name">Name</label><input id="profile-name" name="name" required maxlength="70" value="${escapeHTML(user.name)}" /></div><div class="field"><label for="profile-bio">Bio</label><textarea id="profile-bio" name="bio" maxlength="250">${escapeHTML(user.bio)}</textarea></div><div class="field"><label for="profile-image">Photo URL</label><input id="profile-image" name="imageUrl" type="url" value="${escapeHTML(user.imageUrl || "")}" placeholder="Optional image link" /></div><div class="field"><label for="profile-institution">Institution</label><select id="profile-institution" name="institutionId">${institutionOptions}</select></div><div class="form-grid two"><div class="field"><label for="profile-department">Department</label><select id="profile-department" name="department">${departmentOptions}</select></div><div class="field"><label for="profile-level">Level</label><select id="profile-level" name="level">${levelOptions}</select></div></div><button class="button primary" type="submit">Save changes</button></form>`;
}

function adminMarkup() {
  const user = currentUser();
  if (!isAdmin(user)) {
    return `<section class="page">${pageTitle("Moderation", "Protected workspace")}<section class="notice warning"><h3>Admin access required</h3><p>This view is only available to staff roles in the prototype.</p><div class="form-actions" style="margin-top:12px"><button class="button primary" data-action="switch-admin" type="button">Open moderator demo</button></div></section></section>`;
  }
  const activeUsers = state.users.filter((item) => item.role === "student").length;
  const openReports = state.reports.filter((item) => item.status === "open");
  const visibleUsers = state.users.filter((item) => item.role === "student").slice(0, 6);
  return `<section class="page">
    ${flashMarkup()}
    ${pageTitle("Moderation overview", "Staff workspace", `<button class="button secondary compact" data-action="switch-student" type="button">Student view</button>`)}
    <div class="admin-grid"><article class="admin-stat"><p>Registered students</p><strong>${activeUsers}</strong></article><article class="admin-stat"><p>Published posts</p><strong>${state.posts.filter((post) => !post.removed).length}</strong></article><article class="admin-stat"><p>Communities</p><strong>${state.communities.length}</strong></article><article class="admin-stat"><p>Open reports</p><strong>${openReports.length}</strong></article></div>
    <div class="content-grid" style="margin-top:16px"><div class="stack"><section class="panel"><div class="section-heading"><h2>Reported content</h2><span class="meta">${openReports.length} open</span></div>${openReports.length ? `<div class="admin-list">${openReports.map(reportMarkup).join("")}</div>` : `<p class="subtle-copy">No open reports right now.</p>`}</section><section class="panel"><div class="section-heading"><h2>Content controls</h2></div><div class="admin-list">${state.posts.filter((post) => !post.removed).slice(0, 5).map(adminPostMarkup).join("")}</div></section></div><aside class="right-rail"><section class="panel"><div class="section-heading"><h2>Student accounts</h2></div><div class="admin-list">${visibleUsers.map(adminUserMarkup).join("")}</div></section><section class="notice"><h3>Prototype data</h3><p>Roles are simulated in this browser. A production build would enforce permissions on the server.</p></section></aside></div>
  </section>`;
}

function reportMarkup(report) {
  const reporter = userById(report.reporterId);
  const target = report.targetType === "post" ? state.posts.find((post) => post.id === report.targetId) : userById(report.targetId);
  const targetLabel = report.targetType === "post" ? `Post by ${userById(target?.authorId)?.name || "unknown member"}` : target?.name || "Unknown account";
  return `<article class="report-row"><div><span class="report-title">${escapeHTML(targetLabel)}</span><span class="meta">${escapeHTML(report.reason)} / reported by ${escapeHTML(reporter?.name || "member")} / ${relativeTime(report.createdAt)}</span></div><div class="report-actions"><button class="button primary compact" data-action="resolve-report" data-id="${report.id}" type="button">Resolve</button><button class="button secondary compact" data-action="dismiss-report" data-id="${report.id}" type="button">Dismiss</button></div></article>`;
}

function adminPostMarkup(post) {
  const author = userById(post.authorId);
  return `<article class="report-row"><div><span class="report-title">${escapeHTML(author?.name || "Member")}</span><span class="meta">${escapeHTML(post.text).slice(0, 95)}${post.text.length > 95 ? "..." : ""}</span></div><button class="button danger compact" data-action="admin-remove-post" data-id="${post.id}" type="button">Remove</button></article>`;
}

function adminUserMarkup(student) {
  return `<article class="user-row"><div class="author">${avatar(student, "small")}<div><span class="user-row-name">${escapeHTML(student.name)}</span><span class="meta">${escapeHTML(student.department)} / ${escapeHTML(student.level)}</span></div></div><div class="user-actions"><button class="button ${student.suspended ? "secondary" : "danger"} compact" data-action="toggle-suspend" data-id="${student.id}" type="button">${student.suspended ? "Restore" : "Suspend"}</button></div></article>`;
}

function signedOutPage(title, body) {
  return `<section class="page">${pageTitle(title, "Campusly")}<section class="empty-state"><div class="empty-symbol">C</div><h2>${escapeHTML(title)}</h2><p>${escapeHTML(body)}</p><div class="form-actions" style="justify-content:center;margin-top:14px"><button class="button primary" data-action="open-auth" type="button">Sign in</button></div></section></section>`;
}

function emptyMarkup(title, body) {
  return `<section class="empty-state"><div class="empty-symbol">+</div><h2>${escapeHTML(title)}</h2><p>${escapeHTML(body)}</p></section>`;
}

function authModalMarkup() {
  const login = ui.authMode === "login";
  const departments = state.departments.map((item) => `<option value="${escapeHTML(item)}">${escapeHTML(item)}</option>`).join("");
  const levels = state.levels.map((item) => `<option value="${escapeHTML(item)}">${escapeHTML(item)}</option>`).join("");
  const institutions = state.institutions.map((item) => `<option value="${item.id}">${escapeHTML(item.name)}</option>`).join("");
  const form = login
    ? `<form class="form-grid" id="auth-form" data-mode="login"><div class="field"><label for="login-email">College email</label><input id="login-email" name="email" type="email" required placeholder="name@college.edu" /></div><div class="field"><label for="login-password">Password</label><input id="login-password" name="password" type="password" required minlength="6" placeholder="At least 6 characters" /></div>${ui.authError ? `<p class="error-message">${escapeHTML(ui.authError)}</p>` : ""}<button class="button primary" type="submit">Sign in</button><button class="button quiet compact" data-action="forgot-password" type="button">Forgot password?</button></form>`
    : `<form class="form-grid" id="auth-form" data-mode="signup"><div class="field"><label for="signup-name">Full name</label><input id="signup-name" name="name" required maxlength="70" /></div><div class="field"><label for="signup-email">College email</label><input id="signup-email" name="email" type="email" required /></div><div class="form-grid two"><div class="field"><label for="signup-department">Department</label><select id="signup-department" name="department">${departments}</select></div><div class="field"><label for="signup-level">Level</label><select id="signup-level" name="level">${levels}</select></div></div><div class="field"><label for="signup-institution">Institution</label><select id="signup-institution" name="institutionId">${institutions}</select></div><div class="field"><label for="signup-password">Password</label><input id="signup-password" name="password" type="password" required minlength="6" /></div>${ui.authError ? `<p class="error-message">${escapeHTML(ui.authError)}</p>` : ""}<button class="button primary" type="submit">Create account</button></form>`;
  return `<div class="modal-backdrop" data-action="close-auth-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="auth-title"><div class="modal-head"><div><h2 id="auth-title">${login ? "Welcome back" : "Create your student account"}</h2><p class="subtle-copy">Campusly keeps the prototype focused on your college community.</p></div><button class="button icon secondary compact" data-action="close-auth" aria-label="Close sign in" type="button">X</button></div><div class="modal-body"><div class="tab-row"><button class="${login ? "active" : ""}" data-action="auth-tab" data-mode="login" type="button">Sign in</button><button class="${login ? "" : "active"}" data-action="auth-tab" data-mode="signup" type="button">Create account</button></div>${form}<div class="demo-accounts"><button class="button secondary compact" data-action="demo-login" data-id="u1" type="button">Student demo</button><button class="button secondary compact" data-action="demo-login" data-id="u7" type="button">Moderator demo</button></div></div></section></div>`;
}

function requireUser() {
  const user = currentUser();
  if (!user) {
    ui.authOpen = true;
    ui.authError = "Sign in to continue.";
    render();
    return null;
  }
  return user;
}

function setFlash(title, body, type = "success") {
  ui.flash = { title, body, type };
  window.setTimeout(() => {
    if (ui.flash?.title === title) {
      ui.flash = null;
      render();
    }
  }, 4500);
}

function persistAndRender() {
  saveState();
  render();
}

function addNotification(recipientId, type, text) {
  state.notifications.unshift({ id: idFor("n"), recipientId, type, text, createdAt: Date.now(), read: false });
}

function handleClick(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;

  if (action === "close-auth-backdrop") {
    if (event.target === button) {
      ui.authOpen = false;
      ui.authError = "";
      render();
    }
    return;
  }

  switch (action) {
    case "navigate":
      ui.route = button.dataset.route;
      ui.flash = null;
      render();
      break;
    case "open-auth":
      ui.authOpen = true;
      ui.authError = "";
      render();
      break;
    case "close-auth":
      ui.authOpen = false;
      ui.authError = "";
      render();
      break;
    case "auth-tab":
      ui.authMode = button.dataset.mode;
      ui.authError = "";
      render();
      break;
    case "forgot-password":
      ui.authError = "Password reset is not connected in this local prototype.";
      render();
      break;
    case "demo-login":
      state.sessionUserId = id;
      ui.authOpen = false;
      ui.authError = "";
      setFlash("Signed in", `You are viewing Campusly as ${userById(id)?.name || "a member"}.`);
      persistAndRender();
      break;
    case "logout":
      if (cloud) void cloud.account.deleteSession("current").catch(() => {});
      state.sessionUserId = null;
      ui.route = "home";
      setFlash("Signed out", "Your local demo session has ended.");
      persistAndRender();
      break;
    case "refresh-voting":
      void refreshVotingData();
      break;
    case "select-election":
      state.voting.selectedElectionId = id;
      render();
      break;
    case "cast-vote":
      void castVote(button.closest("form"));
      break;
    case "create-focus":
      if (!requireUser()) return;
      ui.route = "home";
      render();
      window.setTimeout(() => document.querySelector("#post-form textarea")?.focus(), 0);
      break;
    case "like-post":
      toggleLike(id);
      break;
    case "toggle-comments":
      ui.openComments[id] = !ui.openComments[id];
      render();
      break;
    case "delete-post":
      deleteOwnPost(id);
      break;
    case "report-post":
      reportTarget("post", id, "Reported from the community feed");
      break;
    case "clear-filters":
      ui.discoverFilters = { query: "", department: "", level: "", community: "" };
      render();
      break;
    case "toggle-connect":
      toggleConnection(id);
      break;
    case "report-user":
      reportTarget("user", id, "Reported from student discovery");
      break;
    case "block-user":
      blockUser(id);
      break;
    case "select-community":
      ui.selectedCommunityId = id;
      ui.route = "communities";
      render();
      break;
    case "toggle-community":
      toggleCommunity(id);
      break;
    case "mark-read":
      markRead(id);
      break;
    case "mark-all-read":
      markAllRead();
      break;
    case "switch-admin":
      state.sessionUserId = "u7";
      ui.route = "admin";
      setFlash("Moderator demo active", "This account can review reports and manage example content.");
      persistAndRender();
      break;
    case "switch-student":
      state.sessionUserId = "u1";
      ui.route = "home";
      setFlash("Student demo active", "You are back in the student experience.");
      persistAndRender();
      break;
    case "resolve-report":
      updateReport(id, "resolved");
      break;
    case "dismiss-report":
      updateReport(id, "dismissed");
      break;
    case "admin-remove-post":
      removePostAsAdmin(id);
      break;
    case "toggle-suspend":
      toggleSuspend(id);
      break;
    default:
      break;
  }
}

function handleSubmit(event) {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  if (form.id === "post-form") {
    event.preventDefault();
    submitPost(form);
  } else if (form.matches(".comment-form")) {
    event.preventDefault();
    submitComment(form);
  } else if (form.id === "discover-form") {
    event.preventDefault();
    const values = new FormData(form);
    ui.discoverFilters = {
      query: String(values.get("query") || ""),
      department: String(values.get("department") || ""),
      level: String(values.get("level") || ""),
      community: String(values.get("community") || ""),
    };
    render();
  } else if (form.id === "profile-form") {
    event.preventDefault();
    submitProfile(form);
  } else if (form.id === "auth-form") {
    event.preventDefault();
    void submitAuth(form);
  } else if (form.id === "vote-form") {
    event.preventDefault();
    void castVote(form);
  }
}

function submitPost(form) {
  const user = requireUser();
  if (!user) return;
  const values = new FormData(form);
  const text = String(values.get("postText") || "").trim();
  const communityId = String(values.get("communityId") || "");
  const imageUrl = String(values.get("imageUrl") || "").trim();
  if (!text) {
    setFlash("Post needs some text", "Write a short update before publishing.", "warning");
    render();
    return;
  }
  if (!communityById(communityId)) {
    setFlash("Choose a community", "Select one of your joined communities before publishing.", "warning");
    render();
    return;
  }
  const post = {
    id: idFor("p"),
    authorId: user.id,
    communityId,
    text,
    imageUrl,
    media: "",
    mediaLabel: "",
    likes: [],
    comments: [],
    createdAt: Date.now(),
    removed: false,
  };
  state.posts.unshift(post);
  state.communities.find((community) => community.id === communityId)?.memberIds.forEach((memberId) => {
    if (memberId !== user.id) addNotification(memberId, "community", `${user.name} posted in ${communityById(communityId)?.name || "a community"}.`);
  });
  setFlash("Post published", "Your update is now visible in the selected community.");
  persistAndRender();
}

function submitComment(form) {
  const user = requireUser();
  if (!user) return;
  const text = String(new FormData(form).get("commentText") || "").trim();
  const post = state.posts.find((item) => item.id === form.dataset.postId);
  if (!post || !text) return;
  post.comments.push({ id: idFor("cm"), authorId: user.id, text, createdAt: Date.now() });
  ui.openComments[post.id] = true;
  if (post.authorId !== user.id) addNotification(post.authorId, "comment", `${user.name} commented on your post.`);
  persistAndRender();
}

function submitProfile(form) {
  const user = requireUser();
  if (!user) return;
  const values = new FormData(form);
  user.name = String(values.get("name") || "").trim();
  user.initials = user.name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "CU";
  user.bio = String(values.get("bio") || "").trim();
  user.imageUrl = String(values.get("imageUrl") || "").trim();
  user.institutionId = String(values.get("institutionId") || user.institutionId);
  user.department = String(values.get("department") || user.department);
  user.level = String(values.get("level") || user.level);
  setFlash("Profile updated", "Your changes are saved in this browser.");
  persistAndRender();
}

async function submitAuth(form) {
  const values = new FormData(form);
  const mode = form.dataset.mode;
  const email = String(values.get("email") || "").trim().toLowerCase();
  const password = String(values.get("password") || "");

  if (cloud && cloud.config.useCloudAuth !== false) {
    try {
      if (mode === "login") {
        await cloud.account.createEmailPasswordSession({ email, password });
      } else {
        await cloud.account.create({ userId: cloud.ID.unique(), email, password, name: String(values.get("name") || "").trim() });
        await cloud.account.createEmailPasswordSession({ email, password });
      }
      const authUser = await cloud.account.get();
      ensureCloudProfile(authUser, {
        department: String(values.get("department") || state.departments[0]),
        level: String(values.get("level") || state.levels[0]),
        institutionId: String(values.get("institutionId") || "i1"),
      });
      ui.authOpen = false;
      ui.authError = "";
      setFlash(mode === "login" ? "Welcome back" : "Account created", `Signed in as ${authUser.name || authUser.email}.`);
      persistAndRender();
    } catch (error) {
      ui.authError = cloudErrorMessage(error);
      render();
    }
    return;
  }

  if (mode === "login") {
    const user = state.users.find((item) => item.email.toLowerCase() === email);
    if (!user) {
      ui.authError = "That email is not in the local demo. Try a demo account below.";
      render();
      return;
    }
    state.sessionUserId = user.id;
    ui.authOpen = false;
    ui.authError = "";
    setFlash("Welcome back", `Signed in as ${user.name}.`);
    persistAndRender();
    return;
  }
  if (state.users.some((item) => item.email.toLowerCase() === email)) {
    ui.authError = "An account with that email already exists in this demo.";
    render();
    return;
  }
  const name = String(values.get("name") || "").trim();
  if (!name) {
    ui.authError = "Please add your name.";
    render();
    return;
  }
  const newUser = {
    id: idFor("u"),
    name,
    email,
    institutionId: String(values.get("institutionId") || "i1"),
    department: String(values.get("department") || state.departments[0]),
    level: String(values.get("level") || state.levels[0]),
    bio: "New to Campusly and ready to meet the campus community.",
    initials: name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase(),
    tone: "teal",
    role: "student",
    verified: false,
    connections: [],
    communities: [],
    blocked: [],
    joinedAt: Date.now(),
  };
  state.users.push(newUser);
  state.sessionUserId = newUser.id;
  ui.authOpen = false;
  ui.authError = "";
  setFlash("Account created", "Your student profile is ready to personalize.");
  persistAndRender();
}

async function castVote(form) {
  const user = requireUser();
  if (!user || !form) return;
  const electionId = String(form.dataset.electionId || "");
  const selectedCandidates = Array.from(form.querySelectorAll("input[type=radio]:checked"));
  if (!electionId || !selectedCandidates.length) {
    setFlash("Choose a candidate", "Select one candidate for at least one position before submitting.", "warning");
    render();
    return;
  }
  if (!cloud) {
    setFlash("Voting is not connected", "Add the Appwrite configuration before submitting a vote.", "warning");
    return;
  }
  if (state.voting.votedElectionIds.includes(electionId)) {
    setFlash("Vote already recorded", "This account has already submitted a vote for this election.", "warning");
    return;
  }

  const databaseId = cloud.config.appwriteDatabaseId;
  const ballotId = cloud.ID.unique();
  const ballotToken = cloud.ID.unique();
  const receiptCode = `CAMP-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  try {
    await cloud.tables.createRow({
      databaseId,
      tableId: cloudTable("ballots"),
      rowId: ballotId,
      data: { electionId, ballotToken, receiptCode, status: "submitted", submittedAt },
    });
    for (const input of selectedCandidates) {
      const positionId = input.name.replace(/^vote-/, "");
      await cloud.tables.createRow({
        databaseId,
        tableId: cloudTable("votes"),
        rowId: cloud.ID.unique(),
        data: { electionId, ballotId, positionId, candidateId: input.value, createdAt: submittedAt },
      });
    }
    await cloud.tables.createRow({
      databaseId,
      tableId: cloudTable("participation"),
      rowId: cloud.ID.unique(),
      data: { electionId, userId: user.id, ballotId, receiptCode, submittedAt },
    });
    state.voting.votedElectionIds.push(electionId);
    setFlash("Vote submitted", `Your receipt is ${receiptCode}. Keep it for your records.`);
    persistAndRender();
  } catch (error) {
    setFlash("Vote could not be submitted", cloudErrorMessage(error), "warning");
    render();
  }
}

function toggleLike(postId) {
  const user = requireUser();
  if (!user) return;
  const post = state.posts.find((item) => item.id === postId);
  if (!post) return;
  const index = post.likes.indexOf(user.id);
  if (index === -1) {
    post.likes.push(user.id);
    if (post.authorId !== user.id) addNotification(post.authorId, "community", `${user.name} liked your post.`);
  } else {
    post.likes.splice(index, 1);
  }
  persistAndRender();
}

function deleteOwnPost(postId) {
  const user = requireUser();
  const post = state.posts.find((item) => item.id === postId);
  if (!user || !post || post.authorId !== user.id) return;
  post.removed = true;
  setFlash("Post removed", "This update is no longer visible to the community.");
  persistAndRender();
}

function reportTarget(targetType, targetId, reason) {
  const user = requireUser();
  if (!user) return;
  const duplicate = state.reports.some((report) => report.targetType === targetType && report.targetId === targetId && report.reporterId === user.id && report.status === "open");
  if (duplicate) {
    setFlash("Already reported", "This item is already in the moderation queue.", "warning");
    render();
    return;
  }
  state.reports.unshift({ id: idFor("r"), targetType, targetId, reporterId: user.id, reason, status: "open", createdAt: Date.now() });
  setFlash("Report received", "The moderation team will review it in the prototype queue.");
  persistAndRender();
}

function toggleConnection(userId) {
  const user = requireUser();
  if (!user || user.id === userId) return;
  const index = user.connections.indexOf(userId);
  if (index === -1) {
    user.connections.push(userId);
    addNotification(userId, "community", `${user.name} connected with you.`);
    setFlash("Connection added", "You can now find this student more easily.");
  } else {
    user.connections.splice(index, 1);
    setFlash("Connection removed", "You are no longer connected to this student.");
  }
  persistAndRender();
}

function blockUser(userId) {
  const user = requireUser();
  const target = userById(userId);
  if (!user || !target || user.id === userId) return;
  if (!user.blocked.includes(userId)) user.blocked.push(userId);
  user.connections = user.connections.filter((id) => id !== userId);
  setFlash("Student blocked", `${target.name} and their posts are now hidden from your view.`);
  persistAndRender();
}

function toggleCommunity(communityId) {
  const user = requireUser();
  const community = communityById(communityId);
  if (!user || !community) return;
  const member = community.memberIds.includes(user.id);
  if (member) {
    community.memberIds = community.memberIds.filter((id) => id !== user.id);
    user.communities = user.communities.filter((id) => id !== community.id);
    setFlash("Left community", `You left ${community.name}.`);
  } else {
    community.memberIds.push(user.id);
    if (!user.communities.includes(community.id)) user.communities.push(community.id);
    setFlash("Community joined", `You are now a member of ${community.name}.`);
  }
  persistAndRender();
}

function markRead(notificationId) {
  const item = state.notifications.find((notification) => notification.id === notificationId);
  if (!item) return;
  item.read = true;
  persistAndRender();
}

function markAllRead() {
  const user = currentUser();
  if (!user) return;
  state.notifications.forEach((item) => {
    if (item.recipientId === user.id) item.read = true;
  });
  setFlash("Updates cleared", "Everything in your notification list is marked as read.");
  persistAndRender();
}

function updateReport(reportId, status) {
  if (!isAdmin()) return;
  const report = state.reports.find((item) => item.id === reportId);
  if (!report) return;
  report.status = status;
  setFlash(status === "resolved" ? "Report resolved" : "Report dismissed", "The moderation queue has been updated.");
  persistAndRender();
}

function removePostAsAdmin(postId) {
  if (!isAdmin()) return;
  const post = state.posts.find((item) => item.id === postId);
  if (!post) return;
  post.removed = true;
  state.reports.forEach((report) => {
    if (report.targetType === "post" && report.targetId === postId && report.status === "open") report.status = "resolved";
  });
  setFlash("Post removed", "Related open reports were resolved.");
  persistAndRender();
}

function toggleSuspend(userId) {
  if (!isAdmin()) return;
  const user = userById(userId);
  if (!user) return;
  user.suspended = !user.suspended;
  setFlash(user.suspended ? "Student suspended" : "Student restored", `${user.name}'s prototype account status was updated.`);
  persistAndRender();
}

document.addEventListener("click", handleClick);
document.addEventListener("submit", handleSubmit);

render();
window.setTimeout(() => {
  ui.loading = false;
  render();
  void refreshCloudSession().then(() => refreshVotingData());
}, 450);
