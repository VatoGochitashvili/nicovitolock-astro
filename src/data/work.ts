// Real photographs of Nico & Vito's own work, shot on the job.
//
// These are the most valuable images on the site: nobody else has them, they
// are genuine proof the business exists and does the work, and they give every
// service page unique visual content instead of stock.
//
// `services` and `makes` map each photo to the pages it legitimately belongs
// on. A photo only appears where it actually shows that work — a BMW key does
// not illustrate intercom repair.

export interface WorkPhoto {
  /** File stem in /public/work — `.webp` and `-800.webp` both exist */
  slug: string;
  /** Alt text: describe what is genuinely visible, not keywords */
  alt: string;
  /** Short caption shown under the photo in galleries */
  caption: string;
  /** Service slugs this photo illustrates */
  services: string[];
  /** Car make slugs, where the vehicle is identifiable */
  makes?: string[];
  /** Portrait photos need different framing than landscape */
  orientation: 'portrait' | 'landscape';
  /** Suitable as a wide page background */
  hero?: boolean;
  /** Illustration rather than a photograph — must never be presented as
   *  evidence of a real place, a real job, or a real premises. */
  aiGenerated?: boolean;
  /** Licensed stock, not our own job. Fine for illustrating a service we
   *  offer; never caption it as "our work" and keep it out of the
   *  "Recent work" galleries. */
  stock?: boolean;
}

