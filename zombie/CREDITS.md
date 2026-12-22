# Last Night in Amsterdam · Chapters 01–05

This list covers the assets used in the game and how they were adapted. Unless otherwise noted, paths are relative to the published game’s `dilim/` folder. Source archives and raw FBX files are excluded from the build.

The battery case, first-aid case, flower buckets, candles, paper boats, organ controls, clock counterweights, flares and distant crowd below the belfry are original procedural models. The organ notes are synthesized with Web Audio.

## The Bell Tower · Zuiderkerk / Last Night · De Waag

The church interior, stained glass, organ, clock, bronze bell, rescue helicopter and landing markers are original procedural geometry and artwork. The helicopter sound is synthesized with Web Audio. Both chapters reuse the city, character rigs, animation clips, ambientCG materials, sound recordings and weapon models credited below. No new third-party assets were added for these chapters.

## The First Hour · Nieuwmarkt

The market barrier, shelter entrance, fish cart, crowbar prop and radio are original procedural models. The emergency signal is synthesized with Web Audio. The market sequence reuses the vehicles, barricade, character rigs, textures and animations credited below.

## The Canal · Kloveniersburgwal

The ambulance, police launch, shotgun pickup, gangplank, gulls, roof walkways, cabin fittings and mooring lines are original procedural models. Deck resonance and gull calls use Web Audio synthesis. The crossing reuses the houseboats, materials, character rigs, animations, bell and footstep recordings credited below.

## Escape along Groenburgwal

The original geometry for the M4 case, crane markings, boat horn and switch, knitted caps and the synthesized Web Audio horn are released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The rifle on the case uses the weapon meshes from the first-person model credited below. The additional clothing and face variations are material tints on the credited character models.

## Staalstraat improvements

- New arches, doors, steps, railings and plasterwork for `kade/houses.glb`, `kade/quay.glb` and `kade/stores.glb`, plus painted wood and plaster textures, hair cards, muzzle effects and cartridge models, were created for this project. These original contributions are available under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The underlying models retain the licenses listed below.
- Racing wings were removed from the three CC BY vehicles in `kade/motors.glb`. The bumpers, wheels and fenders were adapted for everyday use, and the Mercedes trunk lid was completed. The table below lists the artists, sources and licenses.
- The sinking boat, oar, police barricades, traffic cones and painted shopfront details in `kade/waterfront.glb` were created for this project and released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
- The comparison screenshots in `temas-kareler/`, `kose-kareler/` and `tur-kareler/` use matching in-game camera positions. Web Audio generates the radio static.

## Exploring the district

The Staalstraat story map uses the quay and pharmacy models listed below throughout the district. The original geometry in the following three files is available under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The models match the scale of the game map. Brick, stone, painted wood and metal surfaces use the ambientCG textures listed below.

