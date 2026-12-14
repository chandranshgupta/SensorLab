// SensorLab client module: Three.js r164 ko ES module se load karke global `THREE` bana deta hai, taaki hamari classic scripts
// (board-model.js, scene-core.js, host-support.js ...) bina badle chalein. Addons (post-processing, environment, loaders) bhi
// window.THREE_ADDONS par. Yeh module <script type="module"> hai; baaki sab scripts `defer` hain, isliye document order mein iske baad chalti hain.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';

window.THREE = THREE;
window.THREE_ADDONS = { RoomEnvironment, EffectComposer, RenderPass, UnrealBloomPass, OutputPass, ShaderPass, SMAAPass, GLTFLoader, RGBELoader, BufferGeometryUtils };
