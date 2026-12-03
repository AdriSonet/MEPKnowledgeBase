// Translations of the deck, one file per section. Rows are [English, castellano, català];
// the key is the English text exactly as written in the section (or with every number replaced by #).
import common from './common.js';
import s0_intro from './s0-intro.js';
import s1_air from './s1-air.js';
import s2_moves from './s2-moves.js';
import s3_ahu from './s3-ahu.js';
import s4_extra from './s4-extra.js';
import s4_plant from './s4-plant.js';
import s5_systems from './s5-systems.js';
import s6_design from './s6-design.js';
import s7_fooled from './s7-fooled.js';

export default [...common, ...s0_intro, ...s1_air, ...s2_moves, ...s3_ahu, ...s4_extra, ...s4_plant, ...s5_systems, ...s6_design, ...s7_fooled];
