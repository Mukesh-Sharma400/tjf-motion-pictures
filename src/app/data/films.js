// Every film, newest first. Each one gets its own page at /filmography/<slug>,
// a card on the Filmography page and a place in the home page's film picker.

import briefCase from "../../../public/films/brief-case.jpg";
import crossRoads from "../../../public/films/cross-roads.jpg";
import newtonsPendulum from "../../../public/films/newtons-pendulum.jpg";
import theGuilt from "../../../public/films/the-guilt.jpg";
import tichiTeePaachVarsha from "../../../public/films/tichi-tee-paach-varsha.jpg";
import walkInTheDark from "../../../public/films/walk-in-the-dark.jpg";

// `posterPosition` is the part of the poster kept when it is cropped to 16:9.
// `video` is a YouTube address. A film without one shows its poster instead.
// `awards` marked `won: true` are also listed on the home page. Mark only the main
// ones, to keep that list short.
export const films = [
  {
    slug: "tichi-tee-paach-varsha",
    title: "Tichi Tee Paach Varsha",
    year: 2024,
    minutes: 24,
    tagline: "Her five years",
    description:
      "A Marathi short film about Prerna, a 24-year-old in 2001, as she faces the trials of a job interview and juggles family responsibilities. Spanning five crucial years, it is a story of grit and self-discovery.",
    poster: tichiTeePaachVarsha,
    posterPosition: "50% 50%",
    video: "https://youtu.be/Wm5gVQZFq6A",
    awards: [
      {
        title: "Best Short Film",
        festival: "ICA International Cultural Artifact Film Festival",
        year: 2024,
        won: true,
      },
      {
        title: "Best Actress",
        festival: "Screen Lights International",
        year: 2024,
        won: true,
      },
      {
        title: "Official selection",
        festival: "Mumbai Indie Film Festival",
        year: 2024,
      },
    ],
    credits: [
      {
        role: "Starring",
        names:
          "Nupur Karmarkar as Prerna, Kiran Patil as Prakash Nimkar, Sanjit Pendnekar as Aditya Patil, Shlok Rane as Sanket Gurav, Arun Waman Kamble, Shruti Ghogare, Sonia Telang, Abhishek Mate, Sanjay Kamble",
      },
      { role: "Produced by", names: "Harishchandra Jadhav" },
      { role: "Directed by", names: "Kushal Jadhav" },
      { role: "Story and dialogues", names: "Kushal Jadhav" },
      { role: "Screenplay", names: "Kushal Jadhav, Akash Gawli" },
      { role: "Cinematography", names: "Rahul Dixit" },
      { role: "Art director", names: "Kushal Jadhav" },
      { role: "Assistant directors", names: "Akash Gawli, Aditya Tambe" },
      { role: "Visual effects by", names: "Aditya Tambe" },
      {
        role: "Music",
        names: "The Hertz Audio, Anish Kunjumon, Lalruatsanga Hmar",
      },
      { role: "Sound design", names: "Mohammed Alamsha Wahab, Rajendra Ray" },
      { role: "Sound recordist", names: "Sumit Mandel" },
      { role: "Sound mix", names: "Nova J Boruah" },
      { role: "Costume design", names: "Mohini Pawar" },
      { role: "Makeup and hair", names: "Tanveer, Zara" },
      { role: "Colorist", names: "Set Frame Productions" },
      { role: "Released by", names: "Pocket Films" },
    ],
  },
  {
    slug: "newtons-pendulum",
    title: "Newton's Pendulum",
    year: 2022,
    minutes: 27,
    tagline: "Starring Shishir Sharma and Kiran Patil",
    description:
      "On his last day at work, renowned psychiatrist Dr. Vaidya's office is hijacked by Ajay. With voices in his head and a gun in his hand, Ajay confronts Dr. Vaidya on events of the past that were never meant to be. A psychological thriller with a social message, it explores mental illness from opposite points of view: a doctor's and a patient's.",
    poster: newtonsPendulum,
    posterPosition: "50% 78%",
    video: "https://youtu.be/15bYjuKyWaM",
    awards: [
      {
        title: "Best Director (Jury)",
        festival: "Rajasthan International Film Festival, Jodhpur",
        year: 2022,
        won: true,
      },
      {
        title: "Best Experimental Director",
        festival: "Goa Short Film Festival, Panjim",
        year: 2022,
        won: true,
      },
      {
        title: "Screening and Q&A",
        festival: "Mumbai Indie Film Festival",
        year: 2022,
      },
      { title: "Best International Short Film", festival: "Scarab Film Festival", year: 2022 },
      { title: "Best Medium Length Film", festival: "Cotswold International Film Festival", year: 2022 },
      { title: "Best Actor, Shishir Sharma", festival: "Cotton City International Film Festival", year: 2022 },
      { title: "Best Actor, Shishir Sharma", festival: "Thinking Hat Fiction Challenge", year: 2022 },
      { title: "Best Actor, Shishir Sharma", festival: "Moonwhite Films International Film Fest", year: 2022 },
      { title: "Best Editor, Kushal Jadhav", festival: "Indo-Global International Film Festival", year: 2022 },
      { title: "Best Screenplay, Abhishek Pandurangi", festival: "Indo-Global International Film Festival", year: 2022 },
      { title: "Honorable Jury Mention", festival: "12th Dada Saheb Phalke Film Festival", year: 2022 },
      { title: "Best Film (Special Jury)", festival: "Global Film and Music Festival, USA", year: 2022 },
    ],
    credits: [
      {
        role: "Featuring",
        names:
          "Shishir Sharma, Aadhya, Anyuna Padhi, Kiran Patil, Manali Kale, Mona Ovhal",
      },
      { role: "Produced by", names: "Harishchandra Jadhav" },
      { role: "Directed and edited by", names: "Kushal Jadhav" },
      { role: "Story, screenplay and dialogues", names: "Abhishek Pandurangi" },
      { role: "Director of photography", names: "Harshad Jadhav" },
      { role: "Music and background score", names: "Sriram Ravishankar" },
      { role: "Art director", names: "Rajita Sapte" },
      { role: "Visual effects by", names: "Aditya Tambe" },
      { role: "Head stylist", names: "Naina Pareek Sanghvi" },
      { role: "Makeup", names: "Vasu" },
      { role: "Transcription and subtitles", names: "Monika Goyal" },
      { role: "Project head", names: "Kumar Eshwar" },
    ],
  },
  {
    slug: "brief-case",
    title: "A Brief Case",
    year: 2019,
    minutes: 20,
    tagline: "Some secrets can kill",
    description:
      "While the city is sleeping, Senior Inspector Deshmukh is secretly out in search of a briefcase. But he cannot accomplish his secret mission without the help of a lock decoding expert, Inspector Sadhu. Being loyal to his duty as a cop, will Sadhu help Deshmukh in his dark intended mission? And what is so important in that briefcase?",
    poster: briefCase,
    posterPosition: "50% 50%",
    video: "https://youtu.be/KWSZ-GUsXo4",
    awards: [
      {
        title: "Best Director",
        festival: "Moonwhite Films International Film Fest, Mumbai",
        year: 2019,
        won: true,
      },
      {
        title: "Best Experimental Short Film",
        festival: "6th Rajasthan International Film Festival, Jaipur",
        year: 2020,
        won: true,
      },
      {
        title: "Best Art Director",
        festival: "Rangkarmi International Short Film Festival, Mumbai",
        year: 2019,
        won: true,
      },
      {
        title: "Best Film, Special Festival Mention",
        festival: "7th Indian Cine Film Fest, Mumbai",
        year: 2019,
        won: true,
      },
      {
        title: "Best Film",
        festival: "Indie Film Chart, UK",
        year: 2019,
        won: true,
      },
    ],
    credits: [
      {
        role: "Starring",
        names:
          "Kiran Patil as Senior Inspector Deshmukh, Anand Jaiswal as Inspector Sadhu, Ruma Rai",
      },
      {
        role: "Voices",
        names:
          "Abhishek Pandurangi as Babu, Naresh Mandale as Chief Minister Shinde",
      },
      { role: "Produced by", names: "Harishchandra Jadhav" },
      { role: "Directed and edited by", names: "Kushal Jadhav" },
      { role: "Written by", names: "Abhishek Pandurangi" },
      { role: "Cinematography", names: "Harshad Jadhav" },
      { role: "Music and sound", names: "Kushal Jadhav" },
      { role: "Released by", names: "Pocket Films" },
    ],
  },
  {
    slug: "cross-roads",
    title: "Crossroads",
    year: 2018,
    minutes: 12,
    tagline: "A father is out to save his daughter",
    description:
      "Abhay is a helpless father who has lost almost all his money trying to save his ill daughter, and he wants to save her at any cost. He finds himself in a dilemma: wait for a miracle, or take a crucial decision.",
    poster: crossRoads,
    posterPosition: "50% 50%",
    video: "https://youtu.be/YD2CZzCfbgk",
    awards: [
      {
        title: "Best Actor, Kiran Patil",
        festival: "Moonwhite Films International Film Fest",
        year: 2018,
        won: true,
      },
      {
        title: "Nominated, Best Short Film",
        festival: "Moonwhite Films International Film Fest",
        year: 2018,
      },
      { title: "Semi-finalist", festival: "Los Angeles CineFest", year: 2018 },
      {
        title: "Official screening",
        festival: "6th My Mumbai International Short Film Festival",
        year: 2018,
      },
    ],
    credits: [
      {
        role: "Starring",
        names:
          "Kiran Patil as Abhay, Mona Ovhal as Suhaani, Nitin Jadhav, Rohini Kamble as Dr. Sarita",
      },
      { role: "Directed and edited by", names: "Kushal Jadhav" },
      { role: "Story", names: "Nikhil Baliga" },
      { role: "Director of photography", names: "Harshad Jadhav" },
      { role: "Lights", names: "Nikhil Patne, Aditya Tambe" },
    ],
  },
  {
    slug: "the-guilt",
    title: "The Guilt",
    year: 2018,
    minutes: 5,
    tagline: "The past stands undeniable",
    description:
      "A falling gangster finds himself in a dilemma, with defeated fortune standing in the way of his mental peace. He is living his final moments, dealing with guilt and sin. Will he make it to the end, or succumb to his deeds?",
    poster: theGuilt,
    posterPosition: "50% 50%",
    video: "https://youtu.be/pPidTfadbVg",
    awards: [
      {
        title: "Official selection",
        festival: "Global Indian Film Festival",
        year: 2019,
      },
      { title: "Semi-finalist", festival: "Los Angeles CineFest", year: 2018 },
      {
        title: "Semi-finalist",
        festival: "Moonwhite Films International Film Fest",
        year: 2018,
      },
    ],
    credits: [
      {
        role: "Starring",
        names: "Siddharth Gaikwad, Nitin Jadhav, Vishal Kadam, Smit Sonawane",
      },
      { role: "Written, shot and directed by", names: "Kushal Jadhav" },
      { role: "Produced by", names: "Kushal Jadhav" },
      { role: "Props and makeup", names: "Neha Sonawane, Shreya Sonwane" },
      { role: "Released by", names: "Hook Films" },
    ],
  },
  {
    slug: "walk-in-the-dark",
    title: "A Walk in the Dark",
    year: 2018,
    minutes: 14,
    tagline: "The darkest walk of her life",
    description:
      "Two different yet connected incidents involving Neeta, a single middle-aged woman, and a notorious security guard from the same office.",
    poster: walkInTheDark,
    posterPosition: "50% 50%",
    video: "https://youtu.be/4Pyxdjsptqo",
    awards: [
      {
        title: "Official screening",
        festival: "Chambal International Film Festival",
        year: 2018,
      },
    ],
    credits: [
      { role: "Produced by", names: "Reshma Jadhav" },
      { role: "Directed and edited by", names: "Kushal Jadhav" },
      { role: "Story", names: "Monika Goyal" },
      { role: "Screenplay and dialogues", names: "Kushal Jadhav" },
      { role: "Cinematography", names: "Siddhesh Valanju" },
      { role: "Sound design", names: "Kushal Jadhav" },
      { role: "Lights and production manager", names: "Nikhil Patne" },
    ],
  },
];

// The film shown first on the home page.
export const featuredFilm = films.find((film) => film.slug === "brief-case");

export const findFilm = (slug) => films.find((film) => film.slug === slug);

export const filmPath = (film) => `/filmography/${film.slug}`;

// "2019 · 20 min", or the film's status, such as "Coming soon".
export const filmFacts = (film) =>
  film.status ?? `${film.year} · ${film.minutes} min`;