export const workPhotos: WorkPhoto[] = [
  {
    // AI-GENERATED. Nico & Vito is a FULLY MOBILE locksmith: no shop, no
    // walk-in premises, no published street address.
    //
    // The owner asked (Sep 2026) for it to be used as a background. It appears
    // ONLY as /brand/bg-storefront-blur.webp, Gaussian-blurred past legibility
    // so neither the shopfront nor the "8516" street number reads — it is brand
    // colour and texture, not a picture of a place. Never use this file
    // unblurred, never in a gallery, alt text, schema or the image sitemap.
    slug: 'storefront-5th-avenue',
    alt: 'Nico & Vito Locksmith branding',
    caption: 'Nico & Vito Locksmith',
    services: [],
    orientation: 'landscape',
    aiGenerated: true,
  },
  {
    slug: 'van-interior-equipment',
    alt: 'Inside the Nico & Vito service van: key machines, programming equipment and tool cases',
    caption: 'The van carries the parts, so most jobs finish first visit',
    // Kept out of galleries at the owner's request — it is used only as the
    // heavily blurred background texture at /brand/bg-vanblur.webp.
    services: [],
    orientation: 'portrait',
  },
  {
    slug: 'lockout-picked-front-door-knob',
    alt: 'Locksmith picking the knob lock of a white front door with a tension wrench and pick, opening a home lockout without drilling',
    caption: 'Home lockout picked open at the front door, no drilling',
    services: ['emergency-lockout-service'],
    orientation: 'portrait',
    hero: true,
  },
  {
    slug: 'jimmy-proof-deadbolt-apartment-door',
    alt: 'Brass jimmy-proof deadbolt with interlocking vertical bolt installed on an apartment entry door above the knob',
    caption: 'Jimmy-proof deadbolt fitted to an apartment door',
    services: ['deadbolt-installation', 'lock-replacement-and-repair'],
    orientation: 'portrait',
  },
  {
    slug: 'chevrolet-smart-key-programmed',
    alt: 'New Chevrolet push-to-start smart key held in front of the steering wheel of a Chevrolet truck, programmed with a diagnostic tool',
    caption: 'Chevrolet smart key programmed in the driver’s seat',
    services: ['key-fob-and-remote-programming', 'car-key-replacement'],
    makes: ['chevrolet'],
    orientation: 'portrait',
  },
  {
    slug: 'van-laptop-programming',
    alt: 'A key programming laptop set up on the dashboard of a Chevrolet SUV, with the Chevrolet badge on the steering wheel',
    caption: 'Chevrolet key programmed from the driver’s seat',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    // The bowtie on the wheel was missed when this was first tagged.
    makes: ['chevrolet'],
    orientation: 'portrait',
  },

  // ---------------------------- automotive ----------------------------
  {
    slug: 'car-key-programming-dashboard',
    alt: 'A Nico & Vito locksmith working under the hood of a vehicle with a key programming tool connected',
    caption: 'Working the immobiliser under the hood',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    orientation: 'portrait',
    hero: true,
  },
  {
    slug: 'car-key-programming-column',
    alt: 'An Autel key programmer wired into the steering column of a Dodge, with the Dodge badge on the steering wheel',
    caption: 'Dodge transponder key paired to the immobiliser',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    // DODGE is spelled out on the airbag cover; it was missed first time.
    makes: ['dodge'],
    orientation: 'portrait',
  },
  {
    slug: 'ignition-key-programming',
    alt: 'A freshly cut Cadillac transponder key held at the wheel while an Autel programmer runs the add-key routine',
    caption: 'Cadillac key cut and coded to the immobiliser at the kerb',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    makes: ['cadillac'],
    orientation: 'portrait',
  },
  {
    slug: 'ford-key-fobs',
    alt: 'Two Ford key fobs held in front of a Ford Transit grille after being cut and programmed',
    caption: 'Ford keys cut and programmed at the vehicle',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    makes: ['ford'],
    orientation: 'portrait',
  },
  {
    slug: 'nissan-intelligent-keys-steering-wheel',
    alt: 'Two Nissan Intelligent Keys — a five-button smart key and the newer-style Nissan fob — held in front of the Nissan badge on the steering wheel',
    caption: 'Nissan Intelligent Key programmed alongside the original',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    makes: ['nissan'],
    orientation: 'portrait',
  },
  {
    slug: 'nissan-key-cut',
    alt: 'Two newly cut Nissan transponder keys held at the open driver window of a Nissan Altima',
    caption: 'Nissan keys originated at the car',
    services: ['car-key-replacement'],
    makes: ['nissan', 'infiniti'],
    orientation: 'portrait',
  },
  {
    slug: 'bmw-key-grille',
    alt: 'A BMW key held in front of the grille of a white BMW after replacement',
    caption: 'BMW key replaced on site',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    makes: ['bmw'],
    orientation: 'portrait',
  },
  {
    slug: 'bmw-key-steering-wheel',
    alt: 'A replacement BMW key held at the steering wheel of the vehicle',
    caption: 'A spare BMW key, programmed at the kerb',
    services: ['car-key-replacement'],
    makes: ['bmw'],
    orientation: 'portrait',
  },
  {
    slug: 'chrysler-key-fobs',
    alt: 'Two Chrysler key fobs held beside the door of a red vehicle after programming',
    caption: 'Chrysler fobs programmed at the vehicle',
    services: ['key-fob-and-remote-programming', 'car-key-replacement'],
    makes: ['chrysler', 'dodge', 'jeep', 'ram'],
    orientation: 'portrait',
  },
  {
    slug: 'luxury-car-key-fob',
    alt: 'A replacement flip key and fob, freshly cut, held inside a luxury car with a red leather interior',
    caption: 'Luxury flip key cut and programmed — no dealer, no tow',
    services: ['key-fob-and-remote-programming', 'car-key-replacement'],
    orientation: 'portrait',
  },

  {
    slug: 'ford-super-duty-key-cut',
    alt: 'A freshly cut Ford H75 transponder key held in front of the grille of a Ford F-250 Super Duty',
    caption: 'Ford Super Duty key cut and coded at the truck',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    makes: ['ford'],
    orientation: 'portrait',
  },
  {
    slug: 'ford-ranger-transponder-key',
    alt: 'A Ford metal door key and a black-head Ford transponder key held in front of the Ford badge on a white Ford Ranger pickup',
    caption: 'Ford Ranger transponder key and door key cut at the truck',
    services: ['car-key-replacement'],
    makes: ['ford'],
    orientation: 'portrait',
  },
  {
    // No badge in frame, so this is deliberately NOT tagged to a make page.
    slug: 'ignition-cylinder-flip-keys',
    alt: 'A steering column opened up to expose the ignition lock cylinder, with two four-button flip keys held below it',
    caption: 'Ignition cylinder exposed and two flip keys matched to it',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    orientation: 'portrait',
  },
  {
    slug: 'jeep-key-programming-autel',
    alt: 'A Jeep smart key programmed with an Autel tool at the wheel of a push-to-start Jeep Grand Cherokee',
    caption: 'Jeep proximity key coded to the immobiliser on site',
    services: ['key-fob-and-remote-programming', 'car-key-replacement'],
    makes: ['jeep', 'chrysler', 'dodge', 'ram'],
    orientation: 'portrait',
    hero: true,
  },
  {
    slug: 'jeep-smart-fob-replaced',
    alt: 'A replacement five-button Jeep smart fob with remote start held in front of a Jeep Cherokee',
    caption: 'Jeep smart fob replaced without a dealer visit',
    services: ['key-fob-and-remote-programming', 'car-key-replacement'],
    makes: ['jeep', 'chrysler', 'dodge', 'ram'],
    orientation: 'portrait',
  },
  {
    slug: 'nissan-smart-key-fob',
    alt: 'A replacement Nissan intelligent key with remote start held at the grille of a Nissan SUV',
    caption: 'Nissan proximity key programmed at the vehicle',
    services: ['key-fob-and-remote-programming', 'car-key-replacement'],
    makes: ['nissan', 'infiniti'],
    orientation: 'portrait',
  },
  {
    slug: 'hyundai-keys-cut',
    alt: 'Two newly cut Hyundai transponder keys held at the steering wheel of the car they were cut for',
    caption: 'A pair of Hyundai keys originated at the car',
    services: ['car-key-replacement'],
    makes: ['hyundai', 'kia'],
    orientation: 'portrait',
  },
  {
    slug: 'ignition-cylinder-removed',
    alt: 'A worn ignition lock cylinder removed from a steering column during an ignition repair',
    caption: 'Worn ignition cylinder out — the fault behind a key that will not turn',
    services: ['car-key-replacement'],
    orientation: 'portrait',
  },
  {
    slug: 'moving-truck-lock-picked-open',
    alt: 'A Lishi pick and decoder in the cab door lock of a box moving truck during a commercial vehicle lockout',
    caption: 'Box truck opened at the kerb — picked, not drilled',
    services: ['emergency-lockout-service', 'car-key-replacement', 'commercial-locksmith'],
    orientation: 'portrait',
  },

  // Added Oct 2026 from the owner's latest job photos.
  {
    slug: 'mercedes-eis-ignition-switch-key',
    alt: 'A Mercedes-Benz smart key seated in an electronic ignition switch (EIS) module, part number 209 545 33 08, held in a hand over a parking lot',
    caption: 'Mercedes EIS ignition switch and key',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    makes: ['mercedes-benz'],
    orientation: 'portrait',
  },
  {
    slug: 'honda-remote-keys-cut',
    alt: 'Two Honda remote-head keys held up in front of the Honda badge on a dark grey Honda',
    caption: 'Two Honda remote keys made at the car',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    makes: ['honda'],
    orientation: 'portrait',
  },
  {
    slug: 'mazda-smart-keys-programmed',
    alt: 'Two push-to-start smart keys held in front of the Mazda badge on a dark blue Mazda',
    caption: 'Mazda smart keys programmed at the car',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    makes: ['mazda'],
    orientation: 'portrait',
  },
  {
    slug: 'bmw-smart-key-at-night',
    alt: 'A BMW smart key held in front of a BMW at night with its headlights on',
    caption: 'BMW smart key, handed over after dark',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    makes: ['bmw'],
    orientation: 'portrait',
  },
  {
    slug: 'key-cutting-machine-in-van',
    alt: 'An automatic key cutting machine in the service van, its screen reading cutting key completed, next to trays of key blanks',
    caption: 'New key cut on the machine in our van',
    services: ['car-key-replacement', 'lock-rekeying'],
    orientation: 'portrait',
  },
  {
    slug: 'ignition-cylinders-out-of-column',
    alt: 'Two ignition lock cylinders and their keys held below a dashboard, with the ignition opening exposed behind them',
    caption: 'Ignition lock cylinders out of the column',
    services: ['car-key-replacement'],
    orientation: 'portrait',
  },
  {
    slug: 'steering-column-ignition-housing',
    alt: 'A steering column opened up to the ignition lock housing and wiring during an ignition repair',
    caption: 'Steering column opened to the ignition housing',
    services: ['car-key-replacement'],
    orientation: 'portrait',
  },
  // Added 2026-11-06 from the Google Business Profile photos.
  {
    slug: 'honda-smart-keys-odyssey',
    alt: 'Two Honda smart keys, a new one and the original, held in front of the grille of a white Honda minivan',
    caption: 'Honda smart key programmed alongside the original',
    services: ['key-fob-and-remote-programming', 'car-key-replacement'],
    makes: ['honda'],
    orientation: 'portrait',
  },
  {
    slug: 'ford-transponder-key-steering-wheel',
    alt: 'A newly cut Ford transponder key held in front of the Ford badge on the steering wheel',
    caption: 'Ford transponder key cut and coded at the car',
    services: ['car-key-replacement'],
    makes: ['ford'],
    orientation: 'portrait',
  },
  {
    slug: 'bmw-750i-smart-key',
    alt: 'A BMW smart key with its emergency blade pulled out, held behind a white BMW 750i',
    caption: 'BMW 750i key made on site',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    makes: ['bmw'],
    orientation: 'portrait',
  },
  {
    slug: 'audi-smart-key-steering-wheel',
    alt: 'An Audi smart key held at the wheel of an Audi, with the four rings on the steering wheel',
    caption: 'Audi smart key programmed in the driver’s seat',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    makes: ['audi'],
    orientation: 'portrait',
  },
  {
    // No Suzuki page, so no make tag.
    slug: 'suzuki-transponder-keys',
    alt: 'Two newly cut Suzuki transponder keys held in front of the Suzuki badge on the steering wheel',
    caption: 'Suzuki keys cut and programmed',
    services: ['car-key-replacement'],
    orientation: 'portrait',
  },
  // Added 2026-12-10 from the Google Business Profile photos.
  {
    slug: 'ford-remote-head-keys',
    alt: 'Two Ford remote head keys held in front of the Ford badge on a dark blue car',
    caption: 'Ford remote head keys cut and programmed',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    makes: ['ford'],
    orientation: 'portrait',
  },
  {
    slug: 'ford-flip-keys-new-and-old',
    alt: 'A new Ford flip key and the customer’s original Ford flip key held in an open hand on the sidewalk',
    caption: 'New Ford flip key next to the original',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    makes: ['ford'],
    orientation: 'portrait',
  },
  {
    slug: 'gmc-flip-key-grille',
    alt: 'A new GMC flip key held in front of the red GMC badge on a black grille',
    caption: 'GMC flip key made at the truck',
    services: ['car-key-replacement', 'key-fob-and-remote-programming'],
    makes: ['gmc'],
    orientation: 'portrait',
  },
  {
    slug: 'ram-smart-key-steering-wheel',
    alt: 'A RAM smart key held up in the driver’s seat at night, with the RAM badge on the steering wheel behind it',
    caption: 'RAM smart key programmed at night',
    services: ['key-fob-and-remote-programming', 'car-key-replacement'],
    makes: ['ram'],
    orientation: 'portrait',
  },
  {
    slug: 'ignition-cylinder-removed-van',
    alt: 'A gloved hand holding an ignition lock cylinder just pulled from the steering column of a work van, the key still in it',
    caption: 'Ignition cylinder pulled from a work van',
    services: ['car-key-replacement'],
    orientation: 'portrait',
  },
  // ---------------------------- residential ---------------------------
  {
    slug: 'brass-rim-lock-wood-door',
    alt: 'A polished brass mortise lock set with escutcheon plate newly fitted to a painted wooden apartment door',
    caption: 'Brass mortise set fitted to a prewar apartment door',
    services: ['lock-replacement-and-repair', 'deadbolt-installation', 'lock-rekeying'],
    orientation: 'portrait',
  },
  {
    slug: 'antique-rim-lock-wooden-door',
    alt: 'An antique black box rim lock with a brass knob mounted on the inside of an old painted wooden front door',
    caption: 'Antique rim lock serviced on an original wooden door',
    services: ['lock-replacement-and-repair', 'lock-rekeying'],
    orientation: 'portrait',
  },
  {
    slug: 'baldwin-deadbolt-historic-door',
    alt: 'A Baldwin deadbolt installed on a black panelled historic front door, below the original brass keyhole escutcheon and knob',
    caption: 'Baldwin deadbolt added to a historic door, original hardware kept',
    services: ['deadbolt-installation', 'high-security-locks', 'lock-replacement-and-repair'],
    orientation: 'portrait',
  },
  {
    slug: 'brass-deadbolt-and-knob',
    alt: 'A brass Schlage deadbolt and matching handleset installed on a red wooden front door',
    caption: 'Deadbolt and handleset keyed alike on one front door',
    services: ['deadbolt-installation', 'lock-rekeying', 'lock-replacement-and-repair'],
    orientation: 'portrait',
  },
  {
    slug: 'picking-lock-open-entry-door',
    alt: 'A locksmith’s pick and tension wrench in the keyway of an antique mortise lock, opening a locked entry door without drilling',
    caption: 'Picked open — no drilling, no damage to the door',
    services: ['emergency-lockout-service', 'lock-rekeying'],
    orientation: 'portrait',
    hero: true,
  },
  {
    slug: 'mortise-lock-wood-frame',
    alt: 'A heavy brass mortise lock set with escutcheon plate fitted to a stained hardwood entry door, deadbolt thrown',
    caption: 'Mortise case, cylinder and strike aligned on a hardwood entry door',
    services: ['lock-replacement-and-repair', 'high-security-locks', 'deadbolt-installation'],
    orientation: 'portrait',
  },
  {
    slug: 'smart-deadbolt-keypad-front-door',
    alt: 'A satin nickel keypad smart deadbolt and matching handleset installed on a residential front door',
    caption: 'Keypad smart deadbolt fitted and paired on a front door',
    services: ['smart-lock-installation', 'deadbolt-installation', 'lock-replacement-and-repair'],
    orientation: 'portrait',
  },

  {
    slug: 'black-deadbolt-and-knob-set',
    alt: 'A matte black deadbolt and knob set on a white door, with a locksmith tool bag on the floor beside it',
    caption: 'Black deadbolt and knob set fitted',
    services: ['deadbolt-installation', 'lock-replacement-and-repair'],
    orientation: 'portrait',
  },
  {
    slug: 'cabinet-lock-wood-door',
    alt: 'A cabinet lock cylinder fitted in a wooden cabinet door',
    caption: 'Cabinet lock on a wooden cabinet',
    services: ['lock-replacement-and-repair'],
    orientation: 'portrait',
  },
  {
    slug: 'french-door-lever-handleset',
    alt: 'A lever handleset with a thumb-latch fitted to a white glass-panel French door',
    caption: 'Lever handleset fitted to a French door',
    services: ['lock-replacement-and-repair'],
    orientation: 'portrait',
  },
  {
    slug: 'jimmy-proof-deadbolt-cream-door',
    alt: 'A brass jimmy-proof deadbolt on a cream apartment door, above a glass doorknob',
    caption: 'Jimmy-proof deadbolt on an apartment door',
    services: ['deadbolt-installation', 'lock-replacement-and-repair'],
    orientation: 'portrait',
  },
  {
    slug: 'lobby-door-lock-job-tools',
    alt: 'Locksmith working on the lock of a glass lobby door in an apartment building, tool bags open on the tiled floor',
    caption: 'Lobby door lock job in an apartment building',
    services: ['lock-replacement-and-repair', 'commercial-locksmith'],
    orientation: 'portrait',
  },
  {
    slug: 'lever-lockset-interior-door',
    alt: 'A brushed-steel lever lockset on the edge of a wood interior door, with a brass key in the outside lever',
    caption: 'Lever lockset on an interior door',
    services: ['lock-replacement-and-repair'],
    orientation: 'portrait',
  },
  // ---------------------------- commercial ----------------------------
  {
    slug: 'keypad-access-control',
    alt: 'A keypad access control unit and cylinder installed on a commercial glass storefront door',
    caption: 'Keypad access control on a storefront door',
    services: ['access-control-systems', 'commercial-locksmith', 'smart-lock-installation'],
    orientation: 'portrait',
    hero: true,
  },
  {
    slug: 'storefront-door-closer',
    alt: 'A door closer fitted to a commercial glass entrance door',
    caption: 'Door closer adjusted on a commercial entrance',
    services: ['commercial-locksmith', 'access-control-systems'],
    orientation: 'portrait',
  },
  {
    slug: 'panic-bar-exit-device-install',
    alt: 'A panic bar exit device being levelled and fitted to a red commercial fire door',
    caption: 'Panic bar set level on a commercial fire door',
    services: ['commercial-locksmith', 'lock-replacement-and-repair'],
    orientation: 'portrait',
    hero: true,
  },
  {
    slug: 'commercial-exit-door-panic-bar',
    alt: 'A commercial exit door fitted with a push bar, overhead closer and an electric strike on the frame',
    caption: 'Push bar, closer and electric strike on one exit door',
    services: ['commercial-locksmith', 'access-control-systems'],
    orientation: 'portrait',
  },
  {
    slug: 'church-door-service',
    alt: 'A high-security mortise cylinder fitted to the entrance door of a church, tool case open on the step',
    caption: 'High-security cylinder on an institutional entrance',
    services: ['commercial-locksmith', 'high-security-locks', 'lock-replacement-and-repair'],
    orientation: 'portrait',
  },
  {
    slug: 'commercial-door-mortise-lock',
    alt: 'A mortise lock body and lever handle on the edge of a grey commercial door',
    caption: 'Mortise lock and lever on a commercial door',
    services: ['commercial-locksmith', 'lock-replacement-and-repair'],
    orientation: 'portrait',
  },
  {
    slug: 'storefront-mortise-lock-red-door',
    alt: 'A mortise lock in the edge of a red aluminium storefront door, with a key turned in the new cylinder',
    caption: 'Storefront mortise lock tested with the new key',
    services: ['commercial-locksmith', 'storefront-lock-repair'],
    orientation: 'portrait',
  },
  {
    slug: 'storefront-cylinder-new-keys',
    alt: 'A new lock cylinder in a red aluminium storefront door, with the cut keys hanging on a coiled key ring',
    caption: 'New cylinder and keys on a storefront door',
    services: ['commercial-locksmith', 'storefront-lock-repair', 'lock-replacement-and-repair'],
    orientation: 'portrait',
  },
  {
    slug: 'securitech-lock-storefront-door',
    alt: 'A Securitech lock with a lever handle being fitted to a glass-and-metal storefront door',
    caption: 'Securitech lock fitted to a storefront door',
    services: ['commercial-locksmith', 'storefront-lock-repair', 'high-security-locks'],
    orientation: 'portrait',
  },
  {
    slug: 'storefront-double-door-pull-handles',
    alt: 'Pull handles and a lock cylinder on a pair of glass storefront doors',
    caption: 'Storefront double doors, handles and lock',
    services: ['commercial-locksmith', 'storefront-lock-repair'],
    orientation: 'portrait',
  },
  {
    slug: 'mortise-lock-metal-door-install',
    alt: 'A mortise lock fitted in the edge of a grey metal door, with the cylinder hole and wiring still exposed',
    caption: 'Mortise lock going into a metal door',
    services: ['commercial-locksmith', 'lock-replacement-and-repair'],
    orientation: 'portrait',
  },
  {
    slug: 'smart-lever-lock-metal-door',
    alt: 'A gold-finish electronic smart lever lock installed on a brown metal door',
    caption: 'Smart lever lock on a metal door',
    services: ['smart-lock-installation', 'access-control-systems'],
    orientation: 'portrait',
  },
  {
    slug: 'commercial-door-hardware-install',
    alt: 'Lock cylinders, a battery-powered electronic module and a cordless drill laid out on a carton during a door hardware install',
    caption: 'Door hardware laid out mid-install',
    services: ['commercial-locksmith'],
    orientation: 'portrait',
  },
  {
    slug: 'storefront-glass-door-deadlock',
    alt: 'Keys in both cylinders of a deadlock on the aluminium stile of a glass storefront door, tool bag on the mat below',
    caption: 'Storefront glass door deadlock, keyed both sides',
    services: ['commercial-locksmith', 'storefront-lock-repair'],
    orientation: 'portrait',
  },
  {
    slug: 'exit-device-wood-door',
    alt: 'A steel push-bar exit device on a wooden door in a building with painted block walls',
    caption: 'Exit device on a wooden door',
    services: ['commercial-locksmith', 'panic-bar-installation'],
    orientation: 'portrait',
  },
  {
    slug: 'office-door-lever-trim-install',
    alt: 'Lever trim on the narrow stile of an aluminium office door, taped in place mid-install',
    caption: 'Lever trim going onto an office door',
    services: ['commercial-locksmith', 'lock-replacement-and-repair'],
    orientation: 'portrait',
  },
];

