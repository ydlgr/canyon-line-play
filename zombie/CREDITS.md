# Son Gece Amsterdam · Staalstraat

Oyunda kullanılan varlıklar ve dönüştürme bilgileri aşağıda. Aksi belirtilmedikçe dosya adları yayımlanan oyunun `dilim/` dizinine göre verildi. Kaynak arşivler ve ham FBX dosyaları dağıtıma dahil edilmedi.

## Staalstraat düzeltmeleri

- `kade/houses.glb`, `kade/quay.glb` ve `kade/stores.glb` için yeni kemer, kapı, basamak, korkuluk ve sıva geometrisi, boyalı ahşap ile sıva renk dokuları, saç şeritleri, namlu ve fişek modelleri projeye özel üretildi. Bu yeni özgün katkılar [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Önceden kullanılan modellerin kendi lisansları aşağıda.
- `kade/motors.glb` içindeki üç CC BY araçtan yarış kanatları çıkarıldı. Tamponlar, tekerlekler ve çamurluklar günlük kullanıma uygun hâle getirildi. Mercedes’in bagaj kapağı tamamlandı. Araçların sanatçıları, kaynak bağlantıları ve lisansları aşağıdaki tabloda.
- `kade/waterfront.glb` içindeki su alan tekne, kürek, polis barikatları, trafik konileri ve boyalı vitrin ayrıntıları bu proje için üretildi. Bu özgün modeller [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
- `temas-kareler/`, `kose-kareler/` ve `tur-kareler/` içindeki görseller, aynı oyun kameralarından alınmış karşılaştırmalı ekran görüntüleri. Telsiz cızırtısı Web Audio ile üretildi.

## Mahalle turu

Staalstraat hikâye haritası, aşağıdaki rıhtım ve eczane modellerini bütün sokaklarda kullanır. Bu turda eklenen iki dosyanın özgün geometrileri [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Modeller oyun haritasının ölçülerine göre tasarlandı. Tuğla, taş, boyalı ahşap ve metal yüzeylerde aşağıda listelenen ambientCG dokuları kullanılır.

| Model | İçerik | Blender kaynağı |
| --- | --- | --- |
| `kade/landmarks.glb` | De Waag, Zuiderkerk ve çan kulesinin dış cepheleri, kemerler, saatler, çan ve çatı süsleri | [landmarks.py](https://github.com/ydlgr/zombie-amsterdam/blob/main/scripts/kade/landmarks.py) |
| `kade/waterfront.glb` | Köprü korkuluğu, can simidi, bağlama babası, bisiklet demiri, çiçeklik, tenteli vitrin, ekmekler, saatler, mumlar, kilitler ve balıklar | [waterfront.py](https://github.com/ydlgr/zombie-amsterdam/blob/main/scripts/kade/waterfront.py) |

`sokaklar/once*.jpg` kareleri aa914b9 kaynak sürümünden, `sokaklar/sonra*.jpg` kareleri mahalle güncellemesinden alındı. İki çekimde de arayüz kapalı. Kamera ve oyun ayarları [neighbourhood.mjs](https://github.com/ydlgr/zombie-amsterdam/blob/main/tests/neighbourhood.mjs) içinde.

## İki köşe

Bu teslimde eklenen model ve efektler `kade/` klasöründe. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) modellerinin sanatçıları, orijinal eserleri ve yapılan değişiklikler aşağıda. [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) kaynaklar ayrıca işaretlendi.

| Dosya | Eser ve sanatçı | Lisans ve uyarlama |
| --- | --- | --- |
| `motors.glb` | [Mercedes 190E EVO 1982](https://sketchfab.com/3d-models/mercedes-190e-evo-1982-3d-model-free-15e5576f4b724f2db357165caed3492b) · Betier Models | CC BY 4.0 · Kapı kesildi, iç panel ve plaka eklendi. |
| `motors.glb` | [Peugeot 206](https://sketchfab.com/3d-models/peugeot-206-dc25a117378545e7a804c8594aa86938) · Alvier | CC BY 4.0 · Sivil araç ve Hollanda polis şeritli, döner mavi ışıklı devriye aracı. |
| `motors.glb` | [E92 Barnfind](https://sketchfab.com/3d-models/e92-barnfind-550c4113c2a34b0693e9ee6e7773d840) · Tushar Singh | CC BY 4.0 · Kararmış kaporta, camları sökülmüş iç mekân ve motor yangını. |
| `motors.glb` | [Ford Fiesta WRC](https://sketchfab.com/3d-models/ford-fiesta-wrc-8b3f0c6876c74c0480ca04e698582db3) · kevin | CC BY 4.0 · Kırık camlı araç ve alarm. |
| `quay.glb`, `elm-*.webp` | [High Detail Elm Tree Collection](https://sketchfab.com/3d-models/high-detail-elm-tree-collection-0fee36ee370244688c91ab430f87b039) · Jagobo | CC BY 4.0 · İki karaağaç ve bir uzak görünüm. Sonbahar dokuları, ölçek ve yaprak yoğunluğu ayarlandı. |
| `lamp.glb` | Poly Haven · [Street Lamp 01](https://polyhaven.com/a/street_lamp_01) | CC0 · Cam, ampul ve çevre ışığı ayarlandı. [Arşiv](https://github.com/standardagents/jevpilot/tree/e1beeb13b9a928fb76f167f86af584f4ce9cf180/public/models/street_lamp_01) |
| `covered_car_1k.glb` | Poly Haven · MP · [Covered Car](https://polyhaven.com/a/covered_car) | CC0 · GLB ve WebP dönüşümü. [Arşiv](https://github.com/rawprogress/fable-cities/tree/aea8b1035030952555395de0c1de14ba693a1427/public/assets/shared/models/covered_car) |
| `pbr_barrel_stove.glb` | Poly Haven · MP · [Barrel Stove](https://polyhaven.com/a/barrel_stove) | CC0 · Ölçek, sıkıştırma ve ateş yerleşimi. [Arşiv](https://github.com/muhammetarbag/zombie-apocalypse/blob/cf93cbf882b37e06cd0595a776587dd6eaeb0ec0/assets/models/pbr/pbr_barrel_stove.glb) |
| `Flame02_16x4.webp`, `SmallFlame01_16x4.webp`, `WispySmoke01_8x8.webp` | Unity Labs Paris · Thomas Iché · [Free VFX Image Sequences and Flipbooks](https://unity.com/blog/engine-platform/free-vfx-image-sequences-flipbooks) | CC0 · Kareler arası geçiş, kenar yumuşatma ve WebP sıkıştırma. [Alev ve duman](https://github.com/g0ddest/renethack/tree/9bde1b91693183640c6c5fecf904df451240a2c8/client/godot/art/cc0/unity-labs/flipbooks) · [Küçük alev](https://github.com/ezEngine/content/tree/f10af7be5d67f070f15879d0b6cf4dd3e2b3bcb0/ParticleFX/Unity) |
| `houses.glb`, `stores.glb`, `quay.glb` içindeki bisiklet, dökülmüş yapraklar ve yüzen ev | Son Gece Amsterdam için Blender'da hazırlandı. Kaynak modeller `scripts/kade/` içinde. | Özgün model geometrileri CC0. Karaağaçlar ve araçlar yukarıdaki CC BY 4.0 lisansını korur. |

Araçların amblemsiz kaporta ve jantları ile karaağaçların ara dosyaları [DeniSpasovski/mini-games model arşivinden](https://github.com/DeniSpasovski/mini-games/blob/63427ac1f2d5c6db087af377c12a18feedb4530f/public/models/CREDITS.md) alındı. Kaporta, cam ve jant malzemeleri yeniden kuruldu. Araçlar Blender'da birleştirildi, plaka ve yerel ayrıntılar eklendi. Geometri Meshopt ile sıkıştırıldı. Renk, normal ve pürüzlülük katmanları için oyundaki [ambientCG](https://ambientcg.com/) CC0 malzemeleri kullanıldı. Önceden kullanılan silah, karakter ve seslerin kendi lisansları aşağıda.

## Karakterler

- `cast.glb` içinde Rikindle3D’nin [Male City Zombie](https://opengameart.org/content/male-city-zombie-ready-for-use-in-game-engines) karakteri ve paketindeki hareketler kullanıldı. [OpenGameArt arşiv kopyası](https://github.com/zuujis-cc0/opengameart-3d-art-15/tree/dd159f9783815a3fb1e47758ba2ef7db91f08a1d) model için CC0 bildiriyor. [Dead Streets](https://github.com/apoorvsingh090/dead-streets/tree/13e612328ed3154a3233aad45fd1ee1b27a50623) uyarlamasının iskeleti kullanıldı. Kaynak paketteki Mixamo hareketleri yeniden hedeflenip oyuna gömüldü. Adobe hareketleri için bağımsız yeniden dağıtım lisansı verilmez. [Adobe Mixamo SSS](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html)
- Aynı dosyadaki beş karakter [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox/tree/0943055db6ec570bcef9f2c8b41c9e5467c808f9) modellerinden uyarlandı. © 2020 Microsoft, [MIT](https://github.com/ydlgr/zombie-amsterdam/blob/main/public/licenses/rocketbox.txt). Male Adult 03 iri enfekte, 06 koşan, 05 Piet. Female Adult 04 çağıran, 08 Ada. Ağırlıklar, kemikler, hareketler, boy ve enfekte dokuları uyarlandı.

## Eller, silahlar ve ışık

- `pistol.glb` için [FPS pistol animations](https://sketchfab.com/3d-models/fps-pistol-animations-0d7a343dcb6f401197a73c91aee93f6d) · [Cransh](https://sketchfab.com/ccransh), kollar bumstrum, Springfield XD Mod.2 raimeiyonke · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Dosya kaynağı](https://github.com/AliGCoder/zombie-alley/tree/7ad83e615d1c48cdee7c54b349aecbddb54ed303). PBR malzeme dönüşümü, animasyon kesimi ve levye tutuşu.
- `pump.glb` için [FPS Arms remington (shotgun)](https://sketchfab.com/3d-models/fps-arms-remington-shotgun-e68ef617fe8a48cca8610d016ffd5881) · Cransh, Remington 870 tris09 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Dosya kaynağı](https://github.com/williamlucacosta/zombie-shooter/tree/3dcb94949d6108dee9ddbba474b28f0ca100b5f1). Animasyon hızı ve yerleşim değiştirildi.
- `bar.glb` için [Crowbar 01](https://polyhaven.com/a/crowbar_01), `sky.hdr` için [Bethnal Green Entrance](https://polyhaven.com/a/bethnal_green_entrance) · Poly Haven [CC0](https://polyhaven.com/license). [Model arşivi](https://github.com/zuujis-cc0/polyhaven-models-tools-and-equipment/tree/9a50b7d385bd29d967c3c2e8c20a4040e8f10ed0), HDRI için Zombie Alley arşivi. Ortam haritası küçültüldü. GLB dosyalarında Meshopt ve WebP kullanıldı.

## Ses kayıtları

`sfx/` klasöründeki ilk 17 dosya için [Valle Morta kayıt kataloğundaki](https://github.com/Leonxlnx/valle-morta/tree/80da19aa250ad51e692153cdc2d88b59228a7490) dosya bazlı kaynak ve işlem bilgileri kullanıldı. Diğer üç kayıt doğrudan kesilip MP3 biçimine çevrildi.

| Dosya | Kayıt | Sanatçı | Kaynak | Lisans | İşlem |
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
| fire.mp3 | Fireplace Sound Loop | PagDev | [OpenGameArt](https://opengameart.org/content/fireplace-sound-loop) | CC0 | 10 saniye, döngü |
| pump.mp3 | The Free Firearm Sound Library · Mossberg | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | [Arşiv](https://github.com/buddingmonkey/FreeFirearmsSFXLibrary) | CC0 | N_26P.wav, 0,77 saniyeden başlayan 1,58 saniye, mono |
| glass.mp3 | Impact Sounds | Kenney | [Kenney](https://kenney.nl/assets/impact-sounds) · [kopya](https://github.com/cktang88/3d-fps/tree/d39095ef186bbda391dc28b683a1ceca6662b204) | CC0 | Cam kırılması, MP3 |

[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Lisans denetiminde silah dosyalarının içine yazılmış sanatçı ve lisans alanları, Microsoft’un ve ses kütüphanesinin lisans metinleri, erişilemeyen özgün sayfalar içinse arşivlerin varlık listeleri kullanıldı. Her özgün yayın sayfası ayrıca doğrulanamadı.

## Altyapı

[Three.js](https://github.com/ydlgr/zombie-amsterdam/blob/main/public/licenses/three.txt) MIT, [Meshoptimizer](https://github.com/ydlgr/zombie-amsterdam/blob/main/public/licenses/meshoptimizer.txt) MIT. Yazı tipleri [Anton](https://github.com/ydlgr/zombie-amsterdam/blob/main/public/licenses/anton.txt), [Oswald](https://github.com/ydlgr/zombie-amsterdam/blob/main/public/licenses/oswald.txt), [IBM Plex Mono](https://github.com/ydlgr/zombie-amsterdam/blob/main/public/licenses/ibm-plex-mono.txt) · SIL OFL 1.1.

## His odası · `his/`

### SLOTENMAKER köşesi

ambientCG · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Her satırın dosya köküne `_Color.webp`, `_NormalGL.webp` ve `_Roughness.webp` eklenir. Arşivdeki 1K JPG haritalar WebP biçimine dönüştürüldü. Renk haritası sRGB, normal ve pürüzlülük haritaları doğrusal veridir.

| Dosya kökü | Yüzey | Arşiv |
|---|---|---|
| [Bricks003](https://ambientcg.com/view?id=Bricks003) | Tuğla | [CC0 arşivi](https://github.com/zuujis-cc0/ambientcg-materials-bricks/tree/a5bb36915503b5c6656a1e9131c101b70493b43f) |
| [Bricks006](https://ambientcg.com/view?id=Bricks006) | Tuğla | [CC0 arşivi](https://github.com/zuujis-cc0/ambientcg-materials-bricks/tree/a5bb36915503b5c6656a1e9131c101b70493b43f) |
| [PavingStones013](https://ambientcg.com/view?id=PavingStones013) | Klinker | [CC0 arşivi](https://github.com/zuujis-cc0/ambientcg-materials-paving-stones/tree/da62ac0b2a4186f7498a96b3d510bdbad06cb685) |
| [PaintedWood007A](https://ambientcg.com/view?id=PaintedWood007A) | Boyalı ahşap | [CC0 arşivi](https://github.com/zuujis-cc0/ambientcg-materials-painted-wood/tree/79c8dd621f8b222bc7cbdfbba1f6507ed12fa293) |
| [Concrete002](https://ambientcg.com/view?id=Concrete002) | Taş basamak ve eşikler | [CC0 arşivi](https://github.com/zuujis-cc0/ambientcg-materials-concrete/tree/d1ceaaa85373c38fa812616db114e285edd8365a) |
| [Metal019](https://ambientcg.com/view?id=Metal019) | Metal | [CC0 arşivi](https://github.com/zuujis-cc0/ambientcg-materials-metal/tree/0a6eece644b53edf934906e2ad4de31463176fc9) |

### Tüfek ve eller

`m4a1.glb`, `arms_basecolor.webp`, `arms_normal.webp` · [M4A1](https://sketchfab.com/3d-models/m4a1-40d8ef818c7549a896371cbb1f64fec6) Firewarden ve [Fps arms](https://sketchfab.com/3d-models/fps-arms-9452ce4cddde4110a4fd73e555a8e412) bumstrum (DJMaesen) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Kaynak ve lisans bildirimi [cktang88/3d-fps](https://github.com/cktang88/3d-fps/tree/d39095ef186bbda391dc28b683a1ceca6662b204/public/assets/models/fp) arşivinden. Arşivdeki yeniden iskeletlendirilmiş sürümün kamera yerleşimi, geri tepmesi ve şarjör hareketi oyuna uyarlandı.

### Müzik ve ek kayıtlar

Sekiz ölçülük özgün döngü ve öldürme vurgusu Web Audio ile sentezlenir. Bas, vurmalılar ve distorsiyonlu melodi çatışma yoğunluğuyla birlikte değişir. Müzikte dış ses örneği kullanılmadı.

İlk sekiz kayıt yukarıdaki Valle Morta kataloğundan. İki Mossberg atışında başlangıç sessizliği kesildi ve bitiş kademeli kısıldı.

| Dosya | Kayıt | Sanatçı | Kaynak | Lisans | İşlem |
|---|---|---|---|---|---|
| pistol_shot_2.mp3 | The Free Firearm Sound Library (Walther PPQ 9 mm, near) | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | https://opengameart.org/content/the-free-firearm-sound-library | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | X_39P.wav @6.42s +1.8s, mono 44.1 kHz MP3, fade-out, peak normalise |
| pistol_shot_3.mp3 | The Free Firearm Sound Library (Walther PPQ 9 mm, near) | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | https://opengameart.org/content/the-free-firearm-sound-library | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | X_39P.wav @10.63s +1.8s, mono 44.1 kHz MP3, fade-out, peak normalise |
| rifle_shot_1.mp3 | The Free Firearm Sound Library (AK-47 folder) | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | https://opengameart.org/content/the-free-firearm-sound-library | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | C_28P.wav @3.24s +2.6s, mono/stereo MP3 convert, peak normalise |
| rifle_shot_2.mp3 | The Free Firearm Sound Library (AK-47 folder) | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | https://opengameart.org/content/the-free-firearm-sound-library | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | C_34P.wav @5.155s +3.0s, mono/stereo MP3 convert, peak normalise |
| rifle_shot_3.mp3 | The Free Firearm Sound Library (AK-47 folder) | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | https://opengameart.org/content/the-free-firearm-sound-library | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | C_34P.wav @9.11s +3.0s, mono/stereo MP3 convert, peak normalise |
| rifle_shot_4.mp3 | The Free Firearm Sound Library (AK-47 folder) | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | https://opengameart.org/content/the-free-firearm-sound-library | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | C_36P.wav @0.61s +3.0s, mono/stereo MP3 convert, peak normalise |
| zombie_death_2.mp3 | 16 Monster Growls | StarNinjas | https://opengameart.org/content/16-monster-growls | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | monster.13.ogg @0s +1.2s, mono/stereo MP3 convert, peak normalise |
| zombie_death_3.mp3 | Zombie noises and moans | ianzazz | https://opengameart.org/content/zombie-noises-and-moans | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | zombienoise3.ogg @0s +0.8s, mono/stereo MP3 convert, peak normalise |
| pump1.mp3 | The Free Firearm Sound Library · Mossberg | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | [Mossberg](https://github.com/buddingmonkey/FreeFirearmsSFXLibrary/tree/beb2f4041f3d6740fa0aeaf0e71159bd65a78c1b/Master%20Tracks/Mossberg) | CC0 | N_1.wav, 1,6 sn, MP3 |
| pump12.mp3 | The Free Firearm Sound Library · Mossberg | Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney | [Mossberg](https://github.com/buddingmonkey/FreeFirearmsSFXLibrary/tree/beb2f4041f3d6740fa0aeaf0e71159bd65a78c1b/Master%20Tracks/Mossberg) | CC0 | N_12.wav, 1,6 sn, MP3 |

## Hikâye · Staalstraat

Bölüm 3, yukarıdaki Staalstraat ve his odası varlıklarını kullanır. Kıyılar, açılır köprü, vinç ve sahneye özel mimari Three.js ile oluşturuldu. Konuşmalar kısa telsiz cızırtısıyla başlayan Türkçe altyazılarla aktarılır.

`bolum3/once*.jpg` ve `sonra*.jpg` oyun içi çekimlerdir. `acilis.mp4` ile `final.mp4` için oyun içi görüntüler ve yukarıda listelenen CC0 efektler kullanıldı. `plan0.jpg` ile `plan3.jpg` arasındaki dört konsept kare bu proje için OpenAI görsel üretimiyle hazırlandı. Bu kareler oyundaki grafiklerin performansını veya görünümünü temsil etmez. Rapor sayfasındaki Anton yazı tipi SIL OFL 1.1 ile dağıtılır.

## Staalstraat mahallesi

- `dilim/buren.glb` dosyasındaki iki ek yetişkin karakter, [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox/tree/0943055db6ec570bcef9f2c8b41c9e5467c808f9) Male Adult 01 ve Female Adult 01 modellerinden uyarlandı. © 2020 Microsoft, [MIT](https://github.com/ydlgr/zombie-amsterdam/blob/main/public/licenses/rocketbox.txt). İskelet, ağırlıklar ve dokular değiştirildi.
- Uzaktaki karakterlerin geometrisi [meshoptimizer](https://github.com/zeux/meshoptimizer) ile sadeleştirildi. © Arseny Kapoulkine, MIT. Lisans `licenses/meshoptimizer.txt` içinde.
