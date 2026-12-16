const ANATOMY_ALIASES = {
  heart: ['cardiac'],
  brain: ['head', 'cerebrum'],
  lungs: ['lung'],
  esophagus: ['oesophagus', 'food pipe', 'throat'],
  liver: ['hepatic anatomy'],
  kidneys: ['kidney'],
  stomach: ['gastric anatomy'],
  intestines: ['intestine', 'bowel', 'bowels', 'colon', 'small intestine', 'large intestine', 'appendix', 'rectum'],
  pancreas: ['gallbladder', 'gall bladder', 'duodenum'],
  urinary_system: ['bladder', 'ureter', 'ureters', 'urethra'],
  thyroid: ['thyroid gland', 'parathyroid', 'parathyroid glands'],
  eyes: ['eye', 'eyeball', 'eyeballs'],
  ears: ['ear', 'inner ear', 'middle ear', 'outer ear', 'eardrum'],
  paranasal_sinuses: ['sinus', 'sinuses', 'paranasal sinus'],
  spine: ['backbone', 'vertebra', 'vertebrae', 'vertebral column', 'spinal column'],
  knee: ['knees', 'knee joint', 'knee joints', 'kneecap', 'kneecaps', 'patella'],
  shoulder: ['shoulders', 'shoulder joint', 'shoulder joints', 'rotator cuff'],
  hip: ['hips', 'hip joint', 'hip joints'],
  elbow: ['elbows', 'elbow joint', 'elbow joints'],
  hand: ['hands', 'wrist', 'wrists', 'finger', 'fingers', 'thumb', 'thumbs', 'palm', 'palms'],
  foot: ['feet', 'ankle', 'ankles', 'toe', 'toes'],
  skin_layers: ['skin', 'skin layer', 'epidermis', 'dermis'],
  skull_tmj: ['skull', 'jaw', 'jaw joint', 'tmj'],
  teeth_32: ['tooth', 'teeth', 'dentition'],
  thoracic_cage: ['rib', 'ribs', 'rib cage', 'ribcage', 'sternum'],
  thymus: ['thymus gland'],
  adrenal_glands: ['adrenal', 'adrenals', 'adrenal gland'],
  pituitary_gland: ['pituitary'],
  reproductive_male: ['male reproductive system', 'prostate', 'testis', 'testes', 'testicles'],
  reproductive_female: ['female reproductive system', 'uterus', 'ovary', 'ovaries', 'fallopian tubes', 'cervix'],
  salivary_glands: ['salivary gland', 'parotid gland'],
  arterial_system: ['artery', 'arteries', 'aorta'],
  venous_system: ['venous tree'],
  muscular_system: ['arm', 'arms', 'upper limb', 'upper limbs', 'leg', 'legs', 'lower limb', 'lower limbs',
    'calf', 'calves', 'calf muscle', 'thigh', 'thighs', 'hamstring', 'hamstrings', 'quadriceps'],
  lymphatic_system: ['lymph nodes', 'lymph node'],
  blood_cells: ['blood cell', 'red blood cells', 'white blood cells', 'platelets'],
  peripheral_nerves: ['peripheral nerve', 'peripheral nervous system'],
  alveolar_unit: ['alveolus', 'alveoli'],
  nephron_unit: ['nephron', 'nephrons'],
  human_female: ['female body', 'female anatomy'],
  pelvis: ['pelvic bones', 'pelvic girdle'],
};

function anatomyCommandQuery(text) {
  return text.toLowerCase().trim().replace(/[.!?]+$/, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ')
    .replace(/^(?:please )?(?:show(?: me)?|view|open) +/, '')
    .replace(/^(?:the )?(?:(?:3d )?model of )?(?:the )?(?:left |right |both )?/, '')
    .replace(/ (?:3d )?model$/, '');
}

function matchAnatomyCommand(text, organs) {
  const query = anatomyCommandQuery(text);
  return Object.keys(organs).find(key => key.replace(/_/g, ' ') === query)
    ?? Object.keys(organs).find(key => ANATOMY_ALIASES[key]?.includes(query));
}

function revealOrganCommand(model, body, camera, moveCamera) {
  const bounds = new THREE.Box3().setFromObject(model);
  camera.updateMatrixWorld(true);
  const projected = bounds.getCenter(new THREE.Vector3()).project(camera);
  if (Math.abs(projected.x) < 0.9 && Math.abs(projected.y) < 0.8 && Math.abs(projected.z) < 1) return;

  // The default desktop view can put the callout entirely offscreen in portrait.
  // Fit the body and callout together using their current positions and sizes.
  if (body) bounds.union(new THREE.Box3().setFromObject(body));
  const center = bounds.getCenter(new THREE.Vector3());
  const size = bounds.getSize(new THREE.Vector3());
  const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const fitWidth = size.x / (2 * tanHalfFov * camera.aspect * 0.88);
  const fitHeight = size.y / (2 * tanHalfFov * 0.72);
  const distance = Math.max(fitWidth, fitHeight) + size.z / 2;
  moveCamera(center.x, center.y, center.z + distance, center.x, center.y, center.z);
}
