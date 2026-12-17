# LUMÉA asset manifest

The four photographs were created for this fictional brand using the built-in image generation tool. The background and catalogue used the campaign image as a reference. The site serves local WebP files. There are no stock product substitutions, external image services or missing Phase 1 assets.

## Phase 2 photography

The following WebP assets were created with the built-in image generation tool. The original Phase 1 campaign and catalogue remain archived. The animated opening and closing use [bloom.webp](src/assets/bloom.webp) with updated packaging and the same layer coordinates. The product catalog uses six square pack shots instead of the legacy trio.

| Local files in src/assets | Contents in numeric order |
| --- | --- |
| p0.webp through p5.webp | Botanical Glow Serum, Cloud Silk Moisturizer, Pure Bloom Cleanser, Midnight Renewal Oil, Rose Water Essence, Velvet Eye Cream |
| m0.webp through m4.webp | Rose, aloe, tea, jojoba, clear serum bubbles representing hyaluronic acid |
| m5.webp through m8.webp | Cream, cleansing foam, pipette of oil, rose water |
| day0.webp and day1.webp | Morning and evening editorial portraits |

The [product data](src/data/products.ts) maps photos, illustrative prices and ingredient pairings to the six fictional products. No 3D models or external asset services are used.

## Phase 2 generation prompts

Product mockup. Match this fictional LUMÉA packaging exactly including tiny sprig, gold and glowing frosted glass. Make a perfectly regular contact sheet of SIX separate square luxury studio product photographs, three equal columns by two equal rows, overall landscape 3:2. No margins or lines. Each square contains ONE upright product centered with ample breathing room, occupying 68% of cell height (jars 45%), warm directional sunlight soft shadows very subtle botanical shadows on pale ivory blush seamless background. Beautiful photorealistic and exquisite labels, large serif LUMÉA on all and petite name below. TOP ROW left to right: reference pink peach dropper labelled "LUMÉA" "Botanical Glow Serum"; reference pink jar "LUMÉA" "Cloud Silk Moisturizer"; reference ivory tall bottle "LUMÉA" "Pure Bloom Cleanser". BOTTOM ROW left to right: dark amber gold dropper "LUMÉA" "Midnight Renewal Oil"; translucent rosy pink tall bottle with gold cap "LUMÉA" "Rose Water Essence"; tiny sage frosted glass jar with ivory lid "LUMÉA" "Velvet Eye Cream". No extra text, no objects crossing square boundaries.

Photoreal luxury skincare macro photography contact sheet exactly three by three square tiles, square canvas no gutters no dividers, nine completely separate breathtaking macro images. Warm cream radiant morning sunlight raking through liquid, optical detail. NO TEXT NO BOTTLES. Top row: pink damask rose filling frame covered in dew; fresh sliced green aloe vera gel leaves; vivid tender green tea leaves with dew. Middle row: brown jojoba seeds and golden oil in glass dish; transparent serum gel bubbles in crystal clear water; ivory whipped moisturizer cream swirl. Bottom row: tight pearly white cleanser foam bubbles; pure golden facial oil droplet coming off glass pipette; rose petals floating in rippling pink rose water.

Luxury skincare ad photography diptych, wide landscape 3:2 format divided precisely vertically down middle with no gutter. Two separate portrait photos edge to edge. Same beautiful adult South Asian woman in her thirties with natural luminous brown skin wearing an ivory silk blouse, hair pulled back in low bun. Close up face and hand, tactile skin, effortless, Vogue editorial film photography. Left half: she gently touches cheek with fingertips, eyes closed smiling facing morning sun, dewy skin in luminous peach sunlight, shadows of green leaves across cream backdrop, soft blurry botanical foreground. Right half: quiet dramatic evening, gazing down to left with serene expression, rich warm muted very dark cocoa background and caramel rim light, fingertips holding a small amber golden LUMÉA dropper bottle like reference bottom left product by her jaw. NO text except product label, no graphic design.

Precise object edit of Image 1. Retouch ONLY three lines of small product name lettering. All other pixels including bottle silhouettes, background, lighting, positions, camera, scale, angles, LUMÉA branding, botanical sprig, 30 ml typography, props must remain IDENTICAL to input, no rescaling or composition change. Same square. Replace "Bloom Serum" with "Botanical Glow Serum". Replace "Petal Cleanser" with "Pure Bloom Cleanser". Replace "Dew Cream" with "Cloud Silk Moisturizer". Make new names small enough to fit. Keep exactly same positions.

