/**
 * Saraswati for TV — Physics Wallah (PW) Only Video Filter & Partner Config
 * NOTE: Official PW logo is intentionally left blank until written approval & asset are received.
 */
window.PW_CONFIG = {
  EDITION_NAME: "Saraswati for TV — PW Videos Edition",
  // Set this ONLY after receiving official logo approval from Physics Wallah:
  PARTNER_LOGO_URL: "",
  PARTNER_LABEL: "Physics Wallah (Only PW Videos • Logo Pending Official Approval)",
  VIDEOS_PER_CHAPTER: 10,

  // Only allow channels/titles belonging to the Physics Wallah ecosystem
  ALLOWED_CHANNELS: [
    "physics wallah",
    "alakh pandey",
    "pw ",
    "pw foundation",
    "pw hindi medium",
    "pw english medium",
    "pw vidyapeeth",
    "ncert wallah",
    "up board wallah",
    "jee wallah",
    "neet wallah",
    "competition wallah",
    "science wallah",
    "commerce wallah",
    "arts wallah"
  ],

  isPWVideo(item) {
    if (!item) return false;
    const ch = String(
      item.channelTitle ||
      item.channel ||
      item?.snippet?.channelTitle ||
      ""
    ).toLowerCase();
    const title = String(
      item.title ||
      item?.snippet?.title ||
      ""
    ).toLowerCase();
    return this.ALLOWED_CHANNELS.some(k => ch.includes(k) || title.includes("physics wallah") || title.includes("alakh pandey"));
  },

  /**
   * 10 structured lecture slots per chapter (PW-only filtered)
   */
  getChapterLectureSlots(cls, subjectName, ch) {
    const cleanTitle = ch.title.replace(/\([^)]*\)/g, "").trim();
    const slotTemplates = [
      { no: 1, tag: "One-Shot", label: "Complete Chapter One-Shot Lecture", query: `${cleanTitle} One Shot Class ${cls} ${subjectName} Physics Wallah` },
      { no: 2, tag: "Part 1", label: "Core Concepts & Basic Theory", query: `${cleanTitle} Part 1 Class ${cls} ${subjectName} Physics Wallah Alakh Pandey` },
      { no: 3, tag: "Part 2", label: "In-Depth Concepts & Formulas", query: `${cleanTitle} Part 2 Class ${cls} ${subjectName} Physics Wallah` },
      { no: 4, tag: "NCERT", label: "NCERT / UP Board Line-by-Line", query: `${cleanTitle} NCERT Class ${cls} ${subjectName} NCERT Wallah UP Board Wallah` },
      { no: 5, tag: "Numericals", label: "Important Numericals & Problem Solving", query: `${cleanTitle} Numericals Class ${cls} ${subjectName} Physics Wallah` },
      { no: 6, tag: "Derivations", label: "Important Derivations & Proofs", query: `${cleanTitle} Derivations Important Questions Class ${cls} ${subjectName} Physics Wallah` },
      { no: 7, tag: "PYQs", label: "Previous Year Questions (PYQs)", query: `${cleanTitle} PYQ Previous Year Questions Class ${cls} ${subjectName} Physics Wallah` },
      { no: 8, tag: "Mind Map", label: "Quick Revision & Formula Sheet", query: `${cleanTitle} Quick Revision Mind Map Class ${cls} ${subjectName} Physics Wallah` },
      { no: 9, tag: "Hindi Medium", label: "हिंदी माध्यम विशेष लेक्चर", query: `${cleanTitle} Class ${cls} ${subjectName} Hindi Medium PW UP Board Wallah` },
      { no: 10, tag: "Test Prep", label: "Most Expected Exam Questions", query: `${cleanTitle} Most Important Questions Class ${cls} ${subjectName} Physics Wallah` }
    ];
    return slotTemplates.map(s => ({
      ...s,
      ytSearchUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(s.query)}`,
      videoId: null
    }));
  },

  /**
   * Fetches up to 10 STRICTLY PW-only embeddable videos via Cloudflare Worker /yt proxy.
   * Always returns 10 PW-only cards (never mixes in non-PW channels).
   */
  async fetch10PWVideos(cls, subjectName, ch) {
    const cleanTitle = ch.title.replace(/\([^)]*\)/g, "").trim();
    const query = `Physics Wallah ${cleanTitle} Class ${cls} ${subjectName}`;
    const baseSlots = this.getChapterLectureSlots(cls, subjectName, ch);

    try {
      const apiRes = await window.SARASWATI_API.searchVideos(query);
      if (apiRes.ok && Array.isArray(apiRes.items)) {
        const onlyPW = apiRes.items.filter(it => this.isPWVideo(it));
        onlyPW.slice(0, this.VIDEOS_PER_CHAPTER).forEach((item, idx) => {
          const vid =
            item?.id?.videoId ||
            (typeof item?.id === "string" ? item.id : null) ||
            item?.videoId ||
            null;
          if (vid && baseSlots[idx]) {
            baseSlots[idx].videoId = vid;
            baseSlots[idx].title = item?.snippet?.title || item?.title || baseSlots[idx].label;
            baseSlots[idx].channel = item?.snippet?.channelTitle || item?.channelTitle || "Physics Wallah";
            baseSlots[idx].thumb = item?.snippet?.thumbnails?.medium?.url || `https://i.ytimg.com/vi/${vid}/mqdefault.jpg`;
            baseSlots[idx].ytSearchUrl = `https://www.youtube.com/watch?v=${vid}`;
          }
        });
      }
    } catch {
      // Offline/Worker busy fallback handled cleanly below
    }

    return baseSlots.slice(0, this.VIDEOS_PER_CHAPTER);
  }
};
