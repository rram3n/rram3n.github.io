export const siteConfig = {
  name: "Ryman Wong",
  title: "Graduate Student Researcher @ RoMeLa",
  description: "Portfolio website of Ryman Wong",
  accentColor: "#1d4ed8",
  resume: "/resume.pdf",
  social: {
    email: "ryman.wong.eng@gmail.com",
    linkedin: "https://www.linkedin.com/in/ryman-to-wong/",
    github: "https://github.com/rram3n",
  },
  aboutMe:
    "I'm a master's student in Mechanical Engineering at UCLA, focusing on design, robotics and manufacturing. Before that, I studied Mechatronics Engineering at the University of Manchester, which is where I learned to work across the electrical, mechanical and control sides of a system. I'm currently a researcher at RoMeLa (Robotics and Mechanisms Laboratory), working on humanoid robots and robotic hands.",
  skills: [
    "SolidWorks",
    "FEA",
    "Altium Designer",
    "ESP32",
    "Embedded C/C++",
    "MATLAB",
    "Python",
    "ROS2",
    "MuJoCo",
    "Control Systems",
  ],
  experience: [
    {
      company: "RoMeLa (Robotics & Mechanisms Laboratory), UCLA",
      title: "Graduate Student Researcher",
      dateRange: "Sep 2025 - Present",
      bullets: [
        "Designed a 2RSS-1U parallel-linkage ankle and foot plate for a mid-scale humanoid robot in SolidWorks",
        "Redesigned ARTEMIS & COSMO's emergency stop PCB and mount for a new robot mid-scale humanoid, from schematic through Altium layout, fabrication and bench testing",
        "Developed a 4-layer 4x4 Hall-effect tactile sensor PCB and ESP32 firmware for fingertip force sensing on a robotic hand",
      ],
    },
    {
      company: "University of Manchester, Dept. of Electrical & Electronic Engineering",
      title: "Research Intern",
      dateRange: "Summer 2024",
      bullets: [
        "Developed a ROS2 radiation source-seeking mobile robot",
        "Used SLAM for mapping and navigation in Gazebo simulation",
      ],
    },
    {
      company: "ASTRI (Hong Kong Applied Science and Technology Research Institute)",
      title: "Electronics Design Intern",
      dateRange: "Summer 2023",
      bullets: [
        "Designed mixed-signal PCBs with the IC design team",
        "Performed hands-on wafer probing and testing",
      ],
    },
  ],
  projectCategories: [
    { slug: "romela", label: "RoMeLa", title: "RoMeLa Projects" },
    { slug: "coursework", label: "Coursework", title: "Coursework Projects" },
  ],
  projects: [
    {
      name: "Tactile Fingertip Sensor for a Robotic Hand",
      category: "romela",
      featured: true,
      description:
        "4-layer PCB with a 4x4 array of Allegro A31301 3D Hall-effect sensors that track a magnet embedded in a soft elastomer to sense fingertip contact. Designed in Altium, fabricated with SMT assembly at JLCPCB, and read over I2C by ESP32 firmware (PlatformIO) with an OLED menu. Next step is converting field data into force estimates for real-time grasp control.",
      link: "https://github.com/rram3n/A31301_Tactile_Sensor",
      skills: ["Altium Designer", "ESP32", "C++", "I2C", "PlatformIO"],
    },
    {
      name: "Humanoid Robot Ankle Mechanism",
      category: "romela",
      featured: false,
      description:
        "2RSS-1U parallel-linkage ankle for a mid-scale humanoid, using ball-joint rod ends, with a foot plate that interfaces to the tibia. Resolved DOF issues, geometric collision constraints and mate configuration in the full SolidWorks assembly.",
      link: "",
      skills: ["SolidWorks", "Mechanism Design", "Kinematics"],
    },
    {
      name: "SCARA Halftone Drawing Robot",
      category: "coursework",
      date: "2026-06",
      featured: true,
      description:
        "2R SCARA arm with Dynamixel MX-28 motors that draws halftone images using task-space PID and Jacobian-transpose torque mapping. Switched from continuous paths to settle-and-stamp, compensated arm droop in software and controlled pen force through motor load feedback. Reached 0.476 mm mean placement error over 422 dots and cut draw time from 24 to 15 minutes.",
      link: "https://github.com/rram3n/MAE263C_Final",
      skills: ["MATLAB", "Control Systems", "Dynamixel", "Image Processing"],
    },
    {
      name: "Underwater Soft Robotic Manipulator Under Gust Disturbances",
      category: "coursework",
      date: "2025-12",
      featured: false,
      description:
        "Planar discrete elastic rod model of a silicone/TPU soft arm mounted on a submarine, solved with implicit Euler and Newton-Raphson. A PID controller on the base keeps the tip on target under resistive-force and quadratic drag plus Gaussian gust disturbances. Studied gust direction and amplitude (0 to 10 m/s); steady-state tip error stayed within 0.016 m.",
      link: "https://github.com/rram3n/MAE-263F-Mechanics-of-Flexible-Structures-Soft-Robots",
      skills: ["Python", "Discrete Elastic Rods", "Soft Robotics", "PID Control", "Hydrodynamics"],
    },
    {
      name: "Monocular 6D Pose Estimation for Robotic Grasping",
      category: "coursework",
      date: "2025-05",
      featured: true,
      description:
        "Final-year undergrad project benchmarking CASAPose against YOLOv5-6D for single-camera 6D object pose estimation, integrated into a position-based visual servoing (PBVS) grasping pipeline.",
      link: "https://github.com/rram3n/uom_yr3_project_pose_estimate",
      skills: ["Python", "Computer Vision", "Deep Learning", "Visual Servoing"],
    },
    {
      name: "Flipper Locomotor Gait Control",
      category: "coursework",
      date: "2026-06",
      featured: false,
      description:
        "Gait design and control for a planar swimmer with one head link and nine tail links. Found the shape-rate optimal gait through frequency-domain optimization, then designed a nonlinear output regulator with an embedded oscillator that holds two stable limit cycles for the power-optimal and shape-optimal gaits. Added sensory feedback from the tail to the oscillator so the swimmer switches gaits after striking the walls of a narrow passage.",
      link: "https://github.com/rram3n/MAE279-Coursework",
      skills: ["MATLAB", "Nonlinear Control", "Output Regulation", "LQR", "Bio-inspired Locomotion"],
    },
    {
      name: "Resonant Piston MEMS Micromirror",
      category: "coursework",
      date: "2026-03",
      featured: false,
      description:
        "Group project (MAE 294A): flexure-based silicon micromirror that moves only in piston, driven at resonance by parallel-plate electrostatics. Picked a four-blade symmetric topology from the FACT chart, built stiffness and mass matrices in MATLAB and swept blade length, thickness and gap to maximize the piston frequency with all other modes at least 10x higher. Reached 24.5 kHz with a 10.27 frequency ratio, validated within 0.5% by SolidWorks modal FEA.",
      link: "https://github.com/rram3n/MAE294-Coursework",
      skills: ["MATLAB", "SolidWorks FEA", "Compliant Mechanisms", "MEMS"],
    },
  ],
  education: [
    {
      school: "University of California, Los Angeles (UCLA)",
      degree: "M.S. Mechanical Engineering (Thesis Track)",
      dateRange: "2025 - Present",
      achievements: [
        "GPA: 3.79/4.00",
        "Research in humanoid robots and robotic hands at RoMeLa",
        "Coursework: robot dynamics and control, bionic systems, biological oscillations",
      ],
    },
    {
      school: "The University of Manchester",
      degree: "BEng Mechatronic Engineering",
      dateRange: "2022 - 2025",
      achievements: [
        "GPA: First Class Honours (3.99/4.00)",
        "Awarded the 2nd best overall performance in the year group of rhte 2022/23 Academic Year",
        "Final-year project: monocular 6D pose estimation for robotic grasping",
        "Elected Student Representative, Dept. of Electrical & Electronic Engineering for all 3 years",
        "PASS Leader mentoring first-year students",
      ],
    },
  ],
};