// ------------------------- licensed stock -------------------------
// Used only where we have no first-party photo yet. Unsplash License,
// commercial use permitted. Replace each one the moment a real job photo
// exists — our own beats stock every time, for trust and for image search.
workPhotos.push(
  {
    slug: 'stock-intercom-panel',
    alt: 'A multi-button apartment intercom panel mounted beside a brick entrance',
    caption: 'Multi-unit intercom panel',
    services: ['intercom-systems'],
    orientation: 'landscape',
    stock: true,
  },
);

export const photoBySlug = (slug: string) => workPhotos.find((p) => p.slug === slug);

/** Photos that legitimately illustrate a given service. */
export const photosForService = (serviceSlug: string) =>
  workPhotos.filter((p) => p.services.includes(serviceSlug));

/** Only our OWN photographs — for the "Recent work" galleries, where stock
 *  would be dishonest. */
export const ownPhotosForService = (serviceSlug: string) =>
  workPhotos.filter((p) => p.services.includes(serviceSlug) && !p.stock && !p.aiGenerated);

/**
 * Photos of THIS make only — the badge in the picture is this make's badge.
 *
 * `makes[0]` is the vehicle actually photographed; later entries are platform
 * siblings that share the key (a Jeep fob also fits some Chrysler, Dodge and
 * Ram models). Siblings used to count, which put a Chrysler fob at the top of
 * the Dodge and Ram pages, a Hyundai badge on Kia and a Nissan badge on
 * Infiniti. Owners read the badge, not the key platform, so a page shows only
 * its own make — or no brand photo at all.
 */
