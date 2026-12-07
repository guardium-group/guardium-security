# Guardium Security cinematic artwork

Seventeen original scenes generated with the built-in ImageGen tool. The website uses optimized WebP files. The mobile hero and social artwork are derivatives of the desktop hero, bringing the delivery to 19 files.

## Placement map

| Asset | Website placement |
| --- | --- |
| [hero.webp](../public/images/artwork-v1/hero.webp) | Homepage hero. One scene with desktop and mobile crops. |
| [mobile-patrols.webp](../public/images/artwork-v1/mobile-patrols.webp) | Mobile Patrols page and index cards. Reused in the homepage closing banner. |
| [healthcare.webp](../public/images/artwork-v1/healthcare.webp) | Healthcare page and industry index. |
| [static-guards.webp](../public/images/artwork-v1/static-guards.webp) | Static Guards page and service cards. |
| [event-security.webp](../public/images/artwork-v1/event-security.webp) | Event Security page and service cards. Reused in the event audience panel and quote picker. |
| [fire-flood-gas-watches.webp](../public/images/artwork-v1/fire-flood-gas-watches.webp) | Fire, Flood & Gas Watches page and service cards. |
| [private-investigation-protection.webp](../public/images/artwork-v1/private-investigation-protection.webp) | Private Investigation and Protection page and service cards. |
| [cctv-access-control.webp](../public/images/artwork-v1/cctv-access-control.webp) | CCTV & Access Control page and service cards, including the former homepage monitoring tile. |
| [commercial-yards.webp](../public/images/artwork-v1/commercial-yards.webp) | Commercial Yards page and industry index. |
| [retail-shopping-centres.webp](../public/images/artwork-v1/retail-shopping-centres.webp) | Retail and Shopping Centres page and industry index. Reused in the commercial quote picker. |
| [logistics-warehousing.webp](../public/images/artwork-v1/logistics-warehousing.webp) | Logistics and Warehousing page and industry index. |
| [property-management-residential.webp](../public/images/artwork-v1/property-management-residential.webp) | Property Management and Residential page and industry index. Reused in the property audience panel and residential quote picker. |
| [industrial-commercial-facilities.webp](../public/images/artwork-v1/industrial-commercial-facilities.webp) | Industrial and Commercial Facilities page and industry index. |
| [construction.webp](../public/images/artwork-v1/construction.webp) | Construction page and industry index. Reused in the construction quote picker. |
| [blog-hybrid-security.webp](../public/images/artwork-v1/blog-hybrid-security.webp) | Featured homepage blog card. |
| [blog-cargo-theft.webp](../public/images/artwork-v1/blog-cargo-theft.webp) | Cargo Theft Prevention homepage blog thumbnail. |
| [blog-retail-security.webp](../public/images/artwork-v1/blog-retail-security.webp) | Retail Security homepage blog thumbnail. |
| [hero-mobile.webp](../public/images/artwork-v1/hero-mobile.webp) | Homepage at widths below 640 px. Portrait crop of the same scene with the team centred. |
| [social.jpg](../public/images/artwork-v1/social.jpg) | 1200 × 630 sharing artwork and business image. Banner crop of the hero with the official Guardium Security logo. |

Service and industry artwork is framed in 16:9 cards. Homepage audience panels use 3:2, quote tiles use 4:3, the featured blog cover uses 16:10, and blog thumbnails use 4:3. These placements use CSS crops from the same files.

This library covers the Next.js site. The official logos and favicon are brand assets. The WordPress articles linked from the homepage retain their existing imagery.

## Generation prompts

Each scene used this shared direction followed by its scene prompt.

> Create original cinematic editorial photography artwork for the Guardium Security website. Grounded Alberta commercial architecture, candid believable people, premium documentary colour grade, restrained charcoal, red accents, natural texture, controlled warm practical lighting, calm professional private security. Guardium uniform reference in words: black uniform shirt or practical dark jacket and subtle red piping, simple radio, no legible insignia. Red and charcoal vehicle if present. No weapons, no police look, no readable text, no logos, no watermark, no graphics or montage. Output a clean 3:2 landscape image with crop-safe composition.

