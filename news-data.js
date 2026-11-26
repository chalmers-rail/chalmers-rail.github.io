/* ── RAIL Lab news entries — edit this file to update both news.html and the homepage preview ──
   Each entry: { date, sortDate, category, title, link, linkText, body, tags }
   - sortDate: ISO date "YYYY-MM-DD" — used for ordering (newest first)
   - date: display string shown on the page
   - link / linkText: optional external link shown top-right on news.html
   - body: HTML string for the full news.html card body (can be empty string)
   - tags: array of strings (shown on news.html only)
   Entries should be kept newest-first by sortDate; the homepage shows the first 5.
*/
const RAIL_NEWS = [
  {
    sortDate: "2026-11-26",
    date: "20–22 December 2026",
    category: "Conference · Paper",
    type: ["Conference"],
    title: "Two papers accepted at IPRoMM 2026, Bengaluru, India",
    link: "",
    linkText: "",
    body: `<p>Two papers from RAIL have been accepted at the 4th International and 16th National Conference on
Industrial Problems on Machines and Mechanisms (IPRoMM 2026) in Bengaluru, India:</p>
<ul>
  <li><strong>FIDO: An LLM-powered University Campus Tour Guide Robot Dog</strong> — Xiaoyang Chen, Zifeng Liao,
    Shijie Zhou, Petri T. Piiroinen &amp; Shivesh Kumar
    <a href="https://youtu.be/QeHS3kVj9JA?si=DlBVsrclVqB-EzG8" target="_blank" class="pub-doi">Video →</a></li>
  <li><strong>Are Humanoids Ready for the Factory? A Case Study on Time, Tools and Talent for Potential
    Deployment</strong> — Joan Badia i Torres, Raphael Stöckner, Sahánd Wagemakers, Shijie Zhou &amp; Shivesh Kumar
    <a href="https://youtu.be/R6NHzzf625w?si=x0F-qXWTw_i7MjV8" target="_blank" class="pub-doi">Video →</a></li>
</ul>`,
    tags: ["IPRoMM 2026", "Conference", "Humanoid Robots", "Legged Robots"],
  },
  {
    sortDate: "2026-11-18",
    date: "18 November 2026",
    category: "Talk",
    type: ["Talk"],
    title: "Invited talk on CloudPendulum at the University of Georgia",
    link: "",
    linkText: "",
    body: `<p>At the invitation of Prof. Prashant Doshi, Shivesh Kumar gave an invited talk on
<strong>CloudPendulum</strong> to students in his <strong>CSCI (ARTI) 4600/6600: Reinforcement Learning</strong>
course at the University of Georgia, introducing the platform's cloud-accessible underactuated hardware as a
testbed for implementing and benchmarking reinforcement learning methods.</p>`,
    tags: ["CloudPendulum", "Invited Talk", "Reinforcement Learning"],
  },
  {
    sortDate: "2026-11-24",
    date: "24–25 November 2026",
    category: "Workshop",
    type: ["Workshop", "Talk"],
    title: "euROBIN-sponsored workshop: Education and Research Using CloudPendulum Technology",
    link: "https://docs.google.com/forms/d/e/1FAIpQLSdswkzM1Gg-r0VH1p3R3tckln7K59PMp7tKbvQ41ExTj1ISKA/viewform",
    linkText: "Register →",
    body: `<p>Shivesh Kumar is leading a two-day workshop, <strong>"Education and Research Using CloudPendulum
Technology,"</strong> sponsored by the <strong>euROBIN</strong> European network of excellence in robotics, at
Centre Inria de l'Université de Lorraine, Nancy, France.</p>
<p>The workshop gives a practical introduction to CloudPendulum — Chalmers' canonical underactuated robotic
systems (simple and double pendulums) for teaching and research, accessible 24/7 through an associated cloud
service for high-frequency position, velocity, and torque control at scale. Participants get hands-on experience
with both the physical hardware and its cloud-based counterpart, implementing optimal control and
learning-based methods on real robots, locally and via the cloud.</p>
<p>The program also includes invited talks by Konstantinos Chatzilygeroudis (University of Patras) on real-time
model predictive control for the pendubot swing-up, and Dr. Shubham Vyas (DFKI) on RealAIGym, the education and
research platform for studying athletic intelligence. The workshop is open to all backgrounds and levels of
expertise, with remote participation available via videoconference.</p>
<p>Local organizer: <a href="https://members.loria.fr/EMingoHoffman/" target="_blank">Enrico Mingo Hoffman</a>
(ISFP Researcher, Inria Center of the University of Lorraine &amp; Loria).</p>`,
    tags: ["CloudPendulum", "euROBIN", "Workshop", "Underactuated Robotics"],
  },
  {
    sortDate: "2026-11-15",
    date: "15 November 2026",
    category: "Award",
    type: ["Award"],
    title: "Pedagogical Prize presented at Chalmers Annual Ceremony 2026",
    link: "https://www.chalmers.se/en/current/news/chalmers-annual-ceremony-2026-news-piece-w-images/",
    linkText: "Read article →",
    body: `<div class="project-desc-row">
<p>
Shivesh Kumar's Chalmers Pedagogical Prize 2026 was presented at the <strong>Chalmers Annual Ceremony
2026</strong>, the university's academic ceremony centred on the presentation of prizes and medals recognising
Chalmers-related achievements, held around the anniversary of Chalmers' founding on 5 November 1829. He received
the prize alongside fellow recipients Åke Fäldt (Physics and Astronomy) and Gregory Gay (Computer Science and
Engineering).
</p>
<img src="assets/awards/pedagogical_prize.jpeg" alt="Shivesh Kumar receiving the Pedagogical Prize at the Chalmers Annual Ceremony 2026" class="project-photo" style="width:380px" />
</div>`,
    tags: ["Award", "Pedagogical Prize", "Chalmers Annual Ceremony"],
  },
  {
    sortDate: "2026-11-14",
    date: "14 November 2026",
    category: "Talk",
    type: ["Talk"],
    title: "Shivesh Kumar appointed Docent, to give inaugural lecture",
    link: "https://www.chalmers.se/en/current/calendar/me-docent-lecture-shivesh-kumar/?culture=sv&rnd=1794486531578",
    linkText: "Lecture announcement →",
    body: `<p>Shivesh Kumar has been appointed <strong>Docent</strong> at Chalmers University of Technology.
He will mark the appointment with an inaugural docent lecture, <strong>"A Holistic Perspective for
Developing Athletic Intelligence in Robots,"</strong> on <strong>Monday, 7 December 2026, 10:00–12:00</strong>
at the Virtual Development Lab, Chalmers Tvärgata 4c, Gothenburg.</p>
<p>The lecture will give an overview of Kumar's research on the dynamics and control of robots aimed at
animal-like physical and athletic intelligence — an optimization-based framework linking dynamics, motion
planning, control, learning, and estimation. It will cover modelling and control of series-parallel hybrid
robots, the RealAIGym and CloudPendulum benchmarking platforms for underactuated systems, co-design of robot
hardware and control, and extensions of this work to underwater, space, and quantum computing applications.</p>`,
    tags: ["Docent", "Inaugural Lecture", "Athletic Intelligence"],
  },
  {
    sortDate: "2026-11-02",
    date: "2 November 2026",
    category: "Open Position",
    type: ["Open Position"],
    title: "Postdoc opening: Industrial Application of Humanoid Robots",
    link: "https://lnkd.in/p/ecQfK9EM",
    linkText: "View LinkedIn post →",
    body: `<p>We are hiring a postdoctoral researcher to join a new interdisciplinary project at
Chalmers moving humanoid robots beyond laboratory demonstrations towards becoming flexible,
resilient participants in real industrial production systems. The project is led by four senior
researchers across the divisions of Supply and Operations Management, Production Systems,
Dynamics, and Systems and Control, combining laboratory experiments with industrial use cases
such as machine tending, kitting, line replenishment, and mixed-object handling.
<strong>Application deadline: 30 November 2026.</strong></p>`,
    tags: ["Postdoc", "Humanoid robotics", "Industrial automation", "Production systems"],
  },
  {
    sortDate: "2026-10-31",
    date: "31 October 2026",
    category: "Outreach",
    type: ["Outreach"],
    title: "RAIL launches its YouTube channel",
    link: "https://www.youtube.com/@Chalmers-RAIL",
    linkText: "Visit the channel →",
    body: `<p>The Robot Athletic Intelligence Lab has launched its own <strong>YouTube channel</strong>,
bringing together talks, demonstrations, lectures, and panel discussions from the lab in one place.
Subscribe to follow along with future robot demos, conference talks, and course material from RAIL.</p>`,
    tags: ["YouTube", "Outreach"],
  },
  {
    sortDate: "2026-10-26",
    date: "26–27 October 2026",
    category: "Talk",
    type: ["Talk"],
    title: "Keynote at UTES 2026: Athletic Intelligence — Bridging Legged and Space Robotics",
    link: "https://www.linkedin.com/posts/utes2026-robotics-autonomoussystems-share-7511837630180044802-OArf/",
    linkText: "View LinkedIn post →",
    body: `<p>Shivesh Kumar gave a keynote, <strong>"Athletic Intelligence: Bridging Legged and Space
Robotics,"</strong> at the UTES 2026 (Unmanned Technologies for Earth and Space) symposium, held at Chalmers
University of Technology, Gothenburg.</p>
<p>The talk argued that a legged robot can be viewed as a spacecraft whose thrusters are its feet — in both
cases, the central problem is achieving a desired center-of-mass motion with limited, constrained forces —
connecting RAIL's work in legged and humanoid robotics, holistic design, dynamics, planning, control, and
learning with emerging challenges in space robotics, particularly active debris removal, and outlining how the
two communities can learn from each other.</p>`,
    tags: ["Keynote", "UTES 2026", "Space Robotics", "Legged Robots", "Athletic Intelligence"],
  },
  {
    sortDate: "2026-10-19",
    date: "19 October 2026",
    category: "Talk",
    type: ["Talk"],
    title: "Invited presentation to Gothenburg Opera and Chalmers management teams",
    link: "https://se.linkedin.com/posts/mariaelmquist_att-leda-kreativ-verksamhet-i-tider-av-activity-7518410278301138944-H2cR",
    linkText: "View LinkedIn post →",
    body: `<p>Shivesh Kumar gave an invited presentation, <strong>"Overview of Research at RAIL: Where Often
Engineering Meets Arts,"</strong> to the management teams of Gothenburg Opera and Chalmers University of
Technology, as part of a leadership exchange on leading creative work in times of rapid technological change.
Guests also toured the Chalmers acoustics lab and saw recent robotics research, hosted together with Wolfgang
Kropp and Jens Ahrens (Engineering Acoustics).</p>`,
    tags: ["Invited talk", "Outreach", "Gothenburg Opera"],
  },
  {
    sortDate: "2026-10-16",
    date: "16 October 2026",
    category: "Grant",
    type: ["Grant"],
    title: "AoA Production grant for humanoid robots in industrial production",
    link: "https://research.chalmers.se/en/project/13044",
    linkText: "Project page →",
    body: `<p>Chalmers Area of Advance Production has awarded 3,500,000 SEK for the project
<strong>"From Lab to Line: Integration of Humanoid Robots in Industrial Production"</strong> (2027–2028), led by
Robin Hanson (Technology Management and Economics) with Shivesh Kumar, Yasemin Bekiroglu (Electrical
Engineering), and Björn Johansson (Production Systems, ME) as Co-PIs.</p>
<p>The project investigates how humanoid robots can be integrated into existing industrial production systems
as flexible, autonomous, and failure-resilient resources, moving beyond laboratory demonstrations to address
the technical, operational, organisational, and human aspects of real-world deployment. Industrial use cases
will be developed and evaluated together with partner companies, progressing from laboratory testing to
industrial environments.</p>`,
    tags: ["Grant", "AoA Production", "Humanoid Robots", "Industrial Production"],
  },
  {
    sortDate: "2026-10-13",
    date: "13 October 2026",
    category: "Panel Discussion",
    type: ["Panel Discussion"],
    title: "Panelist at Gothenburg Tech Week: Physical AI — The Cost of Being Wrong",
    link: "https://www.linkedin.com/posts/roundtable-experts-at-tech-blueprint-13th-ugcPost-7513898738109693952-7QPE/",
    linkText: "View LinkedIn post →",
    body: `<p>Shivesh Kumar joined the <strong>"Physical AI: The Cost of Being Wrong"</strong> roundtable at the
Tech Blueprint Roundtable Pavilion, part of Gothenburg Tech Week, held at World of Volvo, Gothenburg. The
panel, one of eight roundtables on AI adoption across industry, research, and startups, explored what it takes
to move from pilot to production when machines act in the physical world.</p>
<p>Moderated by Jon Linden (Founder &amp; CEO, Ekkono Solutions), Kumar shared the panel with Daniel Langkilde
(Co-founder &amp; CEO, Kognic), Susanne Timsjö (CEO, ABB Robotics Nordics), Leon Boschman (Digital Research
Engineer, Chalmers / Sweden AI Factory), and Kristian Abel (Vice President, Complete Vehicle Engineering, Volvo
Cars).</p>`,
    tags: ["Panel Discussion", "Gothenburg Tech Week", "Physical AI", "Tech Blueprint"],
  },
  {
    sortDate: "2026-10-09",
    date: "9 October 2026",
    category: "People",
    type: ["Defense"],
    title: "Three master's thesis final presentations at RAIL",
    link: "",
    linkText: "",
    body: `<p>Congratulations to three graduating master's thesis groups who presented their final results at
RAIL:</p>
<ul>
  <li><strong>Robust Visitor Tracking and Wait-for-User Behavior for a Campus Tour Guide Robot Dog</strong> —
  Jalal Sankar</li>
  <li><strong>Walking the Talk: Vision-Language Orchestration of Navigation and Motion-Imitation Skills on a
  Quadruped Robot</strong> — XiaoYang Chen &amp; Zifeng Liao</li>
  <li><strong>Humanoid Balance and Step Recovery in Public Transport Scenarios using Reinforcement
  Learning</strong> — Wei Peng &amp; Ruochen Shi</li>
</ul>`,
    tags: ["Master's Thesis", "People", "Quadruped", "Humanoid Robots"],
  },
  {
    sortDate: "2026-09-25",
    date: "21–25 September 2026",
    category: "Talk",
    type: ["Talk"],
    title: "4th PKM 2026 Summer School concludes in Montpellier",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7509314766562062336/",
    linkText: "View LinkedIn post →",
    body: `<p>Shivesh Kumar taught at the Fourth Summer School on Parallel Kinematic Manipulators (PKM 2026),
hosted at LIRMM, CNRS, University of Montpellier, France, and co-organised by Ahmed Chemori and Andreas Müller
with support from IFToMM and Symétrie. Over 40 participants from 12 countries across 4 continents — PhD
students, early-career researchers, engineers, and international experts — attended lectures from 11
international speakers, hands-on simulation labs, and a facility tour hosted by Symétrie showcasing
high-precision and heavy-load parallel kinematic manipulator applications.</p>
<p>Kumar delivered the lecture <strong>"Modeling and Control of Series-Parallel Hybrid Robots"</strong> and
organised an accompanying hands-on tutorial on the topic, using CloudPendulum, HyRoDyn, and Drake.</p>`,
    tags: ["Invited lecture", "Parallel robots", "Montpellier", "PKM 2026", "Summer School"],
  },
  {
    sortDate: "2026-09-11",
    date: "11 September 2026",
    category: "People",
    type: ["Defense"],
    title: "Xin Yi and Shimin Hu defend master's thesis",
    link: "https://odr.chalmers.se/items/4c949332-ac96-40ef-81cd-e3d3c881f75d",
    linkText: "Read thesis →",
    body: `<p>Congratulations to Xin Yi and Shimin Hu on defending their master's thesis,
<strong>"Study of Real Time Aspects for Motion-Driven Music Generation for a Quadruped Robot,"</strong> at RAIL.</p>`,
    tags: ["Master's Thesis", "People", "FIDO", "Quadruped"],
  },
  {
    sortDate: "2026-09-16",
    date: "16 September 2026",
    category: "Demonstration",
    type: ["Demonstration"],
    title: "RAIL demonstrates research at AI Sweden's \"Welcome to Physical AI\" event",
    link: "https://en-gb.eu.invajo.com/event/aisweden/welcometophysicalaiwhereartificialintelligencemeetsthephysicalworld",
    linkText: "Event page →",
    body: `<p>RAIL demonstrated its research in collaboration with TCS at <strong>"Welcome to Physical AI — Where
Artificial Intelligence Meets the Physical World,"</strong> hosted by AI Sweden together with NVIDIA, Zenseact,
TCS, and Högskolan Väst at AI Sweden, Lindholmsplatsen, Gothenburg. The event combined keynotes on Physical AI
with live robot demonstrations and exhibitions spanning autonomous driving, manufacturing, and advanced
robotics, followed by a panel discussion on Physical AI challenges and opportunities in Sweden.</p>`,
    tags: ["Demonstration", "Physical AI", "AI Sweden", "TCS", "Outreach"],
  },
  {
    sortDate: "2026-09-15",
    date: "15 September 2026",
    category: "Award",
    type: ["Award"],
    title: "Shivesh Kumar wins Chalmers Pedagogical Prize 2026",
    link: "https://www.chalmers.se/en/current/news/pedagogical-prize-2026-trio-recognised-for-innovative-teaching/",
    linkText: "Read article →",
    body: `<p>Shivesh Kumar is one of three recipients of the Chalmers Pedagogical Prize 2026, alongside Åke Fäldt
(Physics and Astronomy) and Gregory Gay (Computer Science and Engineering), each recognised for innovative
teaching approaches and awarded SEK 30,000.</p>
<p>Official citation: "Shivesh Kumar has developed and integrated the cloud-based learning platform
<strong>CloudPendulum</strong>, providing students with direct access to real-world experiments in dynamics,
control engineering, and robotics regardless of time and location. By combining physical experimental
equipment, digital infrastructure, and thoughtful pedagogical design, he has created a learning environment in
which students can explore, test, and refine their ideas through a close interaction between theory and
practice. This initiative has increased student engagement, deepened conceptual understanding, and created new
opportunities for scalable, accessible, and research-integrated engineering education."</p>`,
    tags: ["Award", "Pedagogical Prize", "CloudPendulum", "Teaching"],
  },
  {
    sortDate: "2026-09-07",
    date: "7 September 2026",
    category: "Workshop · Call for Papers",
    type: ["Workshop"],
    title: "Organizing IROS 2026 Workshop: Bridging Learning and Physics for Robust Whole-Body Robot Control",
    link: "https://www.linkedin.com/posts/shivesh-kumar-09044218_iros2026-robotics-humanoids-share-7502657608156160000-DO60/",
    linkText: "View LinkedIn post →",
    body: `<p>Shivesh Kumar is co-organizing the IROS 2026 workshop <strong>"Bridging Learning and Physics for
Robust Whole-Body Robot Control"</strong>, taking place Thursday, 1 October 2026 (08:00–12:30) in Pittsburgh,
alongside Yasemin Bekiroglu, Chengxu Zhou, Kaiyu Hang, Mitesh Patel, Ajinkya Jain, and Olivier Stasse.</p>
<p>The workshop addresses the intersection of learning-based and model-based control for humanoid and mobile
manipulator systems, covering hierarchical optimization, imitation learning, whole-body perception and sensing,
human-robot interaction, and real-world deployment challenges. Confirmed speakers include Patrick Wensing
(Notre Dame), Andrew Morgan (Robotics &amp; AI Institute), Hae-Won Park (KAIST), and Guanya Shi (CMU).</p>
<p><strong>Call for papers:</strong> 2-page extended abstracts (IROS template) — deadline 10 September 2026,
notifications by 17 September 2026.</p>`,
    tags: ["IROS 2026", "Workshop", "Call for Papers", "Whole-Body Control", "Humanoids"],
  },
  {
    sortDate: "2026-08-28",
    date: "28 August 2026",
    category: "Media Coverage",
    type: ["Media Coverage"],
    title: "Interview with Shivesh Kumar on humanoid robot development — Elektronikmässan",
    link: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7500102234538655744",
    linkText: "View LinkedIn post →",
    body: `<div class="project-desc-row" style="align-items:center;">
  <div>
    <p>Advanced Engineering &amp; Elektronikmässan revisit a fireside chat with Shivesh Kumar from this year's
fair in Gothenburg, discussing humanoid robot development and where the robotics sector is heading.</p>
    <p>Recorded at Elektronikmässan 2026 in April and published now as robotics is set to be the fair's first
focus area next year — watch the interview alongside for a look at what's ahead for humanoids and Physical AI.</p>
  </div>
  <iframe src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7500102234538655744?compact=1" height="269" style="width:340px;max-width:100%;flex-shrink:0;border:none;border-radius:4px;" allowfullscreen title="Elektronikmässan 2026 interview — LinkedIn post"></iframe>
</div>`,
    tags: ["Media", "Elektronikmässan", "Humanoid Robotics", "Interview"],
  },
  {
    sortDate: "2026-06-02",
    date: "2 June 2026",
    category: "Media Coverage",
    type: ["Media Coverage"],
    title: "AI ska designa framtidens robotar — Framtidens Forskning",
    link: "https://framtidensforskning.se/2026/06/02/ai-ska-designa-framtidens-robotar/",
    linkText: "Read article →",
    body: `<p>Framtidens Forskning features Shivesh Kumar's SSF-funded research on AI-based holistic co-design
of legged robots. The article covers how all elements — system design, movement patterns, control
algorithms, and safety guarantees — are optimised simultaneously rather than sequentially, with the
goal of shortening development timelines and closing the sim-to-reality gap for physical AI systems.</p>`,
    tags: ["Media", "SSF", "Co-design", "Physical AI", "Framtidens Forskning"],
  },
  {
    sortDate: "2026-08-04",
    date: "4 August 2026",
    category: "Grant",
    type: ["Grant"],
    title: "IEEE RAS grant awarded to organize the 2nd Optimization for Robotics Summer School",
    link: "projects.html",
    linkText: "View project →",
    body: `<p>Shivesh Kumar has been awarded a 25,000 USD Technical Education Program grant by the IEEE Robotics
and Automation Society to organize the <strong>2nd Optimization for Robotics Summer School</strong>, to be
held 7–13 June 2027 at the Division of Dynamics, Department of Mechanical Engineering, Chalmers University
of Technology. The 5-day, in-person school will provide a unified treatment of optimization across robotics —
convex optimization, nonlinear programming, trajectory optimization, MPC, reinforcement learning, state
estimation, and robot co-design — combining lectures with hands-on coding labs and a hardware hackathon day
for around 100 participants. It is co-organized with Konstantinos Chatzilygeroudis (University of Patras),
Brian Plancher (Dartmouth College), Zachary Manchester (MIT), and Enrico Mingo Hoffman (INRIA Nancy), and
endorsed by the IEEE RAS Technical Committees on Model-based Optimization for Robotics and on Whole Body
Control.</p>`,
    tags: ["Grant", "IEEE RAS", "Summer School", "Optimization", "Education"],
  },
  {
    sortDate: "2026-08-25",
    date: "25 August 2026",
    category: "PhD Defense",
    type: ["Defense"],
    title: "Shubham Vyas defends PhD thesis on robotic space debris removal",
    link: "https://robotik.dfki-bremen.de/en/lehre/vortraege/graduiertenseminar-brown-bag-talks/vortragsdetails/phd-colloquium-shubham-vyas",
    linkText: "Colloquium page →",
    body: `<p>Congratulations to Shubham Vyas, co-supervised with Prof. Frank Kirchner, on
successfully defending his PhD thesis <strong>"Momentum Based Classification and Sequential Controller
Composition for Robotic Space Debris Removal"</strong> at the University of Bremen / DFKI Robotics Innovation
Center.</p>
<p>The thesis addresses two gaps in active debris removal (ADR) with robotic manipulators: a momentum-based
classification scheme that evaluates whether specific debris objects — such as spent rocket stages — can
realistically be captured by a given robotic system, and a control framework combining nonlinear trajectory
optimization with a quaternion-based time-varying LQR and stability analysis, enabling real-time mission
verification above 1&nbsp;kHz. The approach was experimentally validated on three free-floating testbeds with
different actuation configurations.</p>`,
    tags: ["PhD Defense", "Space Robotics", "Debris Removal", "Optimal Control", "DFKI"],
  },
  {
    sortDate: "2026-08-21",
    date: "21 August 2026",
    category: "Competition",
    type: ["Competition"],
    title: "4th AI Olympics with RealAIGym concludes at IJCAI-ECAI 2026, Bremen",
    link: "https://www.linkedin.com/posts/konstantinoschatzilygeroudis_robotics-optimalcontrol-modelpredictivecontrol-share-7498779327745028096-UkEz/",
    linkText: "View LinkedIn post →",
    body: `<p>The 4th AI Olympics with RealAIGym, co-organised by DFKI Robotics Innovation Center and RAIL, wrapped
up as an official competition at IJCAI-ECAI 2026 in Bremen, Germany. Teams competed on the CloudPendulum
testbed to swing up a two-link underactuated pendulum and stabilise it at the unstable upright equilibrium
using only one actuator, on real hardware.</p>
<p>Congratulations to <strong>Konstantinos Chatzilygeroudis</strong> and <strong>Nick Karydakis</strong> from the
Laboratory of Automation and Robotics (LAR), University of Patras, who won both the Pendubot and Acrobot
tracks with a real-time Nonlinear Model Predictive Control (NMPC) approach based on Sequential Quadratic
Programming (SQP), handling swing-up and stabilisation within a single receding-horizon controller.</p>`,
    tags: ["AI Olympics", "IJCAI-ECAI 2026", "CloudPendulum", "Optimal control", "NMPC", "Benchmarking"],
  },
  {
    sortDate: "2026-07-17",
    date: "17 July 2026",
    category: "Award",
    type: ["Award"],
    title: "Best Research Paper Award Finalist at ISRM 2026, Hanoi",
    link: "https://www.linkedin.com/posts/shivesh-kumar-09044218_robotics-iftomm-isrm2026-activity-7488252922787725313-F054",
    linkText: "View LinkedIn post →",
    body: `<p>Shivesh Kumar's paper <strong>"ODE vs DAE Formulations for Dynamic Simulation of a Four Bar Mechanism"</strong>
(with Rémi Servajean) was named a Best Research Paper Award Finalist at the International Symposium on Robotics
and Mechatronics (ISRM 2026) in Hanoi, Vietnam, part of IFTOMM. During the trip, Kumar also visited the Robotics
Research Centre at Nanyang Technological University Singapore and toured VinDynamics, a Hanoi-based humanoid
robotics startup.</p>`,
    tags: ["Award", "ISRM 2026", "Hanoi", "Best Paper", "IFTOMM"],
  },
  {
    sortDate: "2026-07-15",
    date: "15–17 July 2026",
    category: "Conference · Paper",
    type: ["Conference"],
    title: "Two papers to be presented at ISRM 2026, Hanoi, Vietnam",
    link: "",
    linkText: "",
    body: `<p>Shivesh Kumar will present two papers at the International Symposium on Robotics and Mechatronics (ISRM 2026) in Hanoi, Vietnam:</p>
<ul>
  <li><strong>ODE vs DAE Formulations for Dynamic Simulation of a Four Bar Mechanism</strong> — Shivesh Kumar &amp; Remi Servajean
    <a href="https://link.springer.com/chapter/10.1007/978-3-032-29469-2_36" target="_blank" class="pub-doi">DOI →</a></li>
  <li><strong>An Inverted Compass Model for Passive Dynamic Brachiation</strong> — Shivesh Kumar, Nandhith Karthikeyan, Vegesna Siddhartha Varma, Xiao Yang, Petri T. Piiroinen &amp; Rajeevlochana Chittawadigi
    <a href="https://link.springer.com/chapter/10.1007/978-3-032-29469-2_38" target="_blank" class="pub-doi">DOI →</a></li>
</ul>
<p>Both papers are published in the Springer <em>Robotics and Mechatronics</em> proceedings.</p>`,
    tags: ["Conference", "ISRM 2026", "Hanoi", "Springer", "Mechatronics"],
  },
  {
    sortDate: "2026-06-22",
    date: "22 June 2026",
    category: "Teaching",
    type: ["Teaching"],
    title: "TRA455 hackathon results: students teach a humanoid robot to solve an industrial manufacturing task",
    link: "https://www.youtube.com/watch?v=lNUAFwbB44k&t=16s",
    linkText: "Watch video →",
    body: `<p>What does it take to teach a humanoid robot to interact with the real world?
In this 3-week hackathon concluding the TRA455 <em>Athletic Intelligence in Robotics</em> course (SP4 2026),
students from Chalmers University tackled challenges in grasping, locomotion, and real-world manipulation
using a commercial humanoid robot. From theory to practice — the next generation of robotics engineers
shaping the future of Physical AI.</p>`,
    tags: ["Teaching", "TRA455", "Humanoid", "Hackathon", "Physical AI"],
  },
  {
    sortDate: "2026-06-22",
    date: "22 June 2026",
    category: "Talk · Outreach",
    type: ["Talk", "Panel Discussion"],
    title: "Conversation on Humanoid Robotics with Prof. Shivesh Kumar at Engaging India @ Almedalen 2026, Visby",
    link: "https://www.linkedin.com/posts/next-week-30-leaders-from-sweden-and-india-ugcPost-7472045702152642560-dO70/",
    linkText: "LinkedIn post →",
    body: `<p>Shivesh Kumar will present a live human-humanoid interaction session at the
<em>Engaging India @ Almedalen 2026</em> event, held at Uppsala University Campus Gotland
(Visby). The event will bring together 30 leaders from Sweden and India — government officials,
academics, and industry representatives — under the theme <strong>"AI, You & I — Identity,
Industry, Innovation"</strong>.</p>`,
    tags: ["Outreach", "Humanoid", "Almedalen", "Sweden-India", "Demo"],
  },
  {
    sortDate: "2026-06-14",
    date: "14 June 2026",
    category: "Service",
    type: ["Service"],
    title: "Shivesh Kumar serves as General Chair of IPRoMM 2026, Bengaluru",
    link: "https://ipromm2026.ammindia.org/",
    linkText: "Conference website →",
    body: `<p>Shivesh Kumar is serving as General Chair of the 4th International and 16th National
Conference on Industrial Problems on Machines and Mechanisms (IPRoMM 2026),
to be held December 20–22, 2026 at Amrita School of Engineering, Amrita Vishwa
Vidyapeetham, Bengaluru, India.</p>
<p><strong>Important Deadlines (Full-length Papers):</strong><br>
Submission deadline: 30 June 2026 · Acceptance notification: 30 September 2026 · Camera-ready due: 31 October 2026</p>`,
    tags: ["IPRoMM 2026", "General Chair", "Conference", "Mechanisms"],
  },
  {
    sortDate: "2026-06-10",
    date: "10 June 2026",
    category: "Open Position",
    type: ["Open Position"],
    title: "Postdoc opening: Modeling of Human-like Balance and Step Recovery",
    link: "https://www.chalmers.se/en/about-chalmers/work-with-us/vacancies/?rmpage=job&rmjob=14944&rmlang=UK",
    linkText: "Apply →",
    body: `<p>We are looking for a postdoctoral researcher to join the Division of Dynamics at
Chalmers. This is an exciting opportunity to transfer cutting-edge methods from
humanoid robotics to biomechanics and transport safety.
<strong>Application deadline: 15 August 2026. Expected start: January 2027.</strong></p>`,
    tags: ["Postdoc", "Biomechanics", "Humanoid robotics", "Transport safety"],
  },
  {
    sortDate: "2026-06-09",
    date: "9 June 2026",
    category: "Competition",
    type: ["Competition"],
    title: "AI Olympics with RealAIGym — official IJCAI-ECAI 2026 competition",
    link: "https://www.linkedin.com/posts/dfki-robotics-athleticintelligence-ugcPost-7467899206545002498-rmgu/",
    linkText: "LinkedIn post →",
    body: `<p>The fourth edition of the AI Olympics with RealAIGym is running as an official competition
at IJCAI-ECAI 2026, co-organised by DFKI Robotics Innovation Center and RAIL.
Teams must develop a control policy for a two-link robotic swing-up problem — bringing the
robot from arbitrary initial states to an upright position, robustly against external
disturbances — using only the CloudPendulum online testbed with no prior system knowledge.
Winners will present their results to an international audience at IJCAI-ECAI 2026.</p>
<p><strong>Registration deadline: 30 June 2026.</strong></p>`,
    tags: ["AI Olympics", "IJCAI-ECAI 2026", "CloudPendulum", "Reinforcement learning", "Benchmarking"],
  },
  {
    sortDate: "2026-06-09",
    date: "9 June 2026",
    category: "Award",
    type: ["Award"],
    title: "Yu-Hung Pai wins Jury Award at Chalmers Doctoral Day Pitch Competition",
    link: "https://www.linkedin.com/posts/yu-hung-pai-05aa72184_jury-award-2-minute-pitch-competition-ugcPost-7467559826194354176-WWPW/",
    linkText: "LinkedIn post →",
    body: `<p>RAIL PhD student Yu-Hung Pai won the Jury Award at the inaugural 2-minute pitch competition
held during Chalmers Doctoral Day, organised by the Chalmers Doctoral Student Guild.
His pitch, <em>Creating a Doctor for Rotating Machinery</em>, represented the Division of
Dynamics, Department of Mechanical Engineering.</p>`,
    tags: ["Award", "Yu-Hung Pai", "Chalmers Doctoral Day"],
  },
  {
    sortDate: "2026-06-25",
    date: "25 June 2026",
    category: "Talk · Outreach",
    type: ["Talk", "Panel Discussion"],
    title: "Humanoid Robotics on Stage at Almedalen 2026, Visby",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7468213126006644736/",
    linkText: "LinkedIn post →",
    body: `<p>Shivesh Kumar will present at <em>Humanoid Robotics on Stage: Is Sweden Ready for Physical AI?</em>,
a Chalmers event at Almedalen 2026 (Almedalsarenan, Sankt Hansgatan 21, Visby),
Thursday 25 June, 12:45–13:15. The session brings humanoid robotics into the national
policy debate on Sweden's readiness for physical AI.</p>`,
    tags: ["Almedalen", "Humanoid robots", "Physical AI", "Visby"],
  },
  {
    sortDate: "2026-06-05",
    date: "5 June 2026",
    category: "Talk",
    type: ["Talk"],
    title: "Invited lecture at PKM 2026 Summer School, Montpellier",
    link: "https://www.linkedin.com/posts/shivesh-kumar-09044218_robotics-pkm2026-parallelrobots-ugcPost-7464243149230571520-om8c/",
    linkText: "LinkedIn post →",
    body: `<p>Shivesh Kumar will lecture at the Fourth Summer School on Parallel Kinematic Manipulators
(PKM 2026), hosted at LIRMM, University of Montpellier, France (September 21–25, 2026).
The lecture covers legged robots with kinematic loops and hybrid robot modelling, presenting
a computationally efficient approach for loop-closure constraints and actuation-space control.</p>`,
    tags: ["Invited lecture", "Parallel robots", "Montpellier", "Sep 2026"],
  },
  {
    sortDate: "2026-06-02",
    date: "2 June 2026",
    category: "People",
    type: ["People"],
    title: "Farhad Mehdifar joins RAIL as Postdoctoral Researcher",
    link: "",
    linkText: "",
    body: `<p>Farhad Mehdifar has joined the lab as a postdoctoral researcher, working on
<a href="projects.html">AI-based Holistic Co-Design of Legged Robots</a>,
funded by the SSF Future Research Leader grant (FFL-9). Welcome, Farhad!</p>`,
    tags: [],
  },
  {
    sortDate: "2026-06-01",
    date: "1 June 2026",
    category: "Funding",
    type: ["Grant"],
    title: "New Chalmers AoA Transport grant: Human Balance and Step Recovery",
    link: "https://research.chalmers.se/en/project/12868",
    linkText: "Project page →",
    body: `<p>RAIL has received a 2 MSEK grant from Chalmers Area of Advance Transport (2027–2028)
for the project <em>Modeling of Human Balance and Step Recovery in Public Transportation</em>.
The project applies reinforcement learning and model predictive control to simulate
human balance responses in transit vehicles, with applications in autonomous vehicle
design and rehabilitation aids.</p>`,
    tags: ["AoA Transport", "2 MSEK", "2027–2028"],
  },
  {
    sortDate: "2026-05-14",
    date: "14 May 2026",
    category: "Talk · Outreach",
    type: ["Talk"],
    title: "Keynote at Elektronikmässan 2026, Gothenburg",
    link: "https://www.linkedin.com/posts/shivesh-kumar-09044218_humanoidrobots-physicalai-robotics-ugcPost-7451551077092651008-Oyq6/",
    linkText: "LinkedIn post →",
    body: `<p>Shivesh Kumar delivered a keynote at Elektronikmässan 2026 in Gothenburg on the rise of
humanoid robots and physical AI — covering the transition from research prototypes to
industrial deployment, and the enabling role of dynamics, control, AI, and mechatronic design.
The talk was followed by a fireside chat with Mehrdad Farimani and Leila Khammari on
electronics and humanoid robotics in manufacturing.</p>
<p>RAIL also showcased robots at the exhibition, giving engineers and industry leaders
hands-on interaction with the lab's work.</p>`,
    tags: ["Keynote", "Humanoid robots", "Physical AI", "Industry outreach"],
  },
];

/* Sort by sortDate descending — ensures order is always correct regardless of entry position */
RAIL_NEWS.sort(function(a, b) { return b.sortDate.localeCompare(a.sortDate); });