## Phase 1 photography (original references)

| File | Dimensions | Transfer size | What it provides |
| --- | --- | --- | --- |
| [campaign.webp](src/assets/campaign.webp) | 1254 × 1254 | 288.5 KiB | The editorial photograph and source for each individual floating object. Preloaded once for the hero and reused in the ritual preview. |
| [garden.webp](src/assets/garden.webp) | 1672 × 941 | 40 KiB | Sunlit cream backdrop, pink cosmos, foliage and leaf shadows. The hero uses separate framing in portrait and landscape. |
| [textures.webp](src/assets/textures.webp) | 1080 × 720 | 108.4 KiB | Macro photograph of a rose petal, golden serum droplets and a cream swirl for Our Story and Ingredients. |
| [catalogue.webp](src/assets/catalogue.webp) | 960 × 960 | 69.3 KiB | Upright packaging on ivory for search, collection and bag previews. CSS crops a single source into three thumbnails. |

## Hero layers

The [layer definitions](src/assets/layers.ts) use coordinates from the square campaign image. [StillLife](src/components/StillLife.tsx) sets placement and motion depth. Update both when changing the composition or replacing the source. The side products overlap the serum in the original photograph. Use the catalogue photograph for independent pack shots.

| Subject | Layer keys | Role |
| --- | --- | --- |
| Bloom Serum | `serum` | Foreground peach glass bottle with ivory dropper, champagne gold collar and dew |
| Petal Cleanser | `cleanser` | Ivory facial cleanser behind the serum on the left |
| Dew Cream | `cream` | Pink moisturiser jar with porcelain lid on the right |
| Botanical details | `petal`, `petalLight`, `petalFar`, `leaf`, `leafSmall` | Separate petals and olive leaves at different depths |
| Liquid details | `drop`, `dropSmall`, `dropRight`, `dropLow`, `dropTiny` | Five suspended serum droplets |

## Brand assets and type

- [Sprig.tsx](src/components/Sprig.tsx) draws the botanical mark. [lumea.svg](public/lumea.svg) is the tab icon and [explore.svg](public/explore.svg) is the product hover cursor.
- The wordmark and display type use Cormorant Garamond. Interface text uses Inter. Latin variable WOFF2 files are bundled from the two Fontsource packages, each distributed with its SIL Open Font License. Lucide supplies interface icons.
- Product names, ingredient pairings, sizes and descriptions in [products.ts](src/data/products.ts) are fictional portfolio copy. They are not manufacturing specifications.

## Generation prompts

### Campaign

Use case: ads-marketing

Create a single breathtaking photoreal luxury skincare campaign photograph for the fictional Parisian botanical skincare brand LUMÉA. A nearly square, 1:1 composition, high resolution. This is a photograph ONLY, not a layout, no UI, no text outside packaging. Art direction like an impossibly beautiful print spread in Vogue Beauty. Bright sunlit, minimal, dreamy warm ivory and apricot-rose background, weightless aerial still life, wet frosted glass, elegant realistic warm highlights. Shot with a high-end medium format studio camera, extraordinary tactile detail.

Three full-size products are suspended in midair at slightly different angles as if in zero gravity, forming a close, dynamic, beautifully balanced triangular group. Exactly THREE items. The standout central star, right up in front, is a LARGE, beautifully proportioned, cylindrical blush peach translucent glass serum bottle with a thick glowing clear glass base and rounded shoulders filled with luminous peach-pink serum, pale cream rubber bulb dropper, glistening pale polished champagne gold metallic collar, glints, tiny real beads of dew on the glass. It leans about 13 degrees clockwise with its top towards the upper right. Place it at center, from about 14% down the image to about 83% down (69% of frame height). The large, exquisitely typeset high contrast elegant roman serif wordmark "LUMÉA" in dark warm cocoa is printed directly on the glass. Beneath it in considerably smaller, neat simple type "Bloom Serum" and, low down, "30 ml". A subtle tiny fine line stylized botanical sprig insignia.

To its left behind it, a little higher, a slimmer cylindrical ivory frosted facial cleanser bottle with a matching tall smooth cylindrical ivory cap and fine gold seam leaning slightly counterclockwise, 47% frame height, marked "LUMÉA" then "Petal Cleanser". To its right, slightly lower, weightless and tilted the other way, a low wide round frosted blush pink luxury moisturizer jar, with a pale porcelain ivory glossy fitted lid and a very thin gold rim, labeled "LUMÉA" then "Dew Cream". All labels seen elegantly from front, identical crisp serif typography, no overlapping words. Products fill the middle 80 percent of frame width. Keep all containers within frame.