- **hero**. Homepage website hero at a modern Edmonton commercial property at blue hour. Two fictional professional security guards, one woman and one man, patrol together in a relaxed way beside a red and charcoal security SUV in front of a modest modern entrance. Framing genuinely wide: the left 46% of the photograph is mostly low-contrast shadowed charcoal building and dark ground for live web text. Both people stand close together within x=66%–82%, with both faces safely between y=24% and y=49%, clear from right edge and with room around them for a mobile crop. SUV extends behind them, parked normally. Warm entrance spill and restrained realistic blue sky. Working guard team, no posing for camera.
- **mobile-patrols**. Service cover. After-hours security patrol at an Edmonton-area suburban commercial property. Red and charcoal crossover SUV at left-midground and a private security officer in a plain black practical jacket at right-midground looking toward a loading-side access door. Wet asphalt reflecting warm practical light after a drizzle, no flashing lights or emergency. Medium-wide with vehicle and officer readable together within the inner three quarters.
- **healthcare**. Industry cover. A quiet, bright modern Alberta outpatient clinic reception entrance with a uniformed private security guard politely giving directions to a visitor, camera from a respectful medium distance. Frosted glass, warm oak, charcoal wayfinding fixtures with no lettering, daylight and neutral tones, subtle red clothing detail. Welcoming, professional civilian setting, no patients receiving care. Core interaction centered for 16:9 cover crop.
- **static-guards**. At a modest modern Edmonton office lobby entrance in early morning, a uniformed private guard greets a person arriving and checks them in at a standing desk. Emphasize professional presence and eye contact, wide candid framing, auburn accents and soft daylight.
- **event-security**. At an Alberta outdoor event entrance, two private event security staff coordinate access at a crowd barrier with a supervisor in profile; visitors approaching in soft focus. Calm early-evening pre-event atmosphere, neutral black uniforms with red piping, warm festoon light and overcast sky. Mid-wide composition centered on staff at gate.
- **fire-flood-gas-watches**. In a spotless commercial service corridor, a private fire watch officer in black documents a routine visual round on a handheld device, with a closed red fire equipment cabinet in the background. No emergency, no flames, no sparks. Soft practical light, pipe textures and quiet scale.
- **private-investigation-protection**. Discreet close protection cover. Two adults walking past a stone and glass building entrance in Edmonton, a calm plain-clothes protection professional in a dark overcoat accompanies a client a half step behind. Candid medium-wide editorial photography, hands relaxed, neutral grey late afternoon. Emphasis on discretion, no action pose, no surveillance instructions.
- **cctv-access-control**. A professional installer in a charcoal work shirt and red-trim jacket checks a tidy wall-mounted card reader beside a glass staff door at a daytime Alberta business; a small realistic dome camera is visible above. Camera reader and door both legible at card size, no text or interfaces, credible electrical finish and natural sidelighting.
- **commercial-yards**. A security officer walks past a fenced commercial equipment yard under clean prairie dawn light. Rows of skid steers and equipment silhouettes provide unmistakable setting; guard in ordinary dark security jacket in the midground, lit booth on one side. Calm orderly composition.
- **retail-shopping-centres**. A uniformed security guard walks a well-lit shopping centre concourse before peak hours, warm storefront reflections and quiet visitors in shallow focus. Neutral warm greys, subtle red uniform accents, recognizable mall scene. No store brand names, no police.
- **logistics-warehousing**. At an Alberta logistics warehouse loading dock in blue morning light, a private security officer speaks briefly with a hi-vis site coordinator beside a dock entrance. Trailer and overhead door establish the setting, no truck branding, both natural poses and safely out of vehicle traffic.
- **property-management-residential**. Residential concierge security cover. Professional at a modest upscale Edmonton condo concierge desk, welcoming a resident carrying a parcel, with warm timber, mail display and glass doors. Distinct street-side viewpoint, morning daylight, modest clothing and natural service interaction.
- **industrial-commercial-facilities**. Security reception outside a medium-size Alberta industrial facility. From an oblique street-side perspective, a dark-uniform guard and a worker in a high-vis jacket and hard hat walk toward the gatehouse, workshop façade and vertical infrastructure behind. Bright prairie daylight and a grounded working environment.
- **construction**. A security guard walking the outside perimeter of an Alberta commercial construction job at dawn, clearly separated from machinery by fence, with unfinished steel structure and a tidy equipment silhouette. Safe hard hat and high-vis vest over a dark work jacket, no unsafe action, strong central composition for square crop.
- **blog-hybrid-security**. Blog cover explaining hybrid security. In an understated commercial entrance, a uniformed guard carries a radio while a clearly recognizable dome camera in the near foreground frames the scene. Show human presence and monitoring in one believable composition, with architecture creating depth. Bright overcast daylight and a muted gray-red contrast.
- **blog-cargo-theft**. Blog cover on protecting shipments. Detail-rich view of sealed cargo trailers and a security officer walking a well-lit distribution yard at night. Emphasize safe parked equipment and site lighting, cool blue atmosphere with soft red taillamp accent, no active theft, no illegible lettering, clear thumbnail silhouette.
- **blog-retail-security**. Blog cover on retail security. A calm uniformed guard observes a small shop entrance from the public aisle while a store associate arranges product. Close editorial composition from an angle with credible Alberta boutique details, warm neutral colours and subtle red accent, no product or store branding.
