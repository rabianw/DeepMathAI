"use client";

import { useState } from "react";
import { Calendar, MapPin, Users, X, ChevronLeft, ChevronRight, ChevronDown, Clock, Play, ClipboardPen } from "lucide-react";
import { getImageUrl } from "../../lib/cloudinary";

const WS_DIR = "/images/seminars/workshops-dec-2026";

const activities = [
  {
    id: "act-workshop-matrix-quantum-coding-2026",
    title: "Workshop 01: Matrix Theory and Quantum Coding",
    date: "December 18, 2026",
    location: "Room SC2-112, Department of Mathematics, Faculty of Science, Naresuan University",
    description:
      "The first workshop of the DeepMathAI Workshop Series (December 2026). Prof. Dr. Kijti Rodtes led a one-day workshop on matrix theory, the language of quantum information, and its role in quantum coding: building codes that keep fragile quantum data safe from errors. The day opened with remarks by Prof. Dr. Rabian Wangkeeree, Principal Investigator of DeepMathAI.",
    type: "Workshop",
    upcoming: false,
    registerUrl: "/register/matrix-quantum",
    speakers: [
      {
        name: "Prof. Dr. Kijti Rodtes",
        session: "Workshop 01 Speaker",
        affiliation: "Department of Mathematics, Faculty of Science, Naresuan University",
        photo: getImageUrl(`${WS_DIR}/kijti-rodtes.jpg`),
        bio: "",
      },
    ],
    program: [
      {
        day: "Friday, December 18",
        title: "Workshop 01: Matrix Theory and Quantum Coding",
        speaker: "Prof. Dr. Kijti Rodtes",
        items: [
          { time: "11:00–11:30", label: "Registration", minor: true },
          { time: "11:30–12:00", label: "Opening remarks by Prof. Dr. Rabian Wangkeeree, Principal Investigator, DeepMathAI" },
          { time: "12:00–13:00", label: "Lunch", minor: true },
          { time: "13:00–14:30", label: "Matrix Theory and Quantum Coding (Part I)" },
          { time: "14:30–15:00", label: "Coffee break", minor: true },
          { time: "15:00–16:30", label: "Matrix Theory and Quantum Coding (Part II)" },
        ],
      },
    ],
    images: [
      getImageUrl(`${WS_DIR}/workshop01-session-1.jpg`),
      getImageUrl(`${WS_DIR}/workshop01-session-2.jpg`),
      getImageUrl(`${WS_DIR}/workshop01-group-photo-1.jpg`),
      getImageUrl(`${WS_DIR}/workshop01-group-photo-2.jpg`),
    ],
    posterImage: getImageUrl(`${WS_DIR}/poster-matrix-quantum-coding.jpg`),
  },
  {
    id: "act-workshop-medical-imaging-2026",
    title: "Workshop 02: The Role of Mathematics and Physics in Medical Imaging",
    date: "December 19 - 20, 2026",
    location: "Room SC2-112, Department of Mathematics, Faculty of Science, Naresuan University",
    description:
      "The second workshop of the DeepMathAI Workshop Series (December 2026). Over two days, Mr. Thitiphat Klinsuwan leads a hands-on workshop that follows a medical image from the physics that forms it to the mathematics that enhances, segments, registers and quantifies it: how medical images are formed, enhancement in image space, detection and segmentation, correction beyond image space, medical image data, image registration, and brain MRI segmentation and quantification. Lunch and coffee breaks are provided; seats are limited, so please register in advance.",
    type: "Workshop",
    upcoming: true,
    registerUrl: "/register/medical-imaging",
    speakers: [
      {
        name: "Mr. Thitiphat Klinsuwan",
        session: "Workshop 02 Speaker",
        affiliation: "Research Assistant, Naresuan University",
        photo: getImageUrl(`${WS_DIR}/thitiphat-klinsuwan.jpg`),
        bio: "Thitiphat Klinsuwan received the B.Sc. degree in Mathematics from Naresuan University, Thailand, and the Erasmus Mundus Joint Master's Degree in Medical Imaging and Applications (MAIA). He is currently a Research Assistant with Naresuan University, where he conducts research in medical image analysis and artificial intelligence for healthcare, including retinal image analysis for ophthalmic disease screening.",
      },
    ],
    program: [
      {
        day: "Saturday, December 19",
        title: "Day 1",
        speaker: "Mr. Thitiphat Klinsuwan",
        items: [
          { time: "08:30–09:00", label: "Registration", minor: true },
          { time: "09:00–10:30", label: "How Medical Images Are Formed" },
          { time: "10:30–10:45", label: "Coffee break", minor: true },
          { time: "10:45–12:15", label: "Enhancement in Image Space" },
          { time: "12:15–13:00", label: "Lunch", minor: true },
          { time: "13:00–14:30", label: "Detection and Segmentation" },
          { time: "14:30–14:45", label: "Coffee break", minor: true },
          { time: "14:45–16:15", label: "Correction Beyond Image Space" },
        ],
      },
      {
        day: "Sunday, December 20",
        title: "Day 2",
        speaker: "Mr. Thitiphat Klinsuwan",
        items: [
          { time: "09:00–10:30", label: "Medical Image Data" },
          { time: "10:30–10:45", label: "Coffee break", minor: true },
          { time: "10:45–12:15", label: "Image Registration" },
          { time: "12:15–13:00", label: "Lunch", minor: true },
          { time: "13:00–14:30", label: "Brain MRI Segmentation and Quantification" },
          { time: "14:30–14:45", label: "Coffee break", minor: true },
          { time: "14:45–16:15", label: "Closing Session" },
        ],
      },
    ],
    images: [
      getImageUrl(`${WS_DIR}/workshop02-day1-1.jpg`),
      getImageUrl(`${WS_DIR}/workshop02-day1-2.jpg`),
      getImageUrl(`${WS_DIR}/workshop02-day1-3.jpg`),
      getImageUrl(`${WS_DIR}/workshop02-day1-4.jpg`),
    ],
    posterImage: getImageUrl(`${WS_DIR}/poster-medical-imaging.jpg`),
  },
  {
    id: "act-icnaao-2026",
    title: "ICNAAO 2026 — The 6th International Conference on Nonlinear Applied Analysis and Optimization",
    date: "December 14 - 16, 2026",
    location: "King Mongkut's University of Technology Thonburi (KMUTT), Bangkok, Thailand",
    description:
      "The DeepMathAI Research Group took part in the 6th International Conference on Nonlinear Applied Analysis and Optimization (ICNAAO 2026), hosted by King Mongkut's University of Technology Thonburi (KMUTT) in Bangkok. Over three days, the conference brought together researchers in nonlinear analysis, optimization and their applications. The group presented two talks: 'Fixed-Time Gradient Neural Networks for Solving Time-Varying Absolute Value Equations' (Nutt Tananimit, Thanatporn Grace, Yirga Abebe Belay and Rabian Wangkeeree) and 'A Neurodynamic Approach to Polynomially Smoothed Pinball-Loss Support Vector Machines with Application to Telecom Customer Churn Classification' (Pham Thi Vui, Rabian Wangkeeree, Pakkapon Preechasilp and Vipavee Damminsed). The meeting was also a chance to exchange ideas with colleagues from Thailand and abroad and to strengthen DeepMathAI's ties with the international nonlinear analysis and optimization community.",
    type: "Conference",
    upcoming: false,
    link: "https://icnaao2026.github.io/",
    images: [
      getImageUrl("/images/conferences/icnaao-2026/participants.jpg"),
      getImageUrl("/images/conferences/icnaao-2026/talk-fixed-time-gnn.jpg"),
      getImageUrl("/images/conferences/icnaao-2026/talk-pinball-svm.jpg"),
      getImageUrl("/images/conferences/icnaao-2026/talk-pinball-svm-2.jpg"),
      getImageUrl("/images/conferences/icnaao-2026/group-photo.jpg"),
      getImageUrl("/images/conferences/icnaao-2026/group-photo-2.jpg"),
      getImageUrl("/images/conferences/icnaao-2026/group-photo-3.jpg"),
      getImageUrl("/images/conferences/icnaao-2026/social.jpg"),
    ],
  },
  {
    id: "act-ai-expo-thailand-2026",
    title: "AI Expo Thailand 2026 — มหกรรมรวมพลคน AI",
    date: "November 5 - 8, 2026",
    location: "Challenger Hall 1, IMPACT Muang Thong Thani, Nonthaburi",
    description:
      "Members of the DeepMathAI Research Group visited AI Expo Thailand 2026, a four-day exhibition of the latest AI technology with international speakers, masterclasses and workshops, supported by national science and innovation agencies including NIA and NSTDA. The team joined sessions at the Business & Builder Stage — including a talk on AI-assisted 'vibe coding' with agentic coding tools such as Antigravity and Claude Code plugins — and toured the exhibition floor, where companies demonstrated humanoid and quadruped robots and AI solutions for industry and healthcare. The visit kept the group close to how AI is being built and deployed in Thailand, and to opportunities for bringing DeepMathAI's research into real-world use.",
    type: "Conference",
    upcoming: false,
    link: "https://aiexpothailand.com/",
    images: [
      getImageUrl("/893508507_122302425482073008_7711157646106048526_n_potgcs"),
      getImageUrl("/854406755_122302425494073008_8047060759274600196_n_sdclck"),
      getImageUrl("/IMG_5243_hahx7u"),
      getImageUrl("/IMG_5239_vyyxcr"),
      getImageUrl("/888282585_122302425512073008_1884088602296756457_n_kyijco"),
    ],
  },
  {
    id: "act-walailak-workshop-2026",
    title: "Workshop: Neurodynamic Perspectives on Optimization and Machine Learning — Walailak University",
    date: "October 1 - 2, 2026",
    location: "Khao Luang Meeting Room, Cooperative Education Building (ห้องประชุมเขาหลวง อาคารสหกิจศึกษา), Walailak University, Nakhon Si Thammarat",
    description:
      "The DeepMathAI Research Group took part in a two-day workshop series hosted by the Mathematics Education Program, School of Science, Walailak University. On 1 October 2026, Prof. Dr. Jein-Shan Chen (National Taiwan Normal University) presented 'Novel Constructions of Closed Convex Cones and Their Dual Cones'. On 2 October 2026, Prof. Dr. Rabian Wangkeeree (Naresuan University, DeepMathAI) led a hands-on workshop on 'Neurodynamic Perspectives on Optimization and Machine Learning', where participants worked through new perspectives linking optimization and machine learning alongside national and international experts. The visit strengthened the ties between DeepMathAI, Walailak University and our international collaborators.",
    speaker: "Prof. Dr. Rabian Wangkeeree (Guest Speaker)",
    type: "Workshop",
    upcoming: false,
    images: [
      getImageUrl("/582E0C09-E549-4457-BD6F-4ADCC19447DA_wdosj2"),
      getImageUrl("/IMG_4439_a3txfw"),
      getImageUrl("/IMG_4441_cwubhw"),
      getImageUrl("/IMG_4434_druxya"),
      getImageUrl("/IMG_4432_wfnlui"),
      getImageUrl("/IMG_4443_d4umzf"),
      getImageUrl("/4E865FFB-FDDC-45E6-A6C4-5D7FE0DBD4EE_yblziv"),
    ],
    posterImage: getImageUrl("/1_v87c2g"),
  },
  {
    id: "act-seams-school-2026",
    title: "SEAMS School 2026: Applying Mathematics to Real-World Problems",
    date: "September 4 - 11, 2026",
    location: "University of Science, Vietnam National University Ho Chi Minh City (HCMUS), Vietnam",
    description:
      "Young researchers from the DeepMathAI Research Group joined the first SEAMS School on Applying Mathematics to Real-World Problems, organized by the Vietnam Institute for Advanced Study in Mathematics (VIASM) and HCMUS with the support of the Southeast Asian Mathematical Society (SEAMS) and CIMPA. The week-long school brought together more than fifty students from Vietnam, Cambodia, Thailand, Korea, the Philippines and Indonesia. Starting from concrete industrial problems, the courses worked outward through modelling, theory, numerical methods and simulation — hands-on training that strengthens our next generation of researchers in bridging rigorous mathematics with real-world applications and builds new connections across the Southeast Asian mathematics community.",
    type: "Training",
    upcoming: false,
    link: "https://viasm.edu.vn/en/hdkh/seams2026",
    images: [
      getImageUrl("/S__25051142_zmjooi"),
      getImageUrl("/S__25051145_mje8vk"),
      getImageUrl("/S__25395232_tecuqb"),
      getImageUrl("/S__18333705_aurhuy"),
      getImageUrl("/S__54591490_rzye0z"),
      getImageUrl("/S__54591491_opexzu"),
      getImageUrl("/S__54591493_fmyiua"),
    ],
  },
  {
    id: "act-icoml-2026-taiwan",
    title: "ICOML 2026 — International Conference on Optimization and Machine Learning",
    date: "July 27 - 29, 2026",
    location: "National Taiwan Normal University (NTNU), Taipei, Taiwan",
    description:
      "The DeepMathAI Research Group took part in the International Conference on Optimization and Machine Learning (ICOML 2026), hosted at National Taiwan Normal University (NTNU) in Taipei, Taiwan, with Prof. Rabian Wangkeeree joining as an Invited Speaker. The conference brought together leading researchers in optimization theory and machine learning, and our group presented recent advances in optimization-based AI methods — from neurodynamic solvers to radiomic frameworks for medical imaging. Beyond the technical sessions, the visit deepened DeepMathAI's collaborations across the East-Asian research community and reinforced our commitment to bridging rigorous mathematics with real-world AI applications.",
    speaker: "Prof. Dr. Rabian Wangkeeree (Invited Speaker)",
    type: "Conference",
    upcoming: false,
    link: "https://www.math.ntnu.edu.tw/workshop/icoml2026/index.php?menu=speakers",
    images: [
      getImageUrl("/IMG_3474_agkbrb"),
      getImageUrl("/IMG_3476_wbglaz"),
      getImageUrl("/IMG_3475_boxrip"),
      getImageUrl("/IMG_3470_vm6o7b"),
    ],
  },
  {
    id: "act-iccma-2026",
    title: "The Fourth International Conference: Constructive Mathematical Analysis (ICCMA 2026)",
    date: "July 01 - 02, 2026",
    location: "Online (Konya, Türkiye)",
    description:
      "Members of the DeepMathAI Research Group actively participated in The Fourth International Conference on Constructive Mathematical Analysis (ICCMA 2026), hosted virtually in Konya, Türkiye. The conference provided a premier international platform for our researchers to present their recent breakthroughs in mathematical analysis, advanced optimization algorithms, and their applications in artificial intelligence. During the sessions, our group contributed to vibrant academic discussions, showcasing innovative approaches in solving complex variational inequalities, fixed-point problems, and advancing deep learning architectures through rigorous mathematical foundations. This engagement further strengthens DeepMathAI's global collaborative network and our commitment to high-impact research.",
    type: "Conference",
    upcoming: false,
    images: [
      getImageUrl("/IMG_2944_pseqcn"),
      getImageUrl("/IMG_2949_xhkdag"),
      getImageUrl("/IMG_2957_jnrygu"),
      getImageUrl("/IMG_2959_uhjinq"),
    ],
    posterImage: getImageUrl("/Screenshot_2569-07-01_at_20.53.25_sjqsmp"),
  },
  {
    id: "act-cmmse-2026",
    title: "CMMSE 2026 — Computational and Mathematical Methods in Science and Engineering (Online Presentation)",
    date: "June 28, 2026",
    location: "Online (International Conference)",
    description:
      "Members of the DeepMathAI Research Group presented their latest research at the International Conference on Computational and Mathematical Methods in Science and Engineering (CMMSE 2026) via online platform. The presentations covered recent advances in optimization algorithms, neural network-based solvers, and mathematical AI methods, reaching an international audience of researchers in applied mathematics and computational science.",
    type: "Conference",
    upcoming: false,
    videoUrl: "https://www.youtube.com/@cmmsecomputationalmathemat2132/videos",
    images: [
      getImageUrl("/Screenshot_2569-06-28_at_13.57.14_pgoobg"),
      getImageUrl("/Screenshot_2569-06-28_at_13.57.45_r9pjib"),
      getImageUrl("/Screenshot_2569-06-28_at_13.58.17_afyct7"),
      getImageUrl("/Screenshot_2569-06-28_at_13.59.17_aht6zm"),
      getImageUrl("/Screenshot_2569-06-28_at_14.00.17_knxulr"),
      getImageUrl("/Screenshot_2569-06-28_at_14.01.03_wm4gu9"),
    ],
  },
  {
    id: "act-ai-healthcare-summit-2026",
    title: "AI Healthcare Summit 2026",
    date: "June 25, 2026",
    location: "Naresuan University",
    description: "DeepMathAI Research Group participated in the AI Healthcare Summit 2026, bringing together researchers, clinicians, and AI practitioners to explore cutting-edge applications of artificial intelligence in healthcare. The event featured presentations on deep learning for medical imaging, optimization-based diagnostic tools, and interdisciplinary collaborations bridging mathematics and clinical practice.",
    type: "Conference",
    images: [
      getImageUrl("/IMG_2827_in1l2d"),
      getImageUrl("/IMG_2823_ann2kj"),
      getImageUrl("/IMG_2820_e0kroh"),
      getImageUrl("/IMG_2831_tljkf8"),
      getImageUrl("/IMG_2818_ervrug"),
      getImageUrl("/IMG_2834_l6emmi"),
      getImageUrl("/IMG_2824_anjtug"),
      getImageUrl("/IMG_2845_aduzye"),
    ],
  },
  {
    id: "act-poom-kumam-june-2026",
    title: "Academic Seminar: Research changes knowledge. Networks change the world.",
    date: "June 16, 2026",
    location: "Room SC2-112, Department of Mathematics, Faculty of Science, Naresuan University",
    description: "Why do we research? Research changes knowledge. Every equation you solve and every model you train adds a new piece to the puzzle of human understanding. You are making the unknown, known. But to truly make an impact, you must connect. Networks change the world. Your ideas need a voice, and they need allies. By stepping out, sharing your work, and collaborating with global minds, your single discovery can spark a global revolution. Don't just build models; build networks.",
    speaker: "Prof. Dr. Poom Kumam",
    type: "Seminar",
    images: [
      getImageUrl("/IMG_2691_ilkyjh.jpg"),
      getImageUrl("/IMG_2694_sspzqc.jpg"),
      getImageUrl("/IMG_2697_goyjt2.jpg"),
      getImageUrl("/IMG_2702_leepuz.jpg"),
      getImageUrl("/IMG_2723_psiwia.jpg"),
      getImageUrl("/IMG_2724_wm4bi6.jpg"),
    ],
    posterImage: getImageUrl("/poster_seminar_poom_kumam_t474ky.jpg"),
  },
  {
    id: "act-amm-cna-2026",
    title: "Annual Meeting in Mathematics 2026 (AMM 2026) & Conference in Number Theory and Applications 2026 (CNA 2026)",
    date: "May 28 - 30, 2026",
    location: "Avani Khon Kaen Hotel & Convention Centre",
    description:
      "DeepMathAI research group participated in the Annual Meeting in Mathematics 2026 (AMM 2026) and Conference in Number Theory and Applications 2026 (CNA 2026), held in conjunction with The International Session on Nonlinear and Convex Analysis.",
    type: "Conference",
    images: [
      getImageUrl("/IMG_2362_to9psx.jpg"),
      getImageUrl("/IMG_2383_qhtlqo.jpg"),
      getImageUrl("/IMG_2369_fd2crg.jpg"),
      getImageUrl("/IMG_0889_lccso5.jpg"),
      getImageUrl("/IMG_0882_e3u50u.jpg"),
      getImageUrl("/IMG_2415_ztps5y.jpg"),
      getImageUrl("/IMG_2408_rzwpjb.jpg"),
      getImageUrl("/IMG_2414_kef9ji.jpg"),
      getImageUrl("/IMG_2417_fa7vjc.jpg"),
      getImageUrl("/IMG_2431_fnjcyg.jpg"),
      getImageUrl("/IMG_2422_b94mvt.jpg"),
    ],
  },
  {
    id: "act-voices-2026",
    title: "Workshop/Seminar: Voices from the Global Research Community — Inspiration and Experience",
    date: "May 13, 2026",
    location: "Room SC2-112, Department of Mathematics, Faculty of Science, Naresuan University",
    description:
      "Featured Professor Dr. Poom Kumam, International Researcher & Distinguished Scholar recognized as the Top Mathematician in Thailand. The seminar provided students, researchers, and academics with valuable insights into international research experiences and new perspectives on academic research.",
    speaker: "Prof. Dr. Poom Kumam",
    type: "Workshop",
    images: [
      getImageUrl("/images/news/voices-global-research-2026/group.jpg"),
      getImageUrl("/images/news/voices-global-research-2026/seminar_room.jpg"),
      getImageUrl("/images/news/voices-global-research-2026/audience.jpg"),
      getImageUrl("/images/news/voices-global-research-2026/presentation.jpg"),
    ],
    posterImage: getImageUrl("/images/news/voices-global-research-2026/poster.jpg"),
  },
  {
    id: "act-icoml-cantho-2026",
    title: "Invited Keynote & Research Seminar at Can Tho University, Vietnam",
    date: "June 15, 2026",
    location: "School of Education, Can Tho University, Vietnam",
    description:
      "Prof. Rabian Wangkeeree delivered a keynote speech at the International Conference on Optimization and Machine Learning (ICOML) 2026. The talk focused on novel approaches in solving Support Vector Machines with Epigraph Reformulated Generalized Pinball Loss Function. This visit also strengthened the research collaboration with Prof. Lam Quoc Anh, a key member of the DeepMathAI international network.",
    speaker: "Prof. Dr. Rabian Wangkeeree",
    type: "Conference",
    images: [
      getImageUrl("/images/seminars/cantho2026_1.jpg"),
      getImageUrl("/images/seminars/cantho2026_2.jpg"),
      getImageUrl("/images/seminars/cantho2026_3.jpg"),
    ],
  },
  {
    id: "act-lam-set-optimization-2025",
    title: "Seminar: Unification of Semicontinuities and Applications in Analyzing Stability for Set Optimization Problems",
    date: "December 4, 2025",
    location: "Room SC2-112, Department of Mathematics, Faculty of Science, Naresuan University",
    description:
      "Special research seminar by Prof. Lam Quoc Anh from Can Tho University, Vietnam. The talk covered the unification of semicontinuities and its applications in analyzing stability for set optimization problems. This seminar was organized as part of the DeepMathAI international research network activities, featuring an introduction to set optimization problems and in-depth discussion on vector optimization with set-valued objective maps.",
    speaker: "Prof. Dr. Lam Quoc Anh",
    type: "Seminar",
    images: [
      getImageUrl("/images/seminars/lam_set_optimization_2025/presentation1.jpg"),
      getImageUrl("/images/seminars/lam_set_optimization_2025/presentation2.jpg"),
      getImageUrl("/images/seminars/lam_set_optimization_2025/group.jpg"),
    ],
    posterImage: getImageUrl("/images/seminars/lam_set_optimization_2025/poster.jpg"),
  },
];

