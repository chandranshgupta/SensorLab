# client/vendor

three.js **r164** (0.164.1), MIT (`three/LICENSE`), loaded as ES modules through the import map in `client/index.html` / `client/viewer.html`
and bridged to classic scripts by `client/js/three-boot.js` (`window.THREE`, `window.THREE_ADDONS`).

| File | Source | SHA-256 |
|---|---|---|
| `three/build/three.module.js` | `npm pack three@0.164.1` -> `build/three.module.js` | `a97ec6852978949b7941c070b81292b842473a37549222353fa0a70c18d7285a` |

Addons (copied unchanged from the same package, only the files the client imports): `examples/jsm/` `environments/RoomEnvironment`,
`loaders/{GLTFLoader,RGBELoader}`, `postprocessing/{EffectComposer,MaskPass,OutputPass,Pass,RenderPass,SMAAPass,ShaderPass,UnrealBloomPass}`,
`shaders/{CopyShader,LuminosityHighPassShader,OutputShader,SMAAShader}`, `utils/BufferGeometryUtils`.

Why r164: physical light units, `colorSpace` handling, soft shadows and the post-processing stack the workbench scene needs.
Update procedure: `npm pack three@<version>` in a scratch folder, copy the same files, update the hash above, run `node --test tests/*.test.js`.
