/* EDIT THIS FILE to update the website. Put photos and the logo in the images folder.
   Keep the quotes and commas. Text in [brackets] is a placeholder. */
const SITE = {
  logo: "images/logo.jpg",
  banner: "",          // optional hero photo, e.g. "images/banner.jpg"

  events: [  // type: Workshop, Seminar or Competition. date: YYYY-MM-DD ("" if unknown)
    {type:"Workshop", title:"Illuminate: National Workshop on Entrepreneurship Development", date:"2026-11-02", time:"", venue:"Shantai Auditorium, DYP University, Akurdi", note:"With E-Cell IIT Bombay.", report:""},
    {type:"Competition", title:"Mech Genius Quiz 2026", date:"2026-10-15", time:"", venue:"Y.B.P.P Building, LH-1", note:"", report:""},
    {type:"Seminar", title:"[Seminar title]", date:"", venue:"[Venue]", note:"[Description]", report:""}
  ],
  updates: ["We are hiring for NEC ’27!"],
  stats: [ // replace null with a real number
    {label:"Members", value:21},{label:"Events held", value:"15+"},
    {label:"Student ideas", value:56},{label:"Awards", value:3}
  ],
  faculty: [{name:"Mr Arjun Vhanmane", role:"Faculty Coordinator", photo:""},{name:"Mrs Suprita Patil", role:"Faculty Mentor", photo:""}],
  students: [{name:"[Student name]", role:"President", photo:""},{name:"[Student name]", role:"Vice President", photo:""},{name:"[Student name]", role:"Report Head", photo:""},{name:"[Student name]", role:"Media Head", photo:""},{name:"[Student name]", role:"Graphics Head", photo:""},{name:"[Student name]", role:"Marketing Head", photo:""}],
  startups: [{title:"[Startup idea]", text:"[Problem, solution and team]"},{title:"[Student project]", text:"[What it does]"},{title:"[Innovation]", text:"[What is new about it]"}],
  achievements: [{title:"[Award]", text:"[Year and details]"},{title:"[Recognition]", text:"[Given by]"},{title:"[Milestone]", text:"[Date and details]"}],
  gallery: [ // photo: {src, caption}. video: add video:"https://youtube.com/..."
    {src:"", caption:"[Event photo 1]"},{src:"", caption:"[Event photo 2]"},{src:"", caption:"[Event photo 3]"},{src:"", caption:"[Event video]", video:""}
  ],
  reports: [{year:"2026–27", file:""},{year:"2025–26", file:""}],  // file: "reports/2026.pdf"
  resources: [{title:"Startup guides", links:[["Startup India","https://www.startupindia.gov.in"]]},
    {title:"Business resources", links:[["Udyam (MSME) registration","https://udyamregistration.gov.in"]]},
    {title:"Learning materials", links:[["SWAYAM courses","https://swayam.gov.in"]]}],
  sponsors: ["[Sponsor 1]","[Sponsor 2]","[Partner 1]","[Partner 2]"],
  contact: {address:"Y. B. Patil Polytechnic, Sector 29, Nigadi Rd, Pradhikaran, Akurdi, Maharashtra 411044", email:"ecellybpp@gmail.com", phone:"+91 95185 31071",
    social:[["Instagram","https://www.instagram.com/ybpp_ecell"],["LinkedIn","https://www.linkedin.com/company/e-cell-ybpp/"]]}
};