export const photosForMake = (makeSlug: string) =>
  workPhotos.filter((p) => p.makes?.[0] === makeSlug && !p.stock && !p.aiGenerated);

/**
 * Car key work with no badge in frame, for make pages that have no photo of
 * their own make yet. Honest for any make because no make is shown.
 */
export const neutralCarPhotos = (): WorkPhoto[] =>
  ['car-key-programming-dashboard', 'luxury-car-key-fob', 'ignition-cylinder-removed']
    .map((slug) => photoBySlug(slug)!);

export const storefront = workPhotos.find((p) => p.slug === 'storefront-5th-avenue')!;

/** The first photo fit to be a link's share card. Never a van shot: the van is
 *  still lettered with the retired 347 number. */
export const shareablePhoto = (photos: WorkPhoto[]) =>
  photos.find((p) => !p.slug.startsWith('van-'));


/**
 * One representative photo per service, for the homepage service cards.
 * Chosen so the image genuinely depicts that work — a card showing the wrong
 * job is worse than no image.
 */
export const serviceCardPhoto: Record<string, string> = {
  'emergency-lockout-service': 'lockout-picked-front-door-knob',
  'lock-rekeying': 'brass-rim-lock-wood-door',
  'lock-replacement-and-repair': 'mortise-lock-wood-frame',
  'deadbolt-installation': 'brass-deadbolt-and-knob',
  'high-security-locks': 'church-door-service',
  'car-key-replacement': 'ford-key-fobs',
  'key-fob-and-remote-programming': 'chrysler-key-fobs',
  'smart-lock-installation': 'smart-deadbolt-keypad-front-door',
  'intercom-systems': 'stock-intercom-panel',
  'access-control-systems': 'keypad-access-control',
  'commercial-locksmith': 'panic-bar-exit-device-install',
  'commercial-lockout': 'commercial-exit-door-panic-bar',
  'storefront-lock-repair': 'commercial-exit-door-panic-bar',
  'panic-bar-installation': 'panic-bar-exit-device-install',
  'door-closer-repair': 'storefront-door-closer',
  'master-key-systems': 'brass-deadbolt-and-knob',
  'commercial-rekeying': 'commercial-exit-door-panic-bar',
  'key-duplication': 'ford-ranger-transponder-key',
  'car-lockout': 'jeep-smart-fob-replaced',
  'broken-key-extraction': 'ignition-cylinder-removed',
};