// Static class names so Tailwind keeps them: one column per program day.
const PROGRAM_COLS: Record<number, string> = { 1: "", 2: "md:grid-cols-2", 3: "lg:grid-cols-3" };

function getTypeBadge(type: string) {
  switch (type) {
    case "Workshop": return "bg-blue-500/15 text-blue-400 border-blue-500/30";
    case "Training": return "bg-teal-500/15 text-teal-400 border-teal-500/30";
    case "Seminar": return "bg-purple-500/15 text-purple-400 border-purple-500/30";
    case "Conference": return "bg-amber-500/15 text-amber-400 border-amber-500/30";
    default: return "bg-gray-500/15 text-gray-400 border-gray-500/30";
  }
}

export default function ActivitiesPage() {
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  function openLightbox(images: string[], index: number) {
    setLightbox({ images, index });
  }

  function closeLightbox() {
    setLightbox(null);
  }

  function goNext() {
    if (!lightbox) return;
    setLightbox({ ...lightbox, index: (lightbox.index + 1) % lightbox.images.length });
  }

  function goPrev() {
    if (!lightbox) return;
    setLightbox({
      ...lightbox,
      index: (lightbox.index - 1 + lightbox.images.length) % lightbox.images.length,
    });
  }

  return (
    <div className="min-h-screen bg-[#0a1628] text-white">
      {/* Header */}
      <section className="py-16 lg:py-20 text-center">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400 mb-3">Events & Outreach</p>
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            Activities
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Workshops, seminars, training programs, and international conferences organized by DeepMathAI.
          </p>
        </div>
      </section>

      {/* ── Activities List ──────────────────────────── */}
      <section className="pb-20">
        <div className="mx-auto max-w-5xl px-4 lg:px-8">
          <div className="space-y-8">
            {activities.map((activity) => {
              // Collect all clickable images for this activity
              const allImages = [
                ...activity.images,
                ...("posterImage" in activity && activity.posterImage ? [activity.posterImage] : []),
              ];

              return (
                <div
                  key={activity.id}
                  id={activity.id}
                  className="scroll-mt-24 bg-white/[0.03] border border-white/[0.06] rounded-2xl overflow-hidden hover:border-blue-500/20 transition-colors"
                >
                  {/* Activity Content — 2-col when poster exists */}
                  <div className={"posterImage" in activity && activity.posterImage
                    ? "grid grid-cols-1 lg:grid-cols-2 gap-0"
                    : ""
                  }>
                    {/* Left Column: Text Info */}
                    <div className="p-6 lg:p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getTypeBadge(activity.type)}`}>
                            {activity.type}
                          </span>
                          {("upcoming" in activity && activity.upcoming) || activity.date.includes("Planned") ? (
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 animate-pulse">
                              🗓 Upcoming
                            </span>
                          ) : null}
                        </div>

                        <h3 className="text-xl font-bold text-white mb-3 leading-snug">{activity.title}</h3>

                        {"speaker" in activity && activity.speaker && (
                          <p className="text-blue-400 font-medium mb-3 flex items-center gap-2">
                            <Users size={14} />
                            Speaker: {activity.speaker}
                          </p>
                        )}

                        <p className="text-gray-400 leading-relaxed mb-4">{activity.description}</p>
                      </div>

                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-500">
                          <div className="flex items-center gap-1.5">
                            <Calendar size={14} />
                            <span>{activity.date}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin size={14} />
                            <span>{activity.location}</span>
                          </div>
                          {"videoUrl" in activity && activity.videoUrl && (
                            <a
                              href={activity.videoUrl as string}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 hover:bg-red-600/30 hover:text-red-300 transition-all text-xs font-semibold"
                            >
                              <Play size={14} fill="currentColor" />
                              Watch on YouTube
                            </a>
                          )}
                        </div>

                        {"registerUrl" in activity && activity.registerUrl && activity.upcoming && (
                          <a
                            href={activity.registerUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-500 transition-colors"
                          >
                            <ClipboardPen size={16} />
                            Register now
                          </a>
                        )}
                    </div>

                    {/* Right Column: Poster (only when posterImage exists) */}
                    {"posterImage" in activity && activity.posterImage && (
                      <div className="lg:border-l border-t lg:border-t-0 border-white/[0.06] p-4 flex items-center justify-center bg-white/[0.01]">
                        <button
                          onClick={() => openLightbox(allImages, activity.images.length)}
                          className="w-full max-w-xs rounded-xl overflow-hidden cursor-zoom-in group"
                        >
                          <img
                            src={activity.posterImage}
                            alt={`${activity.title} - Poster`}
                            className="w-full h-auto rounded-xl group-hover:scale-[1.02] transition-transform duration-300"
                          />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Speakers — photo + bio cards */}
                  {"speakers" in activity && activity.speakers && (
                    <div className="border-t border-white/[0.06] p-6 lg:p-8">
                      <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-blue-400 mb-4">
                        <Users size={14} />
                        {activity.speakers.length > 1 ? "Speakers" : "Speaker"}
                      </h4>
                      <div className={`grid grid-cols-1 items-start gap-4 ${activity.speakers.length > 1 ? "md:grid-cols-2" : ""}`}>
                        {activity.speakers.map((s) => (
                          <div
                            key={s.name}
                            className="flex gap-4 rounded-xl bg-white/[0.02] border border-white/[0.06] p-4"
                          >
                            <img
                              src={s.photo}
                              alt={s.name}
                              className="w-24 h-24 shrink-0 rounded-xl object-cover object-top bg-white"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-blue-400 mb-1 leading-snug">{s.session}</p>
                              <p className="font-bold text-white leading-snug">{s.name}</p>
                              <p className="text-sm text-gray-500 mb-2">{s.affiliation}</p>
                              {s.bio && <p className="text-sm text-gray-400 leading-relaxed">{s.bio}</p>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Program — day-by-day schedule, open by default while upcoming */}
                  {"program" in activity && activity.program && (
                    <details
                      open={"upcoming" in activity && !!activity.upcoming}
                      className="group/program border-t border-white/[0.06]"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-5 lg:px-8 text-sm font-semibold uppercase tracking-widest text-blue-400 hover:text-blue-300 [&::-webkit-details-marker]:hidden">
                        <span className="flex items-center gap-2">
                          <Clock size={14} />
                          Program
                        </span>
                        <ChevronDown size={18} className="transition-transform group-open/program:rotate-180" />
                      </summary>
                      <div className={`grid grid-cols-1 gap-4 px-6 pb-6 lg:px-8 lg:pb-8 ${PROGRAM_COLS[activity.program.length] ?? "lg:grid-cols-3"}`}>
                        {activity.program.map((day) => (
                          <div key={day.day} className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-4">
                            <p className="font-bold text-white">{day.day}</p>
                            <p className="text-sm text-gray-400 leading-snug">{day.title}</p>
                            <p className="text-xs text-blue-400 mt-1 mb-3">{day.speaker}</p>
                            <ul className="space-y-2 text-sm">
                              {day.items.map((item) => (
                                <li key={item.time} className="flex gap-3">
                                  <span className="w-[5.75rem] shrink-0 tabular-nums text-gray-500">{item.time}</span>
                                  <span className={"minor" in item && item.minor ? "text-gray-500" : "text-gray-300"}>
                                    {item.label}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </details>
                  )}

                  {/* Photo Gallery — below 2-col grid */}
                  {activity.images.length > 0 && (
                    <div className="border-t border-white/[0.06] p-4">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {activity.images.map((img, i) => (
                          <button
                            key={i}
                            onClick={() => openLightbox(allImages, i)}
                            className="aspect-video rounded-xl overflow-hidden bg-white/[0.02] cursor-zoom-in group"
                          >
                            <img
                              src={img}
                              alt={`${activity.title} - Photo ${i + 1}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Lightbox Modal ────────────────────────────── */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X size={24} />
          </button>

          {/* Counter */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 text-sm text-gray-400 font-medium">
            {lightbox.index + 1} / {lightbox.images.length}
          </div>

          {/* Prev button */}
          {lightbox.images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ChevronLeft size={28} />
            </button>
          )}

          {/* Image */}
          <div
            className="max-w-[90vw] max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.images[lightbox.index]}
              alt={`Photo ${lightbox.index + 1}`}
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
          </div>

          {/* Next button */}
          {lightbox.images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ChevronRight size={28} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
