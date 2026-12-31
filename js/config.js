/*
  All invitation details live here. Edit this file only; the page updates itself.
  Leave a value as "" to hide it on the page.
*/
const INVITE = {
  bride: "Anisha Gupta",
  groom: "Ritik Gupta",

  events: [
    {
      id: "engagement",
      title: "Engagement",
      date: "2027-02-10", // YYYY-MM-DD
      start: "08:00",     // 24-hour India time, e.g. "19:00" for 7 PM
      venue: "Atul Vatika",
      address: "Bypass Road, Bhabua, Bihar 821101",
      map: "https://www.google.com/maps/search/?api=1&query=Atul+Vatika+Bhabua+Bihar&query_place_id=ChIJGVga1c_YjTkRCsf54d5Dbpc",
      note: "The rings come first."
    },
    {
      id: "mehndi",
      title: "Mehndi",
      date: "2027-02-14",
      start: "19:00",
      venue: "At home",
      address: "Ward No. 16, Gurukul Gali, Mohania, Bihar",
      map: "",
      note: "Henna, laughter and stained fingertips."
    },
    {
      id: "haldi",
      title: "Haldi",
      date: "2027-02-15",
      start: "12:00",
      venue: "Mohania Vihar Hotel",
      address: "Beside Mohania Bus Station, Mohania, Bihar 821109",
      map: "https://www.google.com/maps/search/?api=1&query=Mohania+Vihar+Hotel+Mohania+Bihar&query_place_id=ChIJj_3AsmjgjTkRwtfHUObTtM8",
      note: "Wear yellow, or leave in it anyway."
    },
    {
      id: "wedding",
      title: "Wedding",
      date: "2027-02-15",
      start: "19:00",
      venue: "Mohania Vihar Hotel",
      address: "Beside Mohania Bus Station, Mohania, Bihar 821109",
      map: "https://www.google.com/maps/search/?api=1&query=Mohania+Vihar+Hotel+Mohania+Bihar&query_place_id=ChIJj_3AsmjgjTkRwtfHUObTtM8",
      note: "Two branches, one merge, no rollback."
    }
  ],

  // RSVP contact. WhatsApp number: country code first, digits only.
  rsvpName: "Anisha",
  rsvpWhatsApp: "916204328400",
  rsvpDisplay: "+91\u00a062043\u00a028400",

  // Visit counter shown at the bottom of the page. Change the last word to start again from zero.
  // It counts only on the live github.io site. Set to "" to remove it.
  counter: "anisha-ritik-wedding-2027/visits",

  // Background music file, e.g. "assets/music.mp3". Plays after the guest opens the invitation.
  music: ""
};