/** Pixel size of each /work original, for the <img> width/height. */
const NON_STANDARD_DIMS: Record<string, [number, number]> = {
  'lockout-picked-front-door-knob': [1200, 1702],
  'luxury-car-key-fob': [1200, 1800],
  'mortise-lock-wood-frame': [1200, 1830],
  'storefront-door-closer': [1200, 1722],
  'mortise-lock-metal-door-install': [1200, 2134],
  'ignition-cylinder-removed-van': [1200, 2133],
  'ford-flip-keys-new-and-old': [1200, 2133],
  'jimmy-proof-deadbolt-cream-door': [1200, 2133],
};
export const photoDims = (slug: string): [number, number] => NON_STANDARD_DIMS[slug] ?? [1200, 1600];

/** Own photographs only — nothing stock, nothing AI-generated. */
const own = (p: WorkPhoto) => !p.stock && !p.aiGenerated && p.slug !== 'van-interior-equipment';

/**
 * Homepage hero. Home and car jobs alternate so neither half of the business
 * is missing for long; the six car shots re-sent in Sep 2026 are all here.
 */
export const homeHeroPhotos: string[] = [
  'lockout-picked-front-door-knob',
  'chevrolet-smart-key-programmed',
  'jimmy-proof-deadbolt-apartment-door',
  'brass-deadbolt-and-knob',
  'jeep-key-programming-autel',
  'picking-lock-open-entry-door',
  'ford-super-duty-key-cut',
  'mortise-lock-wood-frame',
  'nissan-smart-key-fob',
  'smart-deadbolt-keypad-front-door',
  'jeep-smart-fob-replaced',
  'brass-rim-lock-wood-door',
  'ignition-cylinder-removed',
  'panic-bar-exit-device-install',
  'hyundai-keys-cut',
  'key-cutting-machine-in-van',
  'black-deadbolt-and-knob-set',
  'mercedes-eis-ignition-switch-key',
];