| Model | Contents | Blender source |
| --- | --- | --- |
| `kade/life.glb` | Open casements, curtains, broken glass, washing lines, café furniture, luggage, market stalls and scattered produce | [life.py](https://github.com/ydlgr/zombie-amsterdam/blob/main/scripts/kade/life.py) |
| `kade/landmarks.glb` | Facades of De Waag, Zuiderkerk and the bell tower, arches, clocks, bell and roof ornaments | [landmarks.py](https://github.com/ydlgr/zombie-amsterdam/blob/main/scripts/kade/landmarks.py) |
| `kade/waterfront.glb` | Bridge railings, life buoy, mooring bollard, bike rack, planter, awning, storefront, loaves, clocks, candles, locks and fish | [waterfront.py](https://github.com/ydlgr/zombie-amsterdam/blob/main/scripts/kade/waterfront.py) |

The `sokaklar/once*.jpg` screenshots come from source revision aa914b9 and `sokaklar/sonra*.jpg` from the district update. Both sets were captured with the HUD hidden. See [neighbourhood.mjs](https://github.com/ydlgr/zombie-amsterdam/blob/main/tests/neighbourhood.mjs) for camera and game settings.

## Two street corners

The models and effects in this update are in `kade/`. The table lists the creators, original works and modifications for [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) models. It also identifies [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) sources.

| File | Work and artist | License and changes |
| --- | --- | --- |
| `motors.glb` | [Mercedes 190E EVO 1982](https://sketchfab.com/3d-models/mercedes-190e-evo-1982-3d-model-free-15e5576f4b724f2db357165caed3492b) · Betier Models | CC BY 4.0 · Separated the door and added an interior panel and license plate. |
| `motors.glb` | [Peugeot 206](https://sketchfab.com/3d-models/peugeot-206-dc25a117378545e7a804c8594aa86938) · Alvier | CC BY 4.0 · Civilian version and patrol car with Dutch police stripes and a rotating blue light. |
| `motors.glb` | [E92 Barnfind](https://sketchfab.com/3d-models/e92-barnfind-550c4113c2a34b0693e9ee6e7773d840) · Tushar Singh | CC BY 4.0 · Scorched body, missing windows and an engine fire. |
| `motors.glb` | [Ford Fiesta WRC](https://sketchfab.com/3d-models/ford-fiesta-wrc-8b3f0c6876c74c0480ca04e698582db3) · kevin | CC BY 4.0 · Broken window and car alarm. |
| `quay.glb`, `elm-*.webp` | [High Detail Elm Tree Collection](https://sketchfab.com/3d-models/high-detail-elm-tree-collection-0fee36ee370244688c91ab430f87b039) · Jagobo | CC BY 4.0 · Two elms and one distant variant. Adjusted autumn textures, scale and leaf density. |
| `lamp.glb` | Poly Haven · [Street Lamp 01](https://polyhaven.com/a/street_lamp_01) | CC0 · Adjusted glass, bulb and ambient light. [Archive](https://github.com/standardagents/jevpilot/tree/e1beeb13b9a928fb76f167f86af584f4ce9cf180/public/models/street_lamp_01) |
| `covered_car_1k.glb` | Poly Haven · MP · [Covered Car](https://polyhaven.com/a/covered_car) | CC0 · Converted to GLB and WebP. [Archive](https://github.com/rawprogress/fable-cities/tree/aea8b1035030952555395de0c1de14ba693a1427/public/assets/shared/models/covered_car) |
| `pbr_barrel_stove.glb` | Poly Haven · MP · [Barrel Stove](https://polyhaven.com/a/barrel_stove) | CC0 · Adjusted scale, compression and flame placement. [Archive](https://github.com/muhammetarbag/zombie-apocalypse/blob/cf93cbf882b37e06cd0595a776587dd6eaeb0ec0/assets/models/pbr/pbr_barrel_stove.glb) |
| `Flame02_16x4.webp`, `SmallFlame01_16x4.webp`, `WispySmoke01_8x8.webp` | Unity Labs Paris · Thomas Iché · [Free VFX Image Sequences and Flipbooks](https://unity.com/blog/engine-platform/free-vfx-image-sequences-flipbooks) | CC0 · Frame blending, edge smoothing and WebP compression. [Flames and smoke](https://github.com/g0ddest/renethack/tree/9bde1b91693183640c6c5fecf904df451240a2c8/client/godot/art/cc0/unity-labs/flipbooks) · [Small flame](https://github.com/ezEngine/content/tree/f10af7be5d67f070f15879d0b6cf4dd3e2b3bcb0/ParticleFX/Unity) |
| `houses.glb`, `stores.glb`, bicycle, fallen leaves and houseboat in `quay.glb` | Created in Blender for Last Night in Amsterdam. Source models are in `scripts/kade/`. | Original model geometry is CC0. Elms and vehicles retain the CC BY 4.0 licenses above. |

The unbranded car bodies, wheels and intermediate elm files come from the [DeniSpasovski/mini-games model archive](https://github.com/DeniSpasovski/mini-games/blob/63427ac1f2d5c6db087af377c12a18feedb4530f/public/models/CREDITS.md). Body, glass and wheel materials were rebuilt. Cars were assembled in Blender with license plates and local details, then compressed with Meshopt. Color, normal and roughness maps use the game’s [ambientCG](https://ambientcg.com/) CC0 materials. See below for the original weapon, character and audio licenses.

## Characters

- `cast.glb` uses [Male City Zombie](https://opengameart.org/content/male-city-zombie-ready-for-use-in-game-engines) by Rikindle3D and its bundled animations. The [OpenGameArt archive copy](https://github.com/zuujis-cc0/opengameart-3d-art-15/tree/dd159f9783815a3fb1e47758ba2ef7db91f08a1d) lists the model as CC0. The rig comes from the [Dead Streets](https://github.com/apoorvsingh090/dead-streets/tree/13e612328ed3154a3233aad45fd1ee1b27a50623) adaptation. Mixamo animations from the source package were retargeted and embedded in the game. No license to redistribute Adobe animations separately is granted. [Adobe Mixamo FAQ](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html)
- Five characters in the same file are adapted from [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox/tree/0943055db6ec570bcef9f2c8b41c9e5467c808f9) models. © 2020 Microsoft, [MIT](https://github.com/ydlgr/zombie-amsterdam/blob/main/public/licenses/rocketbox.txt). Male Adult 03 is the brute, 06 the runner and 05 Piet. Female Adult 04 is the screamer and 08 Ada. Adjustments include skin weights, bones, animations, height and infected textures.

## Hands, weapons and lighting

- `pistol.glb` uses [FPS pistol animations](https://sketchfab.com/3d-models/fps-pistol-animations-0d7a343dcb6f401197a73c91aee93f6d) by [Cransh](https://sketchfab.com/ccransh), arms by bumstrum and the Springfield XD Mod.2 by raimeiyonke · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Source file](https://github.com/AliGCoder/zombie-alley/tree/7ad83e615d1c48cdee7c54b349aecbddb54ed303). Converted PBR materials, trimmed animations and adapted the grip for the crowbar.
- `pump.glb` uses [FPS Arms remington (shotgun)](https://sketchfab.com/3d-models/fps-arms-remington-shotgun-e68ef617fe8a48cca8610d016ffd5881) by Cransh and the Remington 870 by tris09 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Source file](https://github.com/williamlucacosta/zombie-shooter/tree/3dcb94949d6108dee9ddbba474b28f0ca100b5f1). Adjusted animation speed and placement.
- `bar.glb` uses [Crowbar 01](https://polyhaven.com/a/crowbar_01) and `sky.hdr` uses [Bethnal Green Entrance](https://polyhaven.com/a/bethnal_green_entrance) · Poly Haven [CC0](https://polyhaven.com/license). [Model archive](https://github.com/zuujis-cc0/polyhaven-models-tools-and-equipment/tree/9a50b7d385bd29d967c3c2e8c20a4040e8f10ed0). The HDRI comes from the Zombie Alley archive. The environment map was downscaled. GLB files use Meshopt and WebP.

## Sound recordings

The [Valle Morta sound catalog](https://github.com/Leonxlnx/valle-morta/tree/80da19aa250ad51e692153cdc2d88b59228a7490) provides per-file sources and processing notes for the first 17 files in `sfx/`. The other three recordings were trimmed and converted directly to MP3.

| File | Recording | Artist | Source | License | Processing |
|---|---|---|---|---|---|
| bell_toll.mp3 | Montbell (Bonsho) von Japan | Vurca | https://freesound.org/people/Vurca/sounds/397352/ | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | freesound preview mp3 of sound 397352 @0.25s +12s; mono 44.1 kHz MP3, fade-out, peak normalise |
| blood_splat_1.mp3 | Blood Splat | Vikra9409 | https://freesound.org/people/Vikra9409/sounds/825524/ | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | freesound preview mp3 of sound 825524 @0s +0.8s; mono 44.1 kHz MP3, fade-out, peak normalise |
| dry_fire.mp3 | Equipment clicks III | LFA | https://opengameart.org/content/equipment-clicks-iii | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | clicks.wav @0.85s +0.14s; mono/stereo MP3 convert, peak normalise |
| impact_flesh_1.mp3 | WET SLAP NOISE | MaddieCooper | https://freesound.org/people/MaddieCooper/sounds/811615/ | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | freesound preview mp3 of sound 811615 @0s +0.5s; mono 44.1 kHz MP3, fade-out, peak normalise |
| impact_stone_1.mp3 | 75 CC0 breaking / falling / hit sfx | rubberduck | https://opengameart.org/content/75-cc0-breaking-falling-hit-sfx | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | bfh1_rock_hit_01.ogg @0s +1.0s; mono/stereo MP3 convert, peak normalise |
| pistol_mag_in.mp3 | Handgun Reload Sound Effect | zer0_sol | https://opengameart.org/content/handgun-reload-sound-effect | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | reload.wav @0.56s +0.45s; mono 44.1 kHz MP3, fade-out, peak normalise |
| pistol_mag_out.mp3 | A small pistol's magazine being removed | serøutōnin--deprivəd | https://freesound.org/people/ser%C3%B8ut%C5%8Dnin--depriv%C9%99d/sounds/719243/ | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | freesound preview mp3 of sound 719243 @0s +0.45s; mono 44.1 kHz MP3, fade-out, peak normalise |
| pistol_shot_1.mp3 | The Free Firearm Sound Library (Walther PPQ 9 mm, near) | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | https://opengameart.org/content/the-free-firearm-sound-library | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | X_39P.wav @1.38s +1.8s; mono 44.1 kHz MP3, fade-out, peak normalise |
| shell_drop_1.mp3 | Brass bullet shell casing drop onto concrete, multiple takes | GrayJoy | https://freesound.org/people/GrayJoy/sounds/210102/ | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | freesound preview mp3 of sound 210102 @2.28s +0.8s; mono 44.1 kHz MP3, fade-out, peak normalise |
| step_stone_1.mp3 | Fantozzi's Footsteps (Grass/Sand & Stone) | Fantozzi | https://opengameart.org/content/fantozzis-footsteps-grasssand-stone | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Fantozzi-StoneL1.ogg @0s +0.5s; mono/stereo MP3 convert, peak normalise |
| step_stone_2.mp3 | Fantozzi's Footsteps (Grass/Sand & Stone) | Fantozzi | https://opengameart.org/content/fantozzis-footsteps-grasssand-stone | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Fantozzi-StoneL2.ogg @0s +0.5s; mono/stereo MP3 convert, peak normalise |
| zombie_attack_1.mp3 | 16 Monster Growls | StarNinjas | https://opengameart.org/content/16-monster-growls | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | monster.6.ogg @0s +1.4s; mono/stereo MP3 convert, peak normalise |
| zombie_death_1.mp3 | 16 Monster Growls | StarNinjas | https://opengameart.org/content/16-monster-growls | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | monster.10.ogg @0s +1.3s; mono/stereo MP3 convert, peak normalise |
| zombie_hurt_1.mp3 | 16 Monster Growls | StarNinjas | https://opengameart.org/content/16-monster-growls | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | monster.2.ogg @0s +0.9s; mono/stereo MP3 convert, peak normalise |
| zombie_idle_1.mp3 | Zombie moans | Darsycho | https://opengameart.org/content/zombie-moans | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | moans.ogg @0s +3.5s; mono/stereo MP3 convert, peak normalise |
| zombie_idle_3.mp3 | Zombie noises and moans | ianzazz | https://opengameart.org/content/zombie-noises-and-moans | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | zombienoise1.ogg @0s +2.2s; mono/stereo MP3 convert, peak normalise |
| zombie_run_1.mp3 | 80 CC0 creature SFX (scream_01) | Chasersgaming | https://opengameart.org/content/80-cc0-creature-sfx | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | scream_01.ogg @0s +0.9s; mono 44.1 kHz MP3, fade-out, peak normalise |
| fire.mp3 | Fireplace Sound Loop | PagDev | [OpenGameArt](https://opengameart.org/content/fireplace-sound-loop) | CC0 | 10 seconds, looped |
| pump.mp3 | The Free Firearm Sound Library · Mossberg | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | [Archive](https://github.com/buddingmonkey/FreeFirearmsSFXLibrary) | CC0 | N_26P.wav, 1.58 seconds starting at 0.77 seconds, mono |
| glass.mp3 | Impact Sounds | Kenney | [Kenney](https://kenney.nl/assets/impact-sounds) · [Mirror](https://github.com/cktang88/3d-fps/tree/d39095ef186bbda391dc28b683a1ceca6662b204) | CC0 | Breaking glass, MP3 |

[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). License checks used the artist and license metadata embedded in the weapon files, license texts from Microsoft and the sound library, and archived asset lists when original pages were unavailable. Some original publication pages could not be verified independently.

## Technology

[Three.js](https://github.com/ydlgr/zombie-amsterdam/blob/main/public/licenses/three.txt) MIT, [Meshoptimizer](https://github.com/ydlgr/zombie-amsterdam/blob/main/public/licenses/meshoptimizer.txt) MIT. Fonts include [Anton](https://github.com/ydlgr/zombie-amsterdam/blob/main/public/licenses/anton.txt), [Oswald](https://github.com/ydlgr/zombie-amsterdam/blob/main/public/licenses/oswald.txt) and [IBM Plex Mono](https://github.com/ydlgr/zombie-amsterdam/blob/main/public/licenses/ibm-plex-mono.txt) · SIL OFL 1.1.

## Survival · `his/`

### Locksmith corner

ambientCG · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Each file stem takes the suffixes `_Color.webp`, `_NormalGL.webp` and `_Roughness.webp`. The original 1K JPG maps were converted to WebP. Color maps use sRGB. Normal and roughness maps use linear data.

| File stem | Surface | Archive |
|---|---|---|
| [Bricks003](https://ambientcg.com/view?id=Bricks003) | Brick | [CC0 archive](https://github.com/zuujis-cc0/ambientcg-materials-bricks/tree/a5bb36915503b5c6656a1e9131c101b70493b43f) |
| [Bricks006](https://ambientcg.com/view?id=Bricks006) | Brick | [CC0 archive](https://github.com/zuujis-cc0/ambientcg-materials-bricks/tree/a5bb36915503b5c6656a1e9131c101b70493b43f) |
| [PavingStones013](https://ambientcg.com/view?id=PavingStones013) | Clay pavers | [CC0 archive](https://github.com/zuujis-cc0/ambientcg-materials-paving-stones/tree/da62ac0b2a4186f7498a96b3d510bdbad06cb685) |
| [PaintedWood007A](https://ambientcg.com/view?id=PaintedWood007A) | Painted wood | [CC0 archive](https://github.com/zuujis-cc0/ambientcg-materials-painted-wood/tree/79c8dd621f8b222bc7cbdfbba1f6507ed12fa293) |
| [Concrete002](https://ambientcg.com/view?id=Concrete002) | Stone steps and thresholds | [CC0 archive](https://github.com/zuujis-cc0/ambientcg-materials-concrete/tree/d1ceaaa85373c38fa812616db114e285edd8365a) |
| [Metal019](https://ambientcg.com/view?id=Metal019) | Metal | [CC0 archive](https://github.com/zuujis-cc0/ambientcg-materials-metal/tree/0a6eece644b53edf934906e2ad4de31463176fc9) |

### Rifle and hands

`m4a1.glb`, `arms_basecolor.webp`, `arms_normal.webp` · [M4A1](https://sketchfab.com/3d-models/m4a1-40d8ef818c7549a896371cbb1f64fec6) by Firewarden and [Fps arms](https://sketchfab.com/3d-models/fps-arms-9452ce4cddde4110a4fd73e555a8e412) by bumstrum (DJMaesen) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Source and license notice from the [cktang88/3d-fps](https://github.com/cktang88/3d-fps/tree/d39095ef186bbda391dc28b683a1ceca6662b204/public/assets/models/fp) archive. The camera placement, recoil and magazine movement of the re-rigged version were adapted for this game.

### Music and additional recordings

Web Audio synthesizes an original eight-bar loop and a short cue for each kill. Bass, percussion and a distorted melody respond to combat intensity. The music uses no external samples.

The first eight recordings come from the Valle Morta catalog above. Both Mossberg shots had the initial silence trimmed and a fade-out applied.

| File | Recording | Artist | Source | License | Processing |
|---|---|---|---|---|---|
| pistol_shot_2.mp3 | The Free Firearm Sound Library (Walther PPQ 9 mm, near) | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | https://opengameart.org/content/the-free-firearm-sound-library | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | X_39P.wav @6.42s +1.8s, mono 44.1 kHz MP3, fade-out, peak normalise |
| pistol_shot_3.mp3 | The Free Firearm Sound Library (Walther PPQ 9 mm, near) | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | https://opengameart.org/content/the-free-firearm-sound-library | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | X_39P.wav @10.63s +1.8s, mono 44.1 kHz MP3, fade-out, peak normalise |
| rifle_shot_1.mp3 | The Free Firearm Sound Library (AK-47 folder) | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | https://opengameart.org/content/the-free-firearm-sound-library | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | C_28P.wav @3.24s +2.6s, mono/stereo MP3 convert, peak normalise |
| rifle_shot_2.mp3 | The Free Firearm Sound Library (AK-47 folder) | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | https://opengameart.org/content/the-free-firearm-sound-library | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | C_34P.wav @5.155s +3.0s, mono/stereo MP3 convert, peak normalise |
| rifle_shot_3.mp3 | The Free Firearm Sound Library (AK-47 folder) | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | https://opengameart.org/content/the-free-firearm-sound-library | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | C_34P.wav @9.11s +3.0s, mono/stereo MP3 convert, peak normalise |
| rifle_shot_4.mp3 | The Free Firearm Sound Library (AK-47 folder) | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | https://opengameart.org/content/the-free-firearm-sound-library | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | C_36P.wav @0.61s +3.0s, mono/stereo MP3 convert, peak normalise |
| zombie_death_2.mp3 | 16 Monster Growls | StarNinjas | https://opengameart.org/content/16-monster-growls | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | monster.13.ogg @0s +1.2s, mono/stereo MP3 convert, peak normalise |
| zombie_death_3.mp3 | Zombie noises and moans | ianzazz | https://opengameart.org/content/zombie-noises-and-moans | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | zombienoise3.ogg @0s +0.8s, mono/stereo MP3 convert, peak normalise |
| pump1.mp3 | The Free Firearm Sound Library · Mossberg | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | [Mossberg](https://github.com/buddingmonkey/FreeFirearmsSFXLibrary/tree/beb2f4041f3d6740fa0aeaf0e71159bd65a78c1b/Master%20Tracks/Mossberg) | CC0 | N_1.wav, 1.6 s, MP3 |
| pump12.mp3 | The Free Firearm Sound Library · Mossberg | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | [Mossberg](https://github.com/buddingmonkey/FreeFirearmsSFXLibrary/tree/beb2f4041f3d6740fa0aeaf0e71159bd65a78c1b/Master%20Tracks/Mossberg) | CC0 | N_12.wav, 1.6 s, MP3 |

## Story · Staalstraat

Chapter 3 uses the Staalstraat and Survival assets listed above. The quays, drawbridge, crane and scene-specific architecture were built with Three.js. A short burst of radio static introduces the English subtitles.

`bolum3/once*.jpg` and `sonra*.jpg` are in-game screenshots. The `acilis.mp4` and `final.mp4` videos use gameplay footage and the CC0 effects listed above. The four images from `plan0.jpg` through `plan3.jpg` were created for this project with OpenAI image generation. They are concept art and do not represent in-game visuals or performance. The report uses Anton under SIL OFL 1.1.

## Staalstraat district

- The two additional adults in `dilim/buren.glb` are adapted from the [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox/tree/0943055db6ec570bcef9f2c8b41c9e5467c808f9) Male Adult 01 and Female Adult 01 models. © 2020 Microsoft, [MIT](https://github.com/ydlgr/zombie-amsterdam/blob/main/public/licenses/rocketbox.txt). Rig, weights and textures were modified.
- Distant character geometry was simplified using [meshoptimizer](https://github.com/zeux/meshoptimizer). © Arseny Kapoulkine, MIT. See `licenses/meshoptimizer.txt` for the license.
