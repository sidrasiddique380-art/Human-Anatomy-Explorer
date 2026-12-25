/* ==========================================================================
   organs-data.js
   Single source of truth for every organ shown on the site.
   Each entry powers: the Organs Gallery cards, the AR Viewer page,
   the hotspot popups, and the info sidebar.
   ========================================================================== */

const ORGANS = {

  brain: {
    id: "brain",
    name: "Brain",
    system: "Nervous System",
    shortDesc: "The command center that controls thought, memory, and movement.",
    icon: "🧠",
    color: "#F2A6B5",
    sidebar: {
      function: "Processes sensory information, controls voluntary and involuntary actions, and is the seat of memory, emotion, and thought.",
      location: "Protected within the cranial cavity of the skull.",
      size: "About 1.3–1.4 kg, roughly the size of two clenched fists.",
      parts: ["Cerebrum", "Cerebellum", "Brain Stem", "Left Hemisphere", "Right Hemisphere"],
      diseases: ["Alzheimer's disease", "Epilepsy", "Stroke", "Migraine"],
      fact: "The brain uses about 20% of the body's total energy despite being only 2% of body weight.",
      importance: "Every thought, movement, and heartbeat is coordinated by signals sent from the brain."
    },
    tags: [
      { id: "cerebrum", title: "Cerebrum", pos: { x: 0, y: 0.55, z: 0.4 }, icon: "🧩",
        text: "The largest part of the brain, divided into two hemispheres. It handles reasoning, language, and voluntary movement." },
      { id: "cerebellum", title: "Cerebellum", pos: { x: 0, y: -0.15, z: -0.75 }, icon: "⚖️",
        text: "Sits below the cerebrum and coordinates balance, posture, and fine motor control." },
      { id: "brainstem", title: "Brain Stem", pos: { x: 0, y: -0.65, z: -0.1 }, icon: "🔌",
        text: "Connects the brain to the spinal cord and controls automatic functions like breathing and heart rate." },
      { id: "left-hemisphere", title: "Left Hemisphere", pos: { x: -0.6, y: 0.2, z: 0.1 }, icon: "🔢",
        text: "Generally associated with logic, language, and analytical thinking." },
      { id: "right-hemisphere", title: "Right Hemisphere", pos: { x: 0.6, y: 0.2, z: 0.1 }, icon: "🎨",
        text: "Generally associated with creativity, spatial awareness, and pattern recognition." }
    ]
  },

  heart: {
    id: "heart",
    name: "Heart",
    system: "Circulatory System",
    shortDesc: "A muscular pump that sends blood through the entire body.",
    icon: "❤️",
    color: "#E4536B",
    sidebar: {
      function: "Pumps oxygen-rich blood to the body and deoxygenated blood to the lungs.",
      location: "Center of the chest, slightly to the left, between the lungs.",
      size: "About the size of a closed fist, roughly 300 grams.",
      parts: ["Left Atrium", "Right Atrium", "Left Ventricle", "Right Ventricle", "Aorta"],
      diseases: ["Coronary artery disease", "Arrhythmia", "Heart failure", "Hypertension"],
      fact: "The heart beats about 100,000 times a day, pumping nearly 7,500 liters of blood.",
      importance: "Without the heart's constant pumping, oxygen and nutrients could never reach the body's cells."
    },
    tags: [
      { id: "left-atrium", title: "Left Atrium", pos: { x: -0.45, y: 0.55, z: 0.3 }, icon: "🔵",
        text: "Receives oxygen-rich blood from the lungs before passing it to the left ventricle." },
      { id: "right-atrium", title: "Right Atrium", pos: { x: 0.45, y: 0.55, z: 0.3 }, icon: "🔴",
        text: "Receives deoxygenated blood returning from the body through the veins." },
      { id: "left-ventricle", title: "Left Ventricle", pos: { x: -0.35, y: -0.35, z: 0.35 }, icon: "💪",
        text: "The heart's strongest chamber, pumping oxygenated blood out to the entire body." },
      { id: "right-ventricle", title: "Right Ventricle", pos: { x: 0.35, y: -0.35, z: 0.35 }, icon: "🫁",
        text: "Pumps deoxygenated blood to the lungs to pick up fresh oxygen." },
      { id: "aorta", title: "Aorta", pos: { x: 0, y: 0.9, z: 0 }, icon: "➰",
        text: "The largest artery in the body, carrying oxygenated blood away from the heart." }
    ]
  },

  lungs: {
    id: "lungs",
    name: "Lungs",
    system: "Respiratory System",
    shortDesc: "A pair of spongy organs that exchange oxygen and carbon dioxide.",
    icon: "🫁",
    color: "#F2A0A0",
    sidebar: {
      function: "Bring oxygen into the blood and remove carbon dioxide through breathing.",
      location: "Inside the chest cavity, on either side of the heart.",
      size: "Together weigh about 1.3 kg; the right lung is slightly larger.",
      parts: ["Trachea", "Left Lung", "Right Lung", "Bronchi", "Alveoli"],
      diseases: ["Asthma", "Pneumonia", "COPD", "Lung cancer"],
      fact: "Lungs contain about 300 million tiny air sacs called alveoli, with a surface area close to a tennis court.",
      importance: "Every cell in the body depends on the oxygen the lungs deliver into the bloodstream."
    },
    tags: [
      { id: "trachea", title: "Trachea", pos: { x: 0, y: 0.9, z: 0.2 }, icon: "🎺",
        text: "The windpipe that carries air from the throat down into the bronchi." },
      { id: "left-lung", title: "Left Lung", pos: { x: -0.55, y: 0, z: 0.3 }, icon: "🫁",
        text: "Slightly smaller than the right lung to make room for the heart." },
      { id: "right-lung", title: "Right Lung", pos: { x: 0.55, y: 0, z: 0.3 }, icon: "🫁",
        text: "Divided into three lobes and slightly larger than the left lung." },
      { id: "bronchi", title: "Bronchi", pos: { x: 0, y: 0.35, z: 0.35 }, icon: "🌿",
        text: "Two branching tubes that carry air from the trachea into each lung." },
      { id: "alveoli", title: "Alveoli", pos: { x: 0.3, y: -0.4, z: 0.4 }, icon: "🔬",
        text: "Tiny air sacs where oxygen and carbon dioxide are exchanged with the blood." }
    ]
  },

  liver: {
    id: "liver",
    name: "Liver",
    system: "Digestive System",
    shortDesc: "The body's largest internal organ, filtering blood and aiding digestion.",
    icon: "🟤",
    color: "#B5651D",
    sidebar: {
      function: "Filters toxins from the blood, produces bile, and stores energy as glycogen.",
      location: "Upper right side of the abdomen, under the ribs.",
      size: "About 1.5 kg, the largest internal organ in the body.",
      parts: ["Right Lobe", "Left Lobe", "Blood Supply", "Bile Production"],
      diseases: ["Hepatitis", "Cirrhosis", "Fatty liver disease"],
      fact: "The liver can regenerate itself, regrowing to full size even if up to 75% is removed.",
      importance: "Acts as the body's chemical processing plant, keeping the blood clean and balanced."
    },
    tags: [
      { id: "right-lobe", title: "Right Lobe", pos: { x: 0.5, y: 0.1, z: 0.3 }, icon: "🔷",
        text: "The larger of the liver's two main lobes, handling most of its filtering work." },
      { id: "left-lobe", title: "Left Lobe", pos: { x: -0.55, y: -0.05, z: 0.3 }, icon: "🔶",
        text: "The smaller lobe, positioned toward the stomach." },
      { id: "blood-supply", title: "Blood Supply", pos: { x: 0, y: 0.4, z: 0.35 }, icon: "🩸",
        text: "Receives blood from both the hepatic artery and the portal vein for filtering." },
      { id: "bile-production", title: "Bile Production", pos: { x: 0.1, y: -0.4, z: 0.35 }, icon: "🧪",
        text: "Produces bile, a fluid that helps break down fats during digestion." }
    ]
  },

  kidneys: {
    id: "kidneys",
    name: "Kidneys",
    system: "Excretory System",
    shortDesc: "Bean-shaped filters that remove waste and balance fluids.",
    icon: "🫘",
    color: "#8B3A3A",
    sidebar: {
      function: "Filter waste products and excess fluid from the blood to form urine.",
      location: "Lower back, one on each side of the spine.",
      size: "Each kidney is about 11 cm long, roughly the size of a fist.",
      parts: ["Cortex", "Medulla", "Nephron", "Renal Artery"],
      diseases: ["Kidney stones", "Chronic kidney disease", "Nephritis"],
      fact: "Kidneys filter about 180 liters of blood every single day.",
      importance: "They keep the body's fluid, electrolyte, and pH balance stable."
    },
    tags: [
      { id: "cortex", title: "Cortex", pos: { x: -0.35, y: 0.3, z: 0.35 }, icon: "🟠",
        text: "The outer layer of the kidney where blood filtration begins." },
      { id: "medulla", title: "Medulla", pos: { x: 0.35, y: -0.05, z: 0.3 }, icon: "🟤",
        text: "The inner region that fine-tunes urine concentration." },
      { id: "nephron", title: "Nephron", pos: { x: -0.3, y: -0.35, z: 0.35 }, icon: "🧫",
        text: "The microscopic filtering unit; each kidney has about a million of them." },
      { id: "renal-artery", title: "Renal Artery", pos: { x: 0.4, y: 0.35, z: 0.2 }, icon: "🩸",
        text: "Delivers blood from the heart into the kidney for filtering." }
    ]
  },

  stomach: {
    id: "stomach",
    name: "Stomach",
    system: "Digestive System",
    shortDesc: "A muscular sac that breaks down food using acid and enzymes.",
    icon: "🥣",
    color: "#E08A5A",
    sidebar: {
      function: "Breaks down food using gastric acid and enzymes before it moves to the intestines.",
      location: "Upper left side of the abdomen, below the diaphragm.",
      size: "About 25–30 cm long, expanding to hold up to 1.5 liters of food.",
      parts: ["Fundus", "Body", "Pylorus", "Gastric Juices"],
      diseases: ["Gastritis", "Peptic ulcers", "Acid reflux"],
      fact: "The stomach lining replaces itself every few days to avoid digesting itself with its own acid.",
      importance: "The first major stop for chemical digestion of the food we eat."
    },
    tags: [
      { id: "fundus", title: "Fundus", pos: { x: -0.3, y: 0.65, z: 0.3 }, icon: "🔵",
        text: "The rounded upper portion that stores swallowed air and undigested food." },
      { id: "body", title: "Body", pos: { x: 0, y: 0, z: 0.4 }, icon: "⬜",
        text: "The main central region where food mixes with gastric juices." },
      { id: "pylorus", title: "Pylorus", pos: { x: 0.55, y: -0.5, z: 0.2 }, icon: "🚪",
        text: "The lower valve that controls food release into the small intestine." },
      { id: "gastric-juices", title: "Gastric Juices", pos: { x: -0.1, y: -0.1, z: 0.5 }, icon: "🧪",
        text: "A mix of acid and enzymes that breaks down proteins and kills bacteria." }
    ]
  },

  "small-intestine": {
    id: "small-intestine",
    name: "Small Intestine",
    system: "Digestive System",
    shortDesc: "A long coiled tube where most nutrient absorption happens.",
    icon: "🌀",
    color: "#E7B38A",
    sidebar: {
      function: "Absorbs most nutrients and water from digested food into the bloodstream.",
      location: "Coiled within the abdominal cavity, between the stomach and large intestine.",
      size: "About 6–7 meters long when fully stretched out.",
      parts: ["Duodenum", "Jejunum", "Ileum"],
      diseases: ["Celiac disease", "Crohn's disease", "Intestinal obstruction"],
      fact: "Its inner wall is covered in tiny finger-like villi that massively increase surface area for absorption.",
      importance: "Roughly 90% of nutrient absorption happens here."
    },
    tags: [
      { id: "duodenum", title: "Duodenum", pos: { x: -0.5, y: 0.5, z: 0.3 }, icon: "1️⃣",
        text: "The short first section where bile and pancreatic juices mix with food." },
      { id: "jejunum", title: "Jejunum", pos: { x: 0.1, y: 0.1, z: 0.4 }, icon: "2️⃣",
        text: "The middle section, specialized for absorbing sugars and amino acids." },
      { id: "ileum", title: "Ileum", pos: { x: 0.4, y: -0.5, z: 0.3 }, icon: "3️⃣",
        text: "The final and longest section, absorbing vitamin B12 and bile salts." }
    ]
  },

  "large-intestine": {
    id: "large-intestine",
    name: "Large Intestine",
    system: "Digestive System",
    shortDesc: "A wide tube that absorbs water and forms waste for elimination.",
    icon: "⭕",
    color: "#C97B5A",
    sidebar: {
      function: "Absorbs water and salts from indigestible food and stores waste until elimination.",
      location: "Frames the small intestine along the abdomen's outer edge.",
      size: "About 1.5 meters long, shorter but wider than the small intestine.",
      parts: ["Colon", "Rectum", "Appendix"],
      diseases: ["Colitis", "Diverticulitis", "Colorectal cancer"],
      fact: "Trillions of beneficial bacteria live in the large intestine, aiding digestion and immunity.",
      importance: "The final stage of digestion, turning leftover waste into stool for removal."
    },
    tags: [
      { id: "colon", title: "Colon", pos: { x: 0, y: 0.55, z: 0.35 }, icon: "🟫",
        text: "The longest part of the large intestine, absorbing water from waste material." },
      { id: "rectum", title: "Rectum", pos: { x: 0, y: -0.6, z: 0.2 }, icon: "🔻",
        text: "Stores formed stool until it is ready to be eliminated." },
      { id: "appendix", title: "Appendix", pos: { x: 0.55, y: 0.15, z: 0.3 }, icon: "🔹",
        text: "A small pouch attached to the colon, thought to support gut immune health." }
    ]
  },

  pancreas: {
    id: "pancreas",
    name: "Pancreas",
    system: "Digestive & Endocrine System",
    shortDesc: "A gland that regulates blood sugar and aids digestion.",
    icon: "🍠",
    color: "#D9A441",
    sidebar: {
      function: "Produces insulin to regulate blood sugar and digestive enzymes for the small intestine.",
      location: "Behind the stomach, deep in the upper abdomen.",
      size: "About 15 cm long, shaped like a flattened pear.",
      parts: ["Head", "Body", "Tail", "Insulin Production"],
      diseases: ["Diabetes", "Pancreatitis", "Pancreatic cancer"],
      fact: "The pancreas produces about 1.5 liters of digestive juice every day.",
      importance: "Keeps blood sugar balanced and helps digest fats, proteins, and carbohydrates."
    },
    tags: [
      { id: "head", title: "Head", pos: { x: -0.6, y: 0.1, z: 0.3 }, icon: "⬤",
        text: "The widest part, nestled against the curve of the duodenum." },
      { id: "body", title: "Body", pos: { x: 0, y: 0, z: 0.35 }, icon: "▬",
        text: "The middle section, positioned just behind the stomach." },
      { id: "tail", title: "Tail", pos: { x: 0.6, y: -0.1, z: 0.25 }, icon: "▲",
        text: "The narrow end that extends toward the spleen." },
      { id: "insulin-production", title: "Insulin Production", pos: { x: 0.1, y: 0.4, z: 0.3 }, icon: "💉",
        text: "Specialized cells here release insulin to keep blood sugar levels stable." }
    ]
  },

  skeleton: {
    id: "skeleton",
    name: "Skeleton",
    system: "Skeletal System",
    shortDesc: "The bony framework that supports and protects the entire body.",
    icon: "🦴",
    color: "#EDE6D6",
    sidebar: {
      function: "Provides structural support, protects internal organs, and enables movement.",
      location: "Forms the internal framework of the whole body.",
      size: "206 bones in a fully grown adult skeleton.",
      parts: ["Skull", "Rib Cage", "Spine", "Pelvis", "Femur"],
      diseases: ["Osteoporosis", "Arthritis", "Fractures"],
      fact: "Babies are born with about 300 bones, many of which fuse together by adulthood.",
      importance: "Without the skeleton, the body would have no shape, support, or protection for organs."
    },
    tags: [
      { id: "skull", title: "Skull", pos: { x: 0, y: 1.1, z: 0.1 }, icon: "💀",
        text: "Protects the brain and forms the structure of the face." },
      { id: "rib-cage", title: "Rib Cage", pos: { x: 0.4, y: 0.4, z: 0.3 }, icon: "🦴",
        text: "Shields the heart and lungs while flexing to allow breathing." },
      { id: "spine", title: "Spine", pos: { x: 0, y: 0.1, z: -0.3 }, icon: "〰️",
        text: "A chain of vertebrae that supports posture and protects the spinal cord." },
      { id: "pelvis", title: "Pelvis", pos: { x: 0, y: -0.5, z: 0.1 }, icon: "🔺",
        text: "Connects the spine to the legs and supports the body's weight when standing." },
      { id: "femur", title: "Femur", pos: { x: 0.25, y: -1.1, z: 0.1 }, icon: "🦵",
        text: "The longest and strongest bone in the body, connecting hip to knee." }
    ]
  }
};

// Ordered list, used for gallery layout and Previous/Next navigation
const ORGAN_ORDER = [
  "brain", "heart", "lungs", "liver", "kidneys",
  "stomach", "small-intestine", "large-intestine", "pancreas", "skeleton"
];