/** Curated orders where a service has more photos than a slideshow needs. */
const HERO_ORDER: Record<string, string[]> = {
  'car-key-replacement': [
    'ford-key-fobs',
    'ford-super-duty-key-cut',
    'hyundai-keys-cut',
    'jeep-key-programming-autel',
    'ignition-cylinder-removed',
    'nissan-smart-key-fob',
    'bmw-key-grille',
    'car-key-programming-dashboard',
    'key-cutting-machine-in-van',
    'honda-remote-keys-cut',
  ],
  'key-fob-and-remote-programming': [
    'chevrolet-smart-key-programmed',
    'chrysler-key-fobs',
    'jeep-smart-fob-replaced',
    'nissan-smart-key-fob',
    'jeep-key-programming-autel',
    'ford-key-fobs',
    'luxury-car-key-fob',
    'mazda-smart-keys-programmed',
    'mercedes-eis-ignition-switch-key',
  ],
  // No own intercom photograph yet: the entry keypad is the nearest real job.
  'intercom-systems': ['keypad-access-control'],
};

/**
 * Every photo a service hub's hero cycles through: its card photo first (so a
 * click lands on the picture that was clicked, wherever it is own work), then
 * the rest of its own photographs, up to eight.
 */
export const serviceHeroPhotos = (serviceSlug: string): string[] => {
  if (HERO_ORDER[serviceSlug]) return HERO_ORDER[serviceSlug];
  const card = serviceCardPhoto[serviceSlug];
  const rest = workPhotos
    .filter((p) => own(p) && p.services.includes(serviceSlug))
    .map((p) => p.slug);
  return [...new Set([card, ...rest])].filter((s) => own(photoBySlug(s)!)).slice(0, 8);
};

/** /car-keys/ covers every make, so it cycles one frame per badge. */
export const carKeysHubPhotos: string[] = [
  'jeep-key-programming-autel',
  'ford-super-duty-key-cut',
  'nissan-smart-key-fob',
  'hyundai-keys-cut',
  'chrysler-key-fobs',
  'bmw-key-grille',
  'jeep-smart-fob-replaced',
  'honda-remote-keys-cut',
  'mazda-smart-keys-programmed',
  'mercedes-eis-ignition-switch-key',
];

/** Every own photograph, for pages that rotate one hero by seed. */
export const ownPhotos: WorkPhoto[] = workPhotos.filter(own);