A few real translucent pale blush pink flower petals, two or three graceful fresh olive green leaves and a handful of glistening clear golden serum droplets suspended around the group at different depths. One or two larger gorgeous delicate pale pink open cosmos blossoms with tiny honey yellow stamens and fine petals near the LOWER RIGHT edge, partly cropped and soft focus in extreme foreground with green stem and leaves. A suggestion of soft out of focus green foliage at the upper right corner, sun filtering through casting soft shadows. Keep it poetic, clean and restrained. Plenty of airy creamy ivory negative space throughout and at the top and bottom, soft directional sunshine from upper left, very subtle blurred botanical light and shadow play on a seamless light vanilla background, faint peach glow below. Diffuse soft shadows floating FAR below the bottles, no horizon, no podium or surface. Dreamy and ethereal but impeccably real. No plastic CGI, no illustration, no splash, no clutter, no extra text, no watermark.

### Garden

Use case: precise-object-edit. Image 1 is the original scene. Create the matching empty wider landscape 16:9 background plate for a LUMÉA beauty campaign animation. Remove ALL THREE PRODUCTS and all floating petals, drops and loose leaves, as well as every word. The products will be added back later. Preserve the gorgeous sunlit, airy blush cream ivory and soft peach backdrop, the natural light casting soft botanical shadows, the airy blurry green leafy twig at the very top RIGHT corner and the beautiful macro pink cosmos flowers and green stems poking into the very BOTTOM RIGHT corner. Do not bring the flowers above the bottom quarter. Widen the canvas to the LEFT, making this a wide 16:9 full-bleed landscape photo. The left 60% is very pale creamy warm ivory with lots of breathing space, very subtle large soft leaf shadows drifting in along the upper left and lower left edges, and the light flows seamlessly into the soft apricot background on right. A very very out-of-focus hint of a pink petal along the extreme lower left edge. Smooth backdrop with no horizon. Airy bright sunlight on dreamy cream blush. Editorial realism, shallow depth, filmic. The scene should feel organic with depth. No bottles, no jars, no products, no text or symbols anywhere, no water droplets, no bubbles; the center must be entirely empty.

### Textures

Use case: photorealistic-natural. A sophisticated landscape 3:2 luxury skincare editorial macro photograph of textures, filling the frame. On a luminous pale creamy ivory ground, a velvety sweeping silky warm-white moisturizer swipe rises diagonally at the lower right, next to a luscious pool of translucent peach-gold serum with several perfectly glossy drops of varying size and tiny bubbles, by a single real translucent delicately veined pale blush-pink rose petal in the upper left, partly submerged. A soft shadow of a leaf just enters the frame. Exceptional close focus tactile detail, raking warm morning sunlight and irregular caustics shining through the serum droplets. Directional, soft, sensorial, minimal. Abstract fine-art flat lay, tight cohesive art direction for a botanical beauty campaign, optically realistic. No lettering, no packaging, no humans, no border.

### Catalogue

Use case: product-mockup. The input is the brand's hero campaign photograph. Create the matching photoreal product catalogue photograph of these exact three LUMÉA products for their online store. Square 1:1 image, minimalist uniform warm pale ivory background. Absolutely preserve the specific shapes, colors, sizes relative to each other, label typography, delicate sprig emblem, frosted textures, gold, peach and translucent materials, text and beautiful warm highlights. Only change the pose and background. All THREE stand upright, viewed straight on at the same level with a soft grounding shadow under each. Space them out for cropping into three separate product thumbnails, with 10% margin on all sides of each product. IMPORTANT: leave plenty of empty background space between each product, none touching or overlapping. The three product centres should be 16.7%, 50%, 83.3% across the image so each product is in its own third, each centred vertically at the middle of the image as if on three invisible shelves at different heights, on exactly the same seamless smooth vanilla ivory background, no visible borders, no dividing lines.

On left slim ivory bottle "LUMÉA" and "Petal Cleanser". Middle pink glass bottle gold collar ivory rubber dropper "LUMÉA" and "Bloom Serum" then "30 ml". On right, low, wide peach pink jar with ivory lid and gold rim "LUMÉA" and "Dew Cream". Every single product is shown in full, no cropping. Constrain each product to its third. Matching bright, sophisticated sunlit studio photography, gentle warmth. No other text. NO props, flowers, petals, droplets in air, leaves, decorations, podiums, borders, frames or lines.
