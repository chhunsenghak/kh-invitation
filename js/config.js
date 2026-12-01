/* ============================================================
   YOUR WEDDING DETAILS — edit everything here.
   Everything below is SAMPLE data so the invitation looks finished.
   Replace it with your own before sending the link to guests.
   Save the file and refresh the page to see the change.
   ============================================================ */
window.WEDDING = {
  groom: { kh: "សុខ វិបុល", en: "Sok Vibol" },
  bride: { kh: "ចាន់ ទេវី", en: "Chan Theavy" },

  parents: {
    groom: ["លោក សុខ សារ៉េត", "លោកស្រី មាស ចិន្តា"],
    bride: ["លោក ចាន់ ពិសាល", "លោកស្រី កែវ មុនី"],
  },

  date: {
    // Used by the countdown and "Add to calendar". Keep +07:00 (Cambodia time).
    iso: "2027-02-14T07:00:00+07:00",
    endIso: "2027-02-14T21:00:00+07:00",
    kh: "ថ្ងៃអាទិត្យ ទី១៤ ខែកុម្ភៈ ឆ្នាំ២០២៧",
    en: "Sunday, 14 February 2027",
  },

  // Big initials in the opening scene. Leave "" to use the first letter of each given name.
  monogram: { left: "", right: "" },

  // Opening scene after the doors open (curtains + monogram).
  // seconds: how long it plays before the invitation appears (guests can tap to skip).
  intro: { scene: true, seconds: 5.5 },

  // Shown on the cover when the link has no guest name.
  // Personal link for each guest:  index.html?to=លោក សុខ ដារ៉ា
  defaultGuest: "ភ្ញៀវកិត្តិយស",

  // Wedding program, one block per day (most Khmer weddings run over two days).
  // icon: gift | scissors | candle | heart | glass | calendar | pin | music | lotus-sm
  // about / aboutEn: shown when a guest taps the ceremony (leave "" to hide).
  // For a one-day wedding, keep just one day block.
  program: [
    {
      day: "ថ្ងៃទី១",
      dayEn: "Day 1",
      date: "ថ្ងៃសៅរ៍ ទី១៣ ខែកុម្ភៈ ឆ្នាំ២០២៧",
      dateEn: "Saturday, 13 February 2027",
      items: [
        {
          time: "15:00",
          kh: "ពិធីក្រុងពាលី",
          en: "Krong Pealy offering",
          icon: "candle",
          about:
            "ពិធីបូជាក្រុងពាលី ដើម្បីសុំសេចក្ដីសុខសាន្ត ដល់កម្មវិធីមង្គលការ។",
          aboutEn:
            "An offering to the guardian spirit, asking for peace and safety for the celebration.",
        },
        {
          time: "16:30",
          kh: "ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត",
          en: "Monks’ blessing",
          icon: "lotus-sm",
          about: "ព្រះសង្ឃសូត្រមន្ត ប្រសិទ្ធពរជ័យ ដល់កូនកំលោះ និងកូនក្រមុំ។",
          aboutEn: "Monks chant blessings for the couple.",
        },
        {
          time: "18:00",
          kh: "ពិធីកាត់សក់",
          en: "Hair-cutting ceremony",
          icon: "scissors",
          about:
            "ពិធីកាត់សក់បង្កក់សិរី ដើម្បីជម្រះអ្វីដែលមិនល្អ និងត្រៀមចូលជីវិតថ្មី។",
          aboutEn:
            "A symbolic trim to cleanse the past and welcome a new beginning.",
        },
      ],
    },
    {
      day: "ថ្ងៃទី២",
      dayEn: "Day 2",
      date: "ថ្ងៃអាទិត្យ ទី១៤ ខែកុម្ភៈ ឆ្នាំ២០២៧",
      dateEn: "Sunday, 14 February 2027",
      items: [
        {
          time: "07:00",
          kh: "ពិធីហែជំនូន",
          en: "Dowry procession",
          icon: "gift",
          about:
            "ក្រុមគ្រួសារខាងកូនកំលោះ ហែជំនូនផ្លែឈើ និងនំចំណី ទៅកាន់គេហដ្ឋានខាងកូនក្រមុំ។",
          aboutEn:
            "The groom’s family carries trays of fruit and gifts to the bride’s home.",
        },
        {
          time: "09:00",
          kh: "ពិធីសំពះផ្ទឹម",
          en: "Sampeah Pthem blessing",
          icon: "lotus-sm",
          about:
            "កូនកំលោះ និងកូនក្រមុំ សំពះផ្ទឹម ដើម្បីទទួលពរពីមាតាបិតា និងញាតិមិត្ត។",
          aboutEn:
            "The couple bow together to receive blessings from parents and elders.",
        },
        {
          time: "09:45",
          kh: "ពិធីបង្វិលពពិល",
          en: "Candle-circling blessing",
          icon: "candle",
          about:
            "ញាតិមិត្តអង្គុយជារង្វង់ បង្វិលពពិលជុំវិញគូស្វាមីភរិយា ជូនពរឱ្យមានសុភមង្គល។",
          aboutEn:
            "Family sit in a circle and pass a candle around the couple, wishing them happiness.",
        },
        {
          time: "10:30",
          kh: "ពិធីចងដៃ",
          en: "Knot-tying ceremony",
          icon: "heart",
          about: "ញាតិមិត្តចងអំបោះក្រហមលើកដៃកូនកំលោះ និងកូនក្រមុំ ដើម្បីជូនពរ។",
          aboutEn:
            "Family and guests tie red threads on the couple’s wrists as blessings.",
        },
        {
          time: "17:00",
          kh: "ពិធីជប់លៀង",
          en: "Wedding reception",
          icon: "glass",
          about: "ពិសាអាហារពេលល្ងាច និងអបអរសាទរជាមួយគ្នា។",
          aboutEn: "Dinner and celebration together.",
        },
      ],
    },
  ],

  venue: {
    kh: "សាលមង្គលការ មាសមង្គល",
    en: "Meas Mongkol Wedding Hall, Koh Pich, Phnom Penh",
    // What Google Maps should search for, e.g. "Sokha Phnom Penh Hotel"
    mapQuery: "Koh Pich, Phnom Penh",
    // Optional: paste your Google Maps share link (https://maps.app.goo.gl/...)
    mapLink: "",
  },

  // Your photos go in assets/images/ (portrait 4:5 looks best). Add or take out lines to change how many.
  photos: [
    "assets/images/1.jpg",
    "assets/images/2.jpg",
    "assets/images/3.jpg",
    "assets/images/4.jpg",
    "assets/images/5.jpg",
    "assets/images/6.jpg",
  ],

  video: {
    // Your video file. Keep it small for phones: 720p, under ~15 MB.
    src: "assets/video/vdo-pre.mp4",
    poster: "assets/images/2.jpg",
    captionKh: "« បេះដូងពីរ ដំណើរតែមួយ ហើយលោកអ្នកគឺជាផ្នែកមួយនៃរឿងរ៉ាវរបស់យើង »",
    caption: "“Two hearts, one journey — and you are part of our story.”",
  },

  // Background music, starts when the guest taps "Open". Leave "" for no music.
  // Save your song as assets/music/song.mp3 (the button hides itself if the file is missing).
  music: "assets/music/song.mp3",

  contacts: [
    {
      side: "ខាងកូនកំលោះ · Groom’s side",
      name: "លោក វិបុល សុផល",
      phone: "012 345 678",
    },
    {
      side: "ខាងកូនក្រមុំ · Bride’s side",
      name: "អ្នកនាង ទេវី ស្រីមុំ",
      phone: "098 765 432",
    },
  ],

};
