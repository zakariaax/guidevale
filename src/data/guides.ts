import type { Guide } from "@/data/types";

export const guides: Guide[] = [
  {
    slug: "do-air-purifiers-help-with-mold",
    title: "Do air purifiers help with mold? What they catch and what they can't fix",
    description:
      "A HEPA air purifier catches mold spores floating in the air, but it does not stop mold growing. What the EPA says, what to do first, where a purifier helps, and which purifier features to skip.",
    dek: "A HEPA air purifier can catch mold spores in the air, so it can make a room with a mold problem easier to live in. It cannot dry a damp wall or kill mold on a surface. The EPA's answer to whether air cleaners solve mold problems is a plain no: fix the moisture first.",
    updated: "2026-12-16",
    minutes: 6,
    faqs: [
      {
        q: "Do air purifiers help with mold?",
        a: "Partly. A purifier with a true HEPA filter catches mold spores while they float in the air, which lowers how many you breathe. It does nothing to mold growing on a wall, a window frame or under a sink, and it does not lower humidity, so the mold keeps growing and releasing spores. The EPA says portable air cleaners do not solve mold problems.",
      },
      {
        q: "Does an air purifier kill mold?",
        a: "A HEPA filter traps spores; it does not kill them. Some models add a UV lamp, but the EPA notes that mold and bacterial spores usually need much more UV exposure than a typical home unit gives. Skip ozone generators sold as air cleaners: the EPA warns that ozone is a lung irritant.",
      },
      {
        q: "Should I use an air purifier or a dehumidifier for mold?",
        a: "For the cause, a dehumidifier, plus fixing any leak or wet spot. Mold needs moisture, and the EPA advises keeping indoor humidity below 60 percent, ideally 30 to 50. A purifier is the add-on that catches spores already in the air, for example in a basement or during cleanup.",
      },
      {
        q: "Can I run an air purifier while cleaning mold?",
        a: "Yes, it can help catch spores that cleaning stirs up. Run it on a high setting in the room and keep it going for a while afterwards. Follow the EPA's mold cleanup guidance for the cleaning itself, and for a patch bigger than about 10 square feet, the EPA suggests considering a professional.",
      },
      {
        q: "Do I need to change the filter after a mold problem?",
        a: "It is a good idea once the source is fixed and cleaned, because the old filter is holding spores you collected. Change it outdoors or straight into a bag, and put the old filter in the trash.",
      },
    ],
    sources: [
      { label: "EPA, Guide to Air Cleaners in the Home (2nd edition, PDF)", url: "https://www.epa.gov/sites/default/files/2018-07/documents/guide_to_air_cleaners_in_the_home_2nd_edition.pdf" },
      { label: "EPA, A Brief Guide to Mold, Moisture, and Your Home", url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home" },
      { label: "EPA, Mold Course Chapter 9: humidity targets", url: "https://www.epa.gov/mold/mold-course-chapter-9" },
      { label: "EPA, Residential Air Cleaners: A Technical Summary (UV and spores)", url: "https://19january2017snapshot.epa.gov/indoor-air-quality-iaq/residential-air-cleaners-second-edition-summary-available-information_.html" },
      { label: "ENERGY STAR, Dehumidifiers: capacity and sizing", url: "https://www.energystar.gov/products/dehumidifiers" },
    ],
    blocks: [
      {
        type: "p",
        text: "Short answer: an air purifier helps with mold spores in the air, not with mold itself. The EPA's own guide to air cleaners asks whether portable air cleaners and furnace filters can solve mold problems, and answers no, because they do not address the cause. The cause is moisture. Fix that first, then a purifier is a useful second step.",
      },
      { type: "h2", text: "What an air purifier does and doesn't do for mold" },
      {
        type: "table",
        caption: "A HEPA purifier against a mold problem",
        headers: ["Job", "Air purifier?", "What does it instead"],
        rows: [
          ["Catch spores floating in the air", "Yes, with a true HEPA filter", "-"],
          ["Lower a musty smell", "A little, with a real carbon filter", "Drying and cleaning the source"],
          ["Lower humidity", "No", "Dehumidifier, ventilation, air conditioning"],
          ["Remove mold growing on a surface", "No", "Cleaning, or replacing soaked materials"],
          ["Stop mold coming back", "No", "Fixing the leak or damp, keeping humidity down"],
        ],
      },
      { type: "h2", text: "Fix the moisture first" },
      {
        type: "p",
        text: "No mold grows without water. That is why the EPA calls moisture control the key to mold control, and why it warns that if you clean mold but leave the water problem, the mold will most likely come back. In practice:",
      },
      {
        type: "ul",
        items: [
          "Find the water: a leak under a sink, a damp basement wall, condensation on windows, a bathroom without a working fan.",
          "Dry wet materials quickly. The EPA says that if damp areas are dried within 24 to 48 hours, mold usually will not grow.",
          "Keep indoor humidity below 60 percent, ideally 30 to 50 percent, the EPA range. A cheap digital hygrometer tells you where you are.",
          "Clean small patches of mold off hard surfaces with detergent and water, and dry them. For mold covering more than about 10 square feet, the EPA suggests you may want a professional.",
        ],
      },
      {
        type: "callout",
        title: "Don't paint over it",
        text: "The EPA advises against painting or caulking over moldy surfaces. Clean the mold off and dry the surface first; the EPA notes that paint applied over moldy surfaces is likely to peel.",
      },
      { type: "h2", text: "Where an air purifier does help" },
      {
        type: "ul",
        items: [
          "During and after cleanup: scrubbing and removing moldy material throws spores into the air. A purifier on high in that room catches them while they settle.",
          "In a damp room you are still fixing: a basement waiting for a dehumidifier or a repair. The purifier lowers what you breathe in the meantime.",
          "For people with mold allergies: fewer spores in the bedroom air can mean fewer symptoms, alongside the moisture fixes. Ask a doctor about the allergy itself.",
          "Against outdoor mold spores that come in through open windows in damp seasons, just like pollen.",
        ],
      },
      { type: "h2", text: "Purifier or dehumidifier?" },
      {
        type: "p",
        text: "If you can only buy one machine for a damp, musty room, buy the dehumidifier: it works on the cause. ENERGY STAR rates dehumidifiers by how many pints of water they remove in 24 hours, and sizes them by the room's size and how damp it is. Set it to about 45 to 50 percent and let its humidistat do the rest. Add a purifier when you also want spores, dust and dander out of the air. The full comparison is in [Air purifier vs humidifier vs dehumidifier](/guides/air-purifier-vs-humidifier-vs-dehumidifier).",
      },
      { type: "h2", text: "What to look for in a purifier for mold" },
      {
        type: "ul",
        items: [
          "A true HEPA filter, not \"HEPA-type\". The difference is explained in [True HEPA vs HEPA-type](/guides/true-hepa-vs-hepa-type).",
          "Enough clean air for the room. Mold spores fall in the size range of dust and pollen, so check those two CADR numbers. The [size calculator](/tools/air-purifier-size-calculator) gives a target for your room.",
          "A carbon layer if the room smells musty. It helps with the smell while you fix the source, nothing more. See [Do you need a carbon filter?](/guides/do-you-need-a-carbon-filter-air-purifier).",
          "No ozone. The EPA warns that ozone generators sold as air cleaners produce a lung irritant. Ionizers and similar add-ons are optional at best; Winix's PlasmaWave can be switched off, as covered in [Winix PlasmaWave on or off](/guides/winix-plasmawave-on-or-off).",
          "Skip paying extra for a UV lamp for mold. The EPA notes that killing most mold spores usually takes far more UV than a typical home unit provides.",
        ],
      },
      { type: "h2", text: "Treat the filter as dirty" },
      {
        type: "p",
        text: "A HEPA filter holds the spores it catches; it does not kill them. Once the mold source is fixed and cleaned, a fresh filter is a sensible reset. Change the old one outdoors or straight into a bag, and put it in the trash. Normal schedules are in [How often to change an air purifier filter](/guides/how-often-to-change-air-purifier-filter).",
      },
      {
        type: "products",
        slugs: ["levoit-core-300-p", "winix-5530", "coway-airmega-400"],
        note: "True HEPA purifiers with a carbon layer, for a bedroom, a living room, and a large basement or open space.",
      },
    ],
  },
  {
    slug: "how-often-to-change-air-purifier-filter",
    title: "How often should you change an air purifier filter? Schedules by model",
    description:
      "Most HEPA filters last 6 to 12 months, carbon often less, and pre-filters need a clean every 2 to 4 weeks. The maker schedules for Levoit, Winix, Coway and Blueair, what shortens them, and why the filter light is only a timer.",
    dek: "Most air purifier filters need replacing every 6 to 12 months, and the pre-filter needs a quick clean every few weeks. The light on the machine is usually a timer, not a sensor, so your room and your nose matter as much as the calendar.",
    updated: "2026-12-11",
    minutes: 6,
    faqs: [
      {
        q: "How often should you change an air purifier filter?",
        a: "For most home purifiers, every 6 to 12 months for the HEPA filter. Carbon filters often need changing sooner, around every 6 months on many models. A washable pre-filter should be vacuumed or rinsed every 2 to 4 weeks. Always check your model's manual, since makers set different schedules.",
      },
      {
        q: "Is the filter light on an air purifier accurate?",
        a: "Usually it is a timer, not a sensor. Levoit, for example, describes its Check Filter light as timer-based: it turns on after a set number of running hours, whatever the filter actually looks like. Treat it as a reminder to check the filter, not proof that it is full.",
      },
      {
        q: "What happens if you don't change the air purifier filter?",
        a: "A clogged HEPA filter lets less air through, so the purifier cleans the room more slowly and may get louder. A full carbon filter stops absorbing smells, so odors linger even though the machine is running. Neither is dangerous, but you are paying for electricity and getting less clean air.",
      },
      {
        q: "Can I clean a HEPA filter instead of replacing it?",
        a: "Not a standard disposable HEPA filter. Water and brushing damage the fine fibers. Only filters the maker labels washable or permanent can be cleaned. The pre-filter in front of it is the part you clean.",
      },
      {
        q: "Do I need to change the filter more often with pets or smoke?",
        a: "Often, yes. Pet hair loads the pre-filter faster, and smoke, cooking and wildfire events fill both the HEPA and the carbon sooner. Washington State's health department suggests considering a new filter after poor air quality events, such as wildfire smoke.",
      },
    ],
    sources: [
      { label: "Levoit, Air Purifier Red Light: Causes, Meaning, and Easy Fixes", url: "https://levoit.com/blogs/levoit-blog/levoit-air-purifier-red-light" },
      { label: "Washington State Department of Health, Using a Portable Air Cleaner", url: "https://doh.wa.gov/pa/node/34393" },
      { label: "EPA, Guide to Air Cleaners in the Home", url: "https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home" },
      { label: "Levoit LV-H128 user manual, Care and Maintenance", url: "https://manualslib.com/manual/2080017/Levoit-Lv-H128.html?page=8" },
      { label: "Maker filter schedules: Levoit, Winix, Coway, and Blueair product pages and manuals" },
    ],
    blocks: [
      {
        type: "p",
        text: "Short answer: change the HEPA filter every 6 to 12 months, the carbon filter on many models about every 6 months, and clean the pre-filter every 2 to 4 weeks. The exact numbers depend on your model, so the table below gives the maker schedules for the purifiers on Guidevale.",
      },
      { type: "h2", text: "How often to change an air purifier filter, by model" },
      {
        type: "table",
        caption: "Maker schedules for typical home use. Heavy use shortens them.",
        headers: ["Purifier", "Main filter", "Carbon", "Pre-filter"],
        rows: [
          ["Levoit Core 300 / 300-P", "Every 6 to 8 months (one cartridge)", "Same cartridge", "Brush or vacuum about monthly"],
          ["Coway Mighty AP-1512HH", "True HEPA about every 12 months", "About every 6 months", "Clean every 2 to 4 weeks"],
          ["Winix 5530", "True HEPA about every 12 months", "About every 12 months (Filter Q set)", "Clean about every 14 days"],
          ["Blueair Blue Pure 211i Max", "Every 6 to 9 months (one cylinder)", "Same cylinder", "Wash or vacuum the fabric wrap"],
          ["Coway Airmega 400", "Two Max2 filters, about every 6 to 12 months", "Built into Max2", "Rinse or vacuum every couple of weeks"],
        ],
      },
      {
        type: "p",
        text: "Each model has its own page with the part number and steps: [Levoit Core 300 filters](/guides/levoit-core-300-filter-replacement), [Coway Mighty filters](/guides/coway-mighty-filter-replacement), and [Winix 5530 filters](/guides/winix-5530-filter-replacement).",
      },
      { type: "h2", text: "The filter light is usually a timer" },
      {
        type: "p",
        text: "On most purifiers the red or orange filter light does not measure anything. Levoit, for example, describes its Check Filter light as timer-based: it turns on after a set number of running hours, whether the filter is dirty or not, and Levoit calls it a reminder to check the filter rather than a signal to replace it at once. Levoit's manuals also say the reverse can happen: in a room with heavy pollution you may need a new filter even though the light is still off.",
      },
      {
        type: "callout",
        title: "Reset the light after every change",
        text: "Because the light counts hours, it keeps counting from the old filter until you reset it. Most models use a button you hold for about 3 seconds. Your manual and our model pages give the exact step.",
      },
      { type: "h2", text: "Signs your filter needs changing" },
      {
        type: "ul",
        items: [
          "Smells linger even on a high fan speed: the carbon is full. Odor is usually the first thing to go.",
          "The HEPA filter is gray or dark across its whole face, not just at the edges.",
          "Airflow from the top feels weaker than it used to at the same speed.",
          "The purifier sounds louder or strained at a speed that used to be quiet.",
          "Dust settles faster on surfaces in the room than it did with a fresh filter.",
        ],
      },
      { type: "h2", text: "What makes filters wear out faster" },
      {
        type: "ul",
        items: [
          "Pets: hair and dander load the pre-filter in days, not weeks. Clean it often and the HEPA lasts longer.",
          "Smoke: cigarette smoke and wildfire smoke fill both HEPA and carbon quickly. Washington State's health department suggests considering a filter change after any poor air quality or wildfire smoke event.",
          "Cooking: grease and smells load the carbon. A purifier near the kitchen often needs new carbon before the HEPA.",
          "Running it all day on high: the hours add up faster. Running 24/7 on auto or a low speed is usually the better balance.",
        ],
      },
      {
        type: "p",
        text: "If your home sees wildfire smoke, keep one spare filter on hand during the season, so you are not waiting for delivery when the air is worst. More on that in [Air purifier for wildfire smoke](/guides/air-purifier-wildfire-smoke).",
      },
      { type: "h2", text: "What you can clean and what you must replace" },
      {
        type: "table",
        caption: "General rule. Your manual has the final word.",
        headers: ["Part", "Clean it?", "Replace it?"],
        rows: [
          ["Mesh or fabric pre-filter", "Yes: vacuum or rinse, dry fully", "Rarely, only if torn"],
          ["Standard HEPA filter", "No: water and brushing damage it", "Yes, on the maker schedule"],
          ["Activated carbon filter", "No: washing does not restore it", "Yes, often sooner than HEPA"],
          ["Filter labeled washable or permanent", "Yes, as the maker describes", "Only if damaged"],
        ],
      },
      {
        type: "p",
        text: "The details are in [Can you wash a HEPA filter?](/guides/can-you-wash-a-hepa-filter) and [Do you need a carbon filter?](/guides/do-you-need-a-carbon-filter-air-purifier).",
      },
      { type: "h2", text: "Filters are part of the price" },
      {
        type: "p",
        text: "A replacement set is a yearly cost that lasts as long as you own the purifier, so compare it before you buy. A machine with one cheap cartridge every 6 to 8 months and a machine with a pricier set once a year can cost about the same over three years. Check today's filter price on Amazon for the models you are comparing, and add the electricity from [How much electricity does an air purifier use?](/guides/air-purifier-electricity-cost). The [running cost calculator](/tools/air-purifier-cost-calculator) adds both up for you.",
      },
      {
        type: "products",
        slugs: ["winix-5530", "coway-mighty-ap-1512hh", "levoit-core-300-p"],
        note: "Purifiers with clear filter schedules and widely sold replacements.",
      },
    ],
  },
  {
    slug: "levoit-core-300-filter-replacement",
    title: "Levoit Core 300 filter replacement: which filter, how often, and how to reset the light",
    description:
      "The Levoit Core 300, 300-P, 300S and 300S-P take the Core 300-P-RF filter. Levoit says replace it every 6 to 8 months. Which of the four versions to buy, how to change it, and how to reset the filter light.",
    dek: "One cartridge, replaced every 6 to 8 months, and a reset button you hold for 3 seconds. The only real choice is which of Levoit's four versions fits your room.",
    updated: "2026-12-10",
    minutes: 5,
    faqs: [
      {
        q: "What filter does the Levoit Core 300 use?",
        a: "The Core 300-P-RF, a 3-stage cylinder cartridge with a pre-filter, a fine particle filter, and activated carbon. Levoit's shop lists it for the Core 300-P, 300S-P and P350-P, and Levoit's answers on retailer pages confirm it also fits the original Core 300 and Core 300S.",
      },
      {
        q: "How often should I replace the Levoit Core 300 filter?",
        a: "Levoit recommends every 6 to 8 months. Smoke, pets, cooking, or running it all day on a high speed can shorten that, so replace it sooner if smells linger or the airflow feels weaker.",
      },
      {
        q: "How do I reset the filter light on a Levoit Core 300-P?",
        a: "With the purifier switched on, press and hold the Check Filter Indicator button for about 3 seconds until the light turns off. If it stays on, hold it a little longer.",
      },
      {
        q: "Can I wash the Levoit Core 300 filter?",
        a: "No. The pre-filter, the particle filter and the carbon are one cartridge, and Levoit says not to clean it with water or any liquid. You can brush or vacuum the outside gently, about once a month.",
      },
      {
        q: "Which Levoit Core 300 filter is best for pets or smoke?",
        a: "Levoit sells four versions that fit the same machine: Original, Pet Allergy, Toxin Absorber, and a 4-stage Smoke Remover. Pick Pet Allergy for fur and pet odor, Toxin Absorber or Smoke Remover for smoke, smog and cooking fumes, and Original for everyday dust and pollen.",
      },
    ],
    sources: [
      { label: "Levoit, Core 300 Series Original Filter", url: "https://levoit.com/products/core300-p-air-purifier-replacement-filter" },
      { label: "Levoit, Core 300-P Pet Allergy Filter", url: "https://levoit.com/products/core300-p-air-purifier-replacement-filter-pet-allergy" },
      { label: "Levoit, Core 300-P Toxin Absorber Filter", url: "https://levoit.com/products/core300-p-air-purifier-replacement-filter-toxin-absorber" },
      { label: "Levoit, Core 300-P 4-Stage Smoke Remover Filter", url: "https://levoit.com/products/core-300-p-4-stage-smoke-remover-replacement-filter" },
      { label: "Levoit, Air Purifier Red Light: Causes, Meaning, and Easy Fixes", url: "https://levoit.com/blogs/levoit-blog/levoit-air-purifier-red-light" },
      { label: "Levoit Core 300 user manual, Care and Maintenance" },
    ],
    blocks: [
      {
        type: "p",
        text: "The [Levoit Core 300-P](/products/levoit-core-300-p) and the rest of the Core 300 family use one cylinder cartridge that does all three jobs: a pre-filter on the outside, a fine particle filter in the middle, and a layer of activated carbon. When it is spent, you replace the whole cartridge. There is nothing to wash and nothing to mix and match.",
      },
      { type: "h2", text: "Which filter fits the Levoit Core 300?" },
      {
        type: "p",
        text: "The replacement is the Core 300-P-RF. Levoit's own shop lists it for the Core 300-P, Core 300S-P and Core P350-P. Levoit's answers on retailer pages confirm that the same filter fits the original Core 300 and the Core 300S. If you own the Eleva 300X, that is a different model with its own filter, so read [Levoit Core 300 vs 300S vs 300-P](/guides/levoit-core-300-models) first.",
      },
      {
        type: "ul",
        items: [
          "Fits: Core 300, Core 300-P, Core 300S, Core 300S-P, and Core P350.",
          "Filter: Core 300-P-RF, one 3-stage cartridge.",
          "Replace about every 6 to 8 months, per Levoit.",
          "Do not wash it. Brush or vacuum the outside about once a month.",
        ],
      },
      { type: "h2", text: "The four versions, and which one to buy" },
      {
        type: "p",
        text: "Levoit sells four cartridges that fit the same machine. The particle filter is the same idea in each. What changes is the carbon, which handles smells and gases.",
      },
      {
        type: "table",
        caption: "Levoit Core 300 replacement filters, per Levoit",
        headers: ["Version", "Stages", "Best for", "Replace"],
        rows: [
          ["Original", "3", "Everyday dust, pollen, and light odors", "Every 6 to 8 months"],
          ["Pet Allergy", "3", "Fur, dander, and pet smells", "Every 6 to 8 months"],
          ["Toxin Absorber", "3", "Smoke, smog, and household fumes (VOCs)", "Every 6 to 8 months"],
          ["Smoke Remover", "4, with a two-sided pre-filter", "Wildfire weeks, smokers, and heavy cooking", "Every 6 to 8 months"],
        ],
      },
      {
        type: "callout",
        title: "Smell is the carbon's job",
        text: "A particle filter can still be working when the carbon is full. If the room starts to smell stale after cooking or around the litter box, change the cartridge even if the light has not come on.",
      },
      { type: "h2", text: "How often to replace it" },
      {
        type: "p",
        text: "Levoit recommends a new cartridge every 6 to 8 months. That means one or two filters a year, so price a filter on the same day you price the machine. Change it sooner if you run the purifier all day on a high speed, have pets, cook a lot, or live with smoke. In a wildfire week a cartridge can fill in days, so keep a spare at home. For how much carbon matters, read [Do you need a carbon filter?](/guides/do-you-need-a-carbon-filter-air-purifier).",
      },
      { type: "h2", text: "How to change the filter" },
      {
        type: "ul",
        items: [
          "Unplug the purifier and turn it upside down.",
          "Twist the base cover to unlock it and lift it off.",
          "Pull out the old cartridge and vacuum any dust or hair left inside the housing.",
          "Take the new cartridge out of its plastic bag. A filter left in its bag blocks all the airflow.",
          "Slide the new cartridge in, put the cover back, and twist it to lock.",
          "Turn the purifier the right way up, plug it in, and reset the filter light.",
        ],
      },
      { type: "h2", text: "How to reset the filter light" },
      {
        type: "p",
        text: "On the Core 300-P, switch the purifier on, then press and hold the Check Filter Indicator button for about 3 seconds until the light turns off. Levoit's tip if it stays on: hold the button a little longer. You can also reset it this way if you changed the filter before the light came on. On the smart Core 300S and 300S-P, the VeSync app shows filter life as well. Follow your manual if the buttons on your unit look different.",
      },
      {
        type: "callout",
        title: "The light runs on time",
        text: "On the Core 300-P the filter light is a reminder based on use, not a sensor that measures the filter. Trust your nose and the airflow too: if the room smells stale or the purifier sounds the same but moves less air, change the cartridge.",
      },
      { type: "h2", text: "Genuine or third-party filters?" },
      {
        type: "p",
        text: "Cheaper cartridges that say they fit the Core 300 are everywhere. Levoit says its filter life indicator only works properly with its own filters, and that non-genuine filters can lower air quality. The bigger risk is fit: a cartridge that does not seal lets air slip around it instead of through it. If you try one, check that it sits as snugly as the original and that the cover locks without force.",
      },
      {
        type: "products",
        slugs: ["levoit-core-300-p"],
        note: "Budget one or two cartridges a year when you buy the machine.",
      },
      {
        type: "p",
        text: "Comparing running costs with other purifiers? Read [Winix 5530 filter replacement](/guides/winix-5530-filter-replacement) and [Coway Mighty filters](/guides/coway-mighty-filter-replacement). Not sure which Core 300 you own? Read [Levoit Core 300 vs 300S vs 300-P](/guides/levoit-core-300-models). Still choosing a size? Read [Match an air purifier to the room](/guides/air-purifier-room-size).",
      },
    ],
  },
  {
    slug: "air-purifier-vs-humidifier-vs-dehumidifier",
    title: "Air purifier vs humidifier vs dehumidifier: which one fixes your problem",
    description:
      "The difference between an air purifier, a humidifier, and a dehumidifier, which problems each one solves, the 30 to 50 percent humidity target, and when you need two of them.",
    dek: "A purifier removes particles and, with carbon, some odors. A humidifier adds moisture to dry air. A dehumidifier takes moisture out of damp air. None does another's job, so start with the problem, and a cheap hygrometer.",
    updated: "2026-12-03",
    minutes: 6,
    faqs: [
      {
        q: "Does an air purifier change humidity?",
        a: "No. An air purifier pulls air through filters and pushes it back out. It does not add or remove moisture. If your air feels dry or damp, you need a humidifier or a dehumidifier, not a purifier.",
      },
      {
        q: "What humidity should a home have?",
        a: "Health and safety agencies such as the EPA and the Consumer Product Safety Commission suggest keeping indoor relative humidity between about 30 and 50 percent, and below 60 percent. A digital hygrometer costs little and tells you where your home sits.",
      },
      {
        q: "Can I run an air purifier and a humidifier in the same room?",
        a: "Yes, but keep them a few feet apart and do not point the humidifier's mist at the purifier. Moisture can dampen the filter. Use distilled water in an ultrasonic humidifier so it does not throw mineral dust into the air for the purifier to catch.",
      },
      {
        q: "Which one helps with allergies?",
        a: "For airborne pollen, dust, and pet dander, an air purifier. For dust mites and mold, which thrive in damp air, a dehumidifier that keeps humidity at or below 50 percent helps most, often alongside a purifier. A humidifier set too high can make both worse.",
      },
    ],
    sources: [
      { label: "EPA, Use and Care of Home Humidifiers", url: "https://www.epa.gov/indoor-air-quality-iaq/use-and-care-home-humidifiers" },
      { label: "U.S. Consumer Product Safety Commission, Dirty Humidifiers May Cause Health Problems (PDF)", url: "https://www.cpsc.gov/s3fs-public/5046.pdf" },
      { label: "EPA, Guide to Air Cleaners in the Home", url: "https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home" },
    ],
    blocks: [
      {
        type: "p",
        text: "These three machines sit next to each other in the store and all promise better air, but they do different jobs. Buying the wrong one is common: a purifier for a musty basement, or a humidifier for a room that is already damp. Here is how to tell which problem you have.",
      },
      {
        type: "table",
        caption: "What each machine does",
        headers: ["Machine", "What it does", "Use it for", "It does not"],
        rows: [
          ["Air purifier", "Filters particles; carbon catches some odors", "Dust, pollen, pet dander, smoke, cooking smells", "Change humidity or fix mold at its source"],
          ["Humidifier", "Adds moisture to the air", "Dry winter air, dry skin and throat, static", "Clean the air"],
          ["Dehumidifier", "Removes moisture from the air", "Damp basements, musty smells, condensation, dust mites", "Filter fine particles"],
        ],
      },
      { type: "h2", text: "Step one: measure the humidity" },
      {
        type: "p",
        text: "Buy a digital hygrometer before you buy anything else. It costs less than a filter and settles the question in a day. Health agencies suggest keeping indoor relative humidity between about 30 and 50 percent, and below 60 percent. Below 30, the air feels dry. Above 50, dust mites thrive, and above 60, moisture starts to collect on cold surfaces, where mold can grow.",
      },
      { type: "h2", text: "Match the symptom to the machine" },
      {
        type: "table",
        caption: "Which one you need",
        headers: ["What you notice", "Likely problem", "What helps"],
        rows: [
          ["Sneezing, dust on surfaces, pet hair, smoke", "Particles in the air", "Air purifier"],
          ["Cooking or litter box smells", "Odor gases", "Air purifier with a real carbon filter"],
          ["Dry skin, cracked lips, static shocks, humidity under 30%", "Dry air", "Humidifier"],
          ["Musty smell, condensation on windows, humidity over 60%", "Damp air", "Dehumidifier, and find the source"],
          ["Allergies that are worse indoors, humidity over 50%", "Dust mites or mold", "Dehumidifier plus an air purifier"],
        ],
      },
      { type: "h2", text: "If you use a humidifier" },
      {
        type: "ul",
        items: [
          "Do not push humidity past 50 percent. The EPA warns that higher levels can encourage mold and other growth.",
          "Use distilled water in ultrasonic and cool-mist models. Tap water minerals come out as fine white dust that settles on furniture and gets breathed in.",
          "Empty and refill the tank daily, and clean it every few days, following the maker's instructions.",
          "Keep it a few feet from your air purifier, with the mist pointed away from the purifier's intake.",
        ],
      },
      { type: "h2", text: "If you use a dehumidifier" },
      {
        type: "p",
        text: "Set it to about 45 to 50 percent and let its built-in humidistat do the rest. A dehumidifier treats the symptom: if a room is damp because of a leak, poor ventilation, or a wet basement wall, fix that too. A purifier still helps in a damp room, because it catches mold spores and dust in the air, but it will not dry anything.",
      },
      {
        type: "callout",
        title: "A purifier cannot fix mold",
        text: "If you can see or smell mold, an air purifier will catch some spores in the air, but the mold keeps growing where it is. Clean it up, fix the moisture, then use a purifier and a dehumidifier to keep the air clear. More in [Do air purifiers help with mold?](/guides/do-air-purifiers-help-with-mold).",
      },
      { type: "h2", text: "When you need two" },
      {
        type: "p",
        text: "Many homes do best with a purifier year-round plus one humidity machine for the season: a humidifier for dry winters, a dehumidifier for humid summers or a basement. Size the purifier to the room with the [air purifier size calculator](/tools/air-purifier-size-calculator), and see [How to choose an air purifier](/guides/how-to-choose-an-air-purifier) for the rest.",
      },
      {
        type: "products",
        slugs: ["levoit-core-300-p", "winix-5530", "coway-mighty-ap-1512hh"],
        note: "Purifiers for a bedroom and a living room, each with a carbon layer.",
      },
      {
        type: "p",
        text: "For allergy season specifically, read [Air purifier for pollen season](/guides/air-purifier-pollen-season). For smells, read [Do you need the carbon filter?](/guides/do-you-need-a-carbon-filter-air-purifier).",
      },
    ],
  },
  {
    slug: "do-you-need-a-carbon-filter-air-purifier",
    title: "Do you need the carbon filter? Odors vs particles in an air purifier",
    description:
      "What the activated carbon filter in an air purifier does, why HEPA cannot catch odors, why the amount of carbon matters, when you need it, and how each purifier on our shelf handles odors.",
    dek: "HEPA catches particles. Smells are mostly gases, and gases pass straight through it. Activated carbon is what catches them, and how much carbon a purifier has matters more than whether the box says it has some.",
    updated: "2026-12-03",
    minutes: 6,
    faqs: [
      {
        q: "Does a HEPA filter remove odors?",
        a: "Not really. HEPA catches particles such as dust, pollen, and smoke particles. Most odors are gases, which pass through it. To reduce odors, a purifier needs activated carbon or another material designed to catch gases.",
      },
      {
        q: "Do I need a carbon filter if I only have allergies?",
        a: "Not for the allergy itself. Pollen, dust, and dander are particles, and the HEPA or particle filter does that work. A thin carbon layer does no harm, but you do not need to pay extra for a heavy carbon filter for allergies alone.",
      },
      {
        q: "How do I know when the carbon filter is used up?",
        a: "Carbon fills up as it catches odors, and there is no reliable indicator. The usual sign is that smells come back or linger longer than they used to. Replace it on the maker's schedule, or sooner in a home with smoke, cooking, or a litter box.",
      },
      {
        q: "Can an air purifier remove VOCs or smoke smell?",
        a: "Partly. A purifier with a good amount of carbon can reduce some odors and gases for a while. Thin carbon layers saturate quickly, and no home purifier removes every gas. There is also no standard test or rating for gas removal, unlike CADR for particles.",
      },
    ],
    sources: [
      { label: "EPA, Guide to Air Cleaners in the Home", url: "https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home" },
      { label: "California Air Resources Board, Indoor Air Cleaners for Removal of Odors and Gases", url: "https://ww2.arb.ca.gov/node/45676" },
      { label: "Maker specifications for each purifier: Levoit, Winix, Coway, and Blueair product pages and manuals" },
    ],
    blocks: [
      {
        type: "p",
        text: "Nearly every purifier listing mentions a carbon filter, and most people assume it is what makes the room smell fresh. Sometimes it does. Often it is a thin layer that helps for a few weeks. Here is what carbon does, and when it is worth caring about.",
      },
      { type: "h2", text: "Particles vs gases" },
      {
        type: "p",
        text: "Air pollution indoors comes in two kinds. Particles are tiny solid or liquid bits: dust, pollen, pet dander, mold spores, and the soot in smoke. A HEPA or particle filter catches them. Gases are molecules floating free: cooking smells, litter box ammonia, VOCs from paint and cleaners, and the smell part of smoke. HEPA filters cannot remove gases, which pass right through the filter material. Catching them takes a different material, usually activated carbon.",
      },
      {
        type: "table",
        caption: "Which filter handles what",
        headers: ["Problem", "Mostly", "What catches it"],
        rows: [
          ["Dust, pollen, pet dander", "Particles", "HEPA or particle filter"],
          ["Wildfire smoke haze", "Particles, plus odor gases", "HEPA first, carbon for the smell"],
          ["Cooking smells", "Gases, plus grease particles", "Carbon, plus a range hood"],
          ["Litter box smell", "Gases (ammonia)", "Carbon"],
          ["New furniture or paint smell", "Gases (VOCs)", "Carbon, plus fresh air"],
        ],
      },
      { type: "h2", text: "Why the amount of carbon matters" },
      {
        type: "p",
        text: "Carbon works by trapping gas molecules on a huge internal surface. Once that surface fills up, it stops working. A thin carbon sheet or a light dusting of carbon on a mesh can reduce odors for a short time, then saturates. Thicker beds of pellets last longer and do more. The EPA notes that activated carbon filters can be effective if there is a large amount of material in the filter, and California's air board says the same: more carbon works better and lasts longer than a thin layer.",
      },
      {
        type: "callout",
        title: "There is no CADR for smells",
        text: "CADR measures particles only. There is no widely used rating for how well a home purifier removes odors or gases, so a maker's odor claims are hard to compare. Look at how much carbon there is, and how often the maker says to replace it.",
      },
      { type: "h2", text: "When the carbon filter matters" },
      {
        type: "ul",
        items: [
          "You need it for a litter box, cooking in an open plan, smoke smell, or a strong-smelling dog. See [Air purifier for litter box smell](/guides/air-purifier-litter-box-smell) and [Air purifier for cooking smells](/guides/air-purifier-cooking-smells-open-kitchen).",
          "It is a bonus, not the point, for allergies, dust, and pollen. Choose on CADR instead.",
          "It will not fix a smell at its source. Clean the litter box, use the range hood, and open a window when you can.",
        ],
      },
      { type: "h2", text: "How the purifiers on our shelf handle odors" },
      {
        type: "ul",
        items: [
          "[Levoit Vital 200S](/products/levoit-vital-200s): a layer of pelleted activated carbon in its single cartridge, aimed at pet homes.",
          "[Winix 5530](/products/winix-5530): a carbon layer replaced together with the True HEPA, plus a washable pre-filter.",
          "[Coway Mighty](/products/coway-mighty-ap-1512hh): a separate deodorizing filter that Coway suggests replacing more often than the HEPA.",
          "[Coway Airmega 400](/products/coway-airmega-400): two Max2 filters combining carbon and True HEPA, one on each side.",
          "[Levoit Core 300-P](/products/levoit-core-300-p): carbon in the cylinder, with stronger odor cartridges sold separately.",
          "[Levoit Core 200S](/products/levoit-core-200s): a small carbon layer. Fine for a nursery or desk, not for strong smells.",
        ],
      },
      {
        type: "products",
        slugs: ["levoit-vital-200s", "coway-airmega-400", "winix-5530"],
        note: "Purifiers with more substantial carbon for odors, for a medium room, a large room, and a living room.",
      },
      {
        type: "p",
        text: "Carbon is not washable; replace it when smells come back. More on that in [Can you wash a HEPA filter?](/guides/can-you-wash-a-hepa-filter). Not sure whether your problem is the air or the humidity? Read [Air purifier vs humidifier vs dehumidifier](/guides/air-purifier-vs-humidifier-vs-dehumidifier).",
      },
    ],
  },
  {
    slug: "can-you-wash-a-hepa-filter",
    title: "Can you wash a HEPA filter? How to clean one the right way",
    description:
      "Why you should not wash or rinse a HEPA filter, how to clean a HEPA filter safely, whether you can wash a carbon filter, how to clean a pre-filter, and when to replace the main filter instead.",
    dek: "Water damages the fine fibers that make a HEPA filter work, and a damp filter can grow mold. Wash the pre-filter, vacuum the outside of the main filter if the maker allows it, and replace the HEPA on schedule.",
    updated: "2026-12-05",
    minutes: 6,
    faqs: [
      {
        q: "How do you clean a HEPA filter?",
        a: "Unplug the purifier, take the filter outside, and remove loose dust by tapping the frame gently or vacuuming the intake side with a soft brush on low suction. Do not press into the pleats and do not use water, unless the label says washable or permanent. If the filter is grey all over or smells, replace it.",
      },
      {
        q: "Can you wash a HEPA filter with water?",
        a: "No, unless the maker clearly labels it washable or permanent. Water can damage the dense fibers and the glue that seals the filter, which lets particles slip through, and a filter that stays damp can grow mold. Replace a standard HEPA filter instead of washing it.",
      },
      {
        q: "Can you vacuum a HEPA filter to make it last longer?",
        a: "Lightly vacuuming the outside can remove loose dust and fur, and some makers allow it. It will not restore a filter that is full of fine particles, and pressing the nozzle into the pleats can damage them. Check the manual first.",
      },
      {
        q: "Which parts of an air purifier can be washed?",
        a: "Usually the pre-filter, a mesh or fabric layer that catches hair and large dust. Several purifiers have one: the Coway Mighty, the Coway Airmega 400, and the Blueair 211i Max's fabric sleeve. Let it dry fully before putting it back. Carbon and HEPA filters are replaced, not washed.",
      },
      {
        q: "Can you wash the carbon filter?",
        a: "Generally no. Water does not restore activated carbon once it has filled up with odors, and it can damage the layer. Replace it when smells start coming back. A few models sell a carbon layer marked washable; follow that maker's instructions only.",
      },
    ],
    sources: [
      { label: "EPA, What is a HEPA filter?", url: "https://www.epa.gov/indoor-air-quality-iaq/what-hepa-filter" },
      { label: "EPA, Guide to Air Cleaners in the Home", url: "https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home" },
      { label: "Owner's manuals for each purifier (filter care sections): Levoit, Winix, Coway, and Blueair" },
    ],
    blocks: [
      {
        type: "p",
        text: "Replacement filters cost money, so it is tempting to rinse the old one and put it back. For the HEPA filter, that is a mistake. The good news is that the parts of a purifier you are meant to clean can stretch the life of the parts you are not.",
      },
      { type: "h2", text: "Why water ruins a HEPA filter" },
      {
        type: "p",
        text: "A HEPA filter is a dense mat of very fine fibers, folded into pleats and sealed into its frame. It works because those fibers catch particles as air weaves through them. Water can mat the fibers together, tear them, or loosen the seal around the edge, which lets air go around the filter instead of through it. A filter that stays damp can also grow mold, which you would then be blowing around the room. The rule is simple: unless the label says washable or permanent, do not wet it.",
      },
      {
        type: "table",
        caption: "What to clean and what to replace",
        headers: ["Part", "What to do", "How often"],
        rows: [
          ["Pre-filter (mesh or fabric)", "Vacuum, or rinse and dry fully, if the maker allows", "Every 2 to 4 weeks, weekly with pets"],
          ["HEPA filter", "Replace. A light vacuum of the outside only if the manual allows", "About 6 to 12 months on most models"],
          ["Carbon filter", "Replace when smells come back", "Often with the HEPA, sometimes sooner"],
          ["Housing and grilles", "Wipe with a dry or slightly damp cloth, unplugged", "Monthly"],
        ],
      },
      { type: "h2", text: "How to clean a HEPA filter the right way" },
      {
        type: "p",
        text: "You can clean a standard HEPA filter, but only dry and only on the outside. That removes the loose layer of dust and fur that sits on the surface. It does not remove the fine particles trapped deep inside, so cleaning stretches a filter's life a little; it does not reset it.",
      },
      {
        type: "ul",
        items: [
          "Unplug the purifier and take the filter out. Do it outside or over a bin, because dust will fall.",
          "Tap the frame gently against your hand to shake loose dust off the surface.",
          "Vacuum the side that faces the room (the intake side) with a soft brush attachment on low suction. Move along the pleats, never into them.",
          "No water, no soap, no compressed air. Air blasts and pressure can tear the fibers.",
          "Put it back the right way round. Most filters have an arrow or a tab that shows which side faces out.",
          "Replace it if it is grey all over, smells musty, or the purifier still runs loud and slow after cleaning.",
        ],
      },
      {
        type: "callout",
        title: "Washable or permanent HEPA is different",
        text: "A few purifiers use a filter labeled washable or permanent. Only those can be rinsed, and only the way the manual says: usually cold water, no soap, and a full day to dry before it goes back in. If the label does not say washable, treat it as not washable.",
      },
      { type: "h2", text: "Can you wash a carbon filter?" },
      {
        type: "p",
        text: "No, in almost every purifier. Activated carbon traps odor and gas molecules in its pores, and water does not empty them, so a washed carbon filter does not smell-proof the room again. Water can also make the carbon clump or crumble. Replace it when smells start coming back. A few models sell a carbon layer marked washable; follow that maker's instructions only. For how carbon works, read [Do you need a carbon filter in an air purifier?](/guides/do-you-need-a-carbon-filter-air-purifier).",
      },
      { type: "h2", text: "How to clean a pre-filter" },
      {
        type: "ul",
        items: [
          "Unplug the purifier before opening it.",
          "Vacuum the pre-filter with a brush attachment, or rinse it under lukewarm water if the manual says it is washable.",
          "Let it dry completely, a few hours at least, before putting it back. Never run the purifier with a wet filter.",
          "Check the main filter while you are there. If it is dark grey all over, it is due.",
        ],
      },
      { type: "h2", text: "What that means on our shelf" },
      {
        type: "ul",
        items: [
          "[Coway Mighty](/products/coway-mighty-ap-1512hh): washable pre-filter; the carbon and HEPA are replaced. See [Coway Mighty filters: what to replace, and when](/guides/coway-mighty-filter-replacement).",
          "[Coway Airmega 400](/products/coway-airmega-400): two washable pre-filters; the two Max2 filters are replaced.",
          "[Winix 5530](/products/winix-5530): washable pre-filter; the carbon and True HEPA are replaced together. See [Winix 5530 filter replacement](/guides/winix-5530-filter-replacement).",
          "[Blueair Blue Pure 211i Max](/products/blueair-blue-pure-211i-max): the fabric sleeve can be vacuumed or washed; the main filter is replaced.",
          "[Levoit Core 300-P](/products/levoit-core-300-p) and [Core 200S](/products/levoit-core-200s): the pre-filter is part of the cylinder cartridge. Brush or vacuum the outside gently; do not wash the cartridge. See [Levoit Core 300 filter replacement](/guides/levoit-core-300-filter-replacement).",
        ],
      },
      {
        type: "callout",
        title: "Make filters last longer without washing them",
        text: "Clean the pre-filter often, keep the purifier off the floor's dustiest spot, run it on a steady low speed instead of high, and close the door to the room it is cleaning. Smoke, pets, and cooking shorten filter life the most.",
      },
      {
        type: "p",
        text: "Counting the cost of filters before you buy? It is part of the price, as [How to choose an air purifier](/guides/how-to-choose-an-air-purifier) explains. For what the HEPA label means in the first place, read [True HEPA vs HEPA-type](/guides/true-hepa-vs-hepa-type).",
      },
    ],
  },
  {
    slug: "true-hepa-vs-hepa-type",
    title: "True HEPA vs \"HEPA-type\": what the label on an air purifier means",
    description:
      "What True HEPA means, why HEPA-type, HEPA-like, and HEPA-grade are not the same thing, what the 99.97 percent figure measures, and why CADR matters more than the filter label.",
    dek: "HEPA is a standard, not a brand: in the US, a filter that catches at least 99.97 percent of 0.3-micron particles. Labels like HEPA-type and HEPA-like borrow the word without the promise. Even a true HEPA filter only helps if the purifier moves enough air.",
    updated: "2026-12-02",
    minutes: 5,
    faqs: [
      {
        q: "What does True HEPA mean?",
        a: "In the US, HEPA follows the Department of Energy definition: a filter that removes at least 99.97 percent of particles 0.3 microns in size. True HEPA is a marketing phrase used to say a filter meets that standard, as opposed to HEPA-type or HEPA-like filters that may not.",
      },
      {
        q: "Is a HEPA-type filter bad?",
        a: "Not necessarily bad, but unverified. HEPA-type, HEPA-like, and HEPA-style have no standard behind them, so the filter may catch far less than 99.97 percent at 0.3 microns. Look at the purifier's CADR, which is tested, rather than the filter label.",
      },
      {
        q: "Why is 0.3 microns used for HEPA?",
        a: "Particles around 0.3 microns are the hardest for this kind of filter to catch. Larger particles hit the fibers, and smaller ones bounce around and stick. Rating a filter at its weakest size means it catches at least 99.97 percent of particles both larger and smaller.",
      },
      {
        q: "Is HEPA more important than CADR?",
        a: "No. HEPA tells you how well the filter catches particles in the air that passes through it. CADR tells you how much cleaned air the whole purifier delivers to the room. A HEPA filter in a weak purifier still leaves the room under-cleaned.",
      },
    ],
    sources: [
      { label: "EPA, What is a HEPA filter?", url: "https://www.epa.gov/indoor-air-quality-iaq/what-hepa-filter" },
      { label: "EPA, Guide to Air Cleaners in the Home", url: "https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home" },
      { label: "Maker specifications for each purifier: Levoit, Winix, Coway, and Blueair product pages and manuals" },
    ],
    blocks: [
      {
        type: "p",
        text: "Purifier listings are full of HEPA: True HEPA, HEPA-type, HEPA-grade, H13 HEPA, medical-grade. Some of these words mean something specific. Others mean nothing at all. Here is how to read them, and why the label is only half the story.",
      },
      { type: "h2", text: "What HEPA actually means" },
      {
        type: "p",
        text: "HEPA stands for high-efficiency particulate air. The EPA describes it as a pleated mechanical filter, officially defined by the US Department of Energy, that can theoretically remove at least 99.97 percent of dust, pollen, mold, bacteria, and other airborne particles of 0.3 microns. That size is the hardest for the filter to catch, so a filter rated there does even better on larger and smaller particles.",
      },
      {
        type: "table",
        caption: "Common filter labels, decoded",
        headers: ["Label", "What it means", "What to check"],
        rows: [
          ["HEPA or True HEPA", "Claims to meet the 99.97 percent at 0.3 microns standard", "The purifier's CADR"],
          ["H13 or H14", "European HEPA classes, stricter than H10–H12", "The purifier's CADR"],
          ["HEPA-type, HEPA-like, HEPA-style", "No standard. Borrowed word", "CADR and independent tests"],
          ["HEPA-grade", "Maker's wording, not a standard", "CADR and the maker's filter spec"],
          ["Medical-grade", "Marketing phrase, no standard", "Ignore it; check CADR"],
        ],
      },
      { type: "h2", text: "The filter is only half the story" },
      {
        type: "p",
        text: "A filter's rating describes the air that goes through it. What cleans a room is how much air the purifier pushes through that filter, and whether the filter is sealed so air cannot leak around it. That is what CADR measures, for smoke, dust, and pollen. A True HEPA filter in a small, weak purifier leaves a big room dirty. A well-built purifier with a strong CADR cleans the room, whatever adjective the box uses.",
      },
      {
        type: "callout",
        title: "The two numbers to look for",
        text: "First the CADR, ideally verified by AHAM, then the room size at about 4.8 air changes an hour. Those tell you whether the purifier fits your room. Our [air purifier size calculator](/tools/air-purifier-size-calculator) works out the CADR your room needs.",
      },
      { type: "h2", text: "How the purifiers on our shelf describe their filters" },
      {
        type: "ul",
        items: [
          "[Winix 5530](/products/winix-5530): True HEPA, with a carbon layer and a washable pre-filter.",
          "[Coway Mighty](/products/coway-mighty-ap-1512hh) and [Coway Airmega 400](/products/coway-airmega-400): True HEPA combined with activated carbon.",
          "[Levoit Core 300-P](/products/levoit-core-300-p): Levoit calls its filter HEPA-grade, a sealed cylinder with carbon. Judge it by its CADR of 143 for smoke, which fits a small bedroom.",
          "[Blueair Blue Pure 211i Max](/products/blueair-blue-pure-211i-max): a particle filter plus electrostatic charging, rated at a CADR of 410.",
        ],
      },
      {
        type: "p",
        text: "In every case, the CADR on each product page is the number that tells you how well it will clean your room. For the full buying checklist, read [How to choose an air purifier](/guides/how-to-choose-an-air-purifier). For filter care, read [Can you wash a HEPA filter?](/guides/can-you-wash-a-hepa-filter).",
      },
    ],
  },
  {
    slug: "air-purifier-electricity-cost",
    title: "How much electricity does an air purifier use? Monthly cost by model",
    description:
      "How much electricity an air purifier uses (about 35 to 80 watts, 27 to 55 kWh a month at full power), what it costs per month for seven popular models, how to work out your own cost, and how to lower it.",
    dek: "Even at full power around the clock, the purifiers on our shelf cost roughly $5 to $10 a month to run at the average US electricity price. On the low speeds most people use day to day, it is far less.",
    updated: "2026-12-05",
    minutes: 5,
    faqs: [
      {
        q: "How much electricity does an air purifier use?",
        a: "About 35 to 80 watts at full speed for the home purifiers we cover, and much less on low. At full speed around the clock that is roughly 27 to 55 kilowatt-hours a month.",
      },
      {
        q: "Do air purifiers use a lot of electricity?",
        a: "No. The purifiers we cover draw between about 37 and 77 watts at most. At about 18 cents per kilowatt-hour, the US average for 2026, that is roughly $5 to $10 a month at full power, running all day, every day. On low speeds the cost is much lower.",
      },
      {
        q: "How do I calculate an air purifier's running cost?",
        a: "Multiply the watts by the hours it runs per day, divide by 1,000 to get kilowatt-hours, then multiply by your electricity price per kilowatt-hour. For a month, multiply by 30. For example, 56 watts for 24 hours is 1.34 kWh a day, or about 40 kWh a month.",
      },
      {
        q: "Is it cheaper to run a purifier on low all day or on high for a few hours?",
        a: "Usually on low all day. Fan power rises steeply with speed, so a low setting uses a small fraction of the maximum, and running continuously keeps the air clean instead of catching up. It is also quieter and easier on the filter.",
      },
      {
        q: "Do filters cost more than electricity?",
        a: "Often, yes. Over a year, replacement filters can cost as much as or more than the electricity, especially for models that use two filters or in homes with smoke or pets. Check the filter price before you buy.",
      },
    ],
    sources: [
      { label: "U.S. Energy Information Administration, Short-Term Energy Outlook: Electricity", url: "https://www.eia.gov/outlooks/steo/report/elec_coal_renew.php" },
      { label: "Maker specifications for each purifier: Levoit, Winix, Coway, and Blueair product pages and manuals" },
    ],
    blocks: [
      {
        type: "p",
        text: "An air purifier is meant to run all day, so it is fair to ask what that does to the power bill. The short answer: not much. A purifier uses about as much power as a single bright light bulb at full speed, and much less on the low settings it spends most of its time on.",
      },
      { type: "h2", text: "How much electricity does an air purifier use?" },
      {
        type: "p",
        text: "A home air purifier uses about 35 to 80 watts at full speed, and much less on low. Run at full speed all day, every day, that is about 27 to 55 kilowatt-hours a month, or roughly $5 to $10 at the average US price of about 18 cents per kilowatt-hour.",
      },
      {
        type: "ul",
        items: [
          "Smallest models on our shelf: 37 watts at most, about 27 kWh a month at full power around the clock.",
          "Large-room models: 65 to 77 watts at most, about 47 to 55 kWh a month.",
          "On low or auto, the real use is a fraction of these figures, because fan power drops steeply as the speed drops.",
        ],
      },
      { type: "h2", text: "Do air purifiers use a lot of electricity?" },
      {
        type: "p",
        text: "No. Even the most power-hungry purifier we cover draws less than an old 100-watt light bulb at full speed, and far less than a space heater, which can draw around 1,500 watts. For most homes, a purifier adds a few dollars a month to the bill, and replacement filters usually cost more over a year than the electricity does.",
      },
      { type: "h2", text: "Worst-case monthly cost by model" },
      {
        type: "p",
        text: "The table assumes the maximum power each maker lists, running 24 hours a day for 30 days, at 18 cents per kilowatt-hour, close to the US average residential price the EIA expects for 2026. Your real cost will be lower, because nobody runs a purifier on its top speed all day.",
      },
      {
        type: "table",
        caption: "Electricity at full power, 24/7, 18 cents per kWh",
        headers: ["Purifier", "Power at most", "kWh per month", "Per month", "Per year"],
        rows: [
          ["Levoit Core 200S", "37 W", "About 27", "About $4.80", "About $58"],
          ["Blueair Blue Pure 211i Max", "46 W", "About 33", "About $6.00", "About $72"],
          ["Levoit Vital 200S", "50 W", "About 36", "About $6.50", "About $79"],
          ["Levoit Core 300-P", "56 W", "About 40", "About $7.30", "About $88"],
          ["Winix 5530", "65 W", "About 47", "About $8.40", "About $102"],
          ["Coway Airmega 400", "66 W", "About 48", "About $8.60", "About $104"],
          ["Coway Mighty", "77 W", "About 55", "About $10.00", "About $121"],
        ],
      },
      { type: "h2", text: "Work out your own cost" },
      {
        type: "p",
        text: "Watts × hours per day ÷ 1,000 = kilowatt-hours per day. Multiply by your price per kilowatt-hour from your bill, then by 30 for a month. Prices vary a lot by state, from under 12 cents to over 40, so your own bill is the number to use. The [air purifier running cost calculator](/tools/air-purifier-cost-calculator) does the math and adds the filters.",
      },
      { type: "h2", text: "How to spend less" },
      {
        type: "ul",
        items: [
          "Buy the right size. A purifier sized for the room can run on low and still keep up. An undersized one runs on high and costs more.",
          "Use auto mode. A sensor runs the fan fast only when the air needs it.",
          "Close the door to the room you are cleaning.",
          "Keep the pre-filter clean. A clogged filter makes the fan work harder for less air.",
          "Count filters too. Over a year, replacement filters often cost as much as the electricity.",
        ],
      },
      {
        type: "callout",
        title: "Efficiency is CADR per watt",
        text: "The Blueair 211i Max lists a CADR of 410 on 46 watts, while the Coway Mighty lists 233 on 77 watts. If running cost matters, compare how much clean air each purifier delivers for the power it draws, not just the watts.",
      },
      {
        type: "products",
        slugs: ["levoit-core-200s", "blueair-blue-pure-211i-max", "levoit-core-300-p"],
        note: "The lowest power draws on our shelf, for a small room, a big room, and a bedroom.",
      },
      {
        type: "p",
        text: "Wondering whether to leave it on all day? Read [Should you run an air purifier 24/7?](/guides/should-you-run-an-air-purifier-24-7). To size it properly first, use the [air purifier size calculator](/tools/air-purifier-size-calculator).",
      },
    ],
  },
  {
    slug: "should-you-run-an-air-purifier-24-7",
    title: "Should you run an air purifier 24/7? Noise, power, and filter life",
    description:
      "Whether to leave an air purifier on all the time: why continuous running works better, what it costs in electricity and filters, how to keep it quiet at night, and when it is fine to turn it off.",
    dek: "Yes, for most homes. A purifier cleans by changing the room's air over and over, and particles keep coming in. Run it all day on auto or low, use sleep mode at night, and it costs little and stays quiet.",
    updated: "2026-12-02",
    minutes: 5,
    faqs: [
      {
        q: "Is it OK to leave an air purifier on all the time?",
        a: "Yes. Purifiers are designed to run continuously, and that is when they work best. Running all day on auto or a low speed keeps the air clean, costs little in electricity, and is quieter than running on high for short periods.",
      },
      {
        q: "Does running an air purifier 24/7 wear out the filter faster?",
        a: "The filter fills based on how much dirt it catches, so a cleaner room means a slower-filling filter. Running on low instead of high also spreads the load. Expect to replace main filters roughly on the maker's schedule, sooner with smoke or pets.",
      },
      {
        q: "Should I turn off my air purifier when I leave the house?",
        a: "You can, but leaving it on low or auto means the room is clean when you get back. If you turn it off, switch it on high for half an hour when you return, then back to auto.",
      },
      {
        q: "Is it safe to run an air purifier overnight?",
        a: "Yes, for a filter-based purifier in good condition. Use sleep mode, keep the cord and intake clear, and avoid ozone generators entirely. If your model has an ionizer you can switch off, you can choose to turn it off at night.",
      },
    ],
    sources: [
      { label: "EPA, Guide to Air Cleaners in the Home", url: "https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home" },
      { label: "Maker specifications for each purifier: Levoit, Winix, Coway, and Blueair product pages and manuals" },
    ],
    blocks: [
      {
        type: "p",
        text: "A purifier is not like a fan you switch on when you feel hot. Dust, pollen, dander, and smoke keep coming in through doors, clothes, pets, and cooking. A purifier that runs now and then is always catching up. One that runs all day keeps the room clean.",
      },
      { type: "h2", text: "Why continuous running works better" },
      {
        type: "p",
        text: "Room sizes for purifiers assume about 4.8 air changes an hour, meaning the purifier pushes the room's whole volume of air through its filters nearly five times every hour. That rate keeps particle levels low only while the machine is running. Turn it off and levels start climbing back within an hour or two.",
      },
      {
        type: "table",
        caption: "A simple daily routine",
        headers: ["When", "Setting", "Why"],
        rows: [
          ["Day", "Auto, or low to medium", "Keeps up as particles come in"],
          ["Cooking, cleaning, smoke", "High for 30 to 60 minutes", "Clears a spike quickly"],
          ["Night", "Sleep mode, display off", "Quiet and dark, still cleaning"],
          ["Away for the day", "Low or auto", "The room is clean when you return"],
        ],
      },
      { type: "h2", text: "What it costs" },
      {
        type: "p",
        text: "At full power, the purifiers on our shelf cost about $5 to $10 a month to run around the clock at average US electricity prices, and much less on low. The breakdown by model is in [How much electricity does an air purifier use?](/guides/air-purifier-electricity-cost).",
      },
      { type: "h2", text: "Keeping it quiet at night" },
      {
        type: "p",
        text: "A purifier sized for the room can stay on sleep mode overnight and still keep up. The small Levoits list 24 to 27 dB in sleep mode. If yours is loud at night, it may be too small for the room and running too fast. Check with the [air purifier size calculator](/tools/air-purifier-size-calculator), and read [Is the Levoit Core 300-P quiet enough to sleep with?](/guides/levoit-core-300-p-noise).",
      },
      { type: "h2", text: "Filter life" },
      {
        type: "p",
        text: "Running all day does not burn through filters the way people fear. A filter fills with what it catches, and in a room that stays clean there is less to catch at any moment. Clean the pre-filter every few weeks so the main filter does not clog early, and replace the main filter on schedule. Do not wash it: see [Can you wash a HEPA filter?](/guides/can-you-wash-a-hepa-filter).",
      },
      {
        type: "products",
        slugs: ["levoit-core-300-p", "winix-5530", "coway-mighty-ap-1512hh"],
        note: "Purifiers with sleep modes for a bedroom and a living room.",
      },
      {
        type: "p",
        text: "Where you place it matters as much as how long it runs. See [Where to put an air purifier in a bedroom](/guides/where-to-put-an-air-purifier-in-a-bedroom).",
      },
    ],
  },
  {
    slug: "where-to-put-an-air-purifier-in-a-bedroom",
    title: "Where to put an air purifier in a bedroom (and where not to)",
    description:
      "The best place for an air purifier in a bedroom: distance from the bed, clearance around the intake, floor or table, which spots to avoid, and how to keep it quiet and safe at night.",
    dek: "Put it a few feet from the bed, with a foot of clear space around the intake, where nothing blocks the airflow and the outlet does not blow on your face. Then close the door.",
    updated: "2026-12-02",
    minutes: 5,
    faqs: [
      {
        q: "How far should an air purifier be from the bed?",
        a: "About 3 to 6 feet is a good range. Close enough that it cleans the air around your head, far enough that the outlet does not blow directly on you and the fan noise is softer.",
      },
      {
        q: "Should an air purifier be on the floor or on a table?",
        a: "Most purifiers are designed to stand on the floor, which suits tower and cylinder models. A small purifier like the Levoit Core 200S can sit on a dresser or nightstand if it is stable. Either way, keep the intake clear.",
      },
      {
        q: "Can I put an air purifier in a corner?",
        a: "It is better not to. A corner blocks air on two sides and traps the purifier's airflow. If the room leaves no choice, pull it out at least a foot from both walls.",
      },
      {
        q: "Should the bedroom door be open or closed?",
        a: "Closed. A purifier is sized for one room. With the door open, it tries to clean the hallway and the rest of the home, and the bedroom ends up less clean.",
      },
    ],
    sources: [
      { label: "EPA, Guide to Air Cleaners in the Home", url: "https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home" },
      { label: "Maker specifications for each purifier: Levoit, Winix, Coway, and Blueair product pages and manuals" },
    ],
    blocks: [
      {
        type: "p",
        text: "Where you put a purifier changes how well it cleans the air you breathe while you sleep. You do not need a perfect spot, just a few rules: near enough to the bed, clear of obstructions, and not blowing in your face.",
      },
      { type: "h2", text: "The good spot" },
      {
        type: "ul",
        items: [
          "About 3 to 6 feet from the bed, so it cleans the air around your head.",
          "At least a foot of clear space around the intake, the side or base where air goes in.",
          "With the outlet aimed across the room or upward, not straight at the pillow.",
          "On a hard, level surface, so it is stable and the base intake is not blocked by thick carpet.",
          "Within reach of an outlet without stretching the cord across a walkway.",
        ],
      },
      { type: "h2", text: "Spots to avoid" },
      {
        type: "table",
        caption: "Where not to put a bedroom purifier",
        headers: ["Spot", "Why"],
        rows: [
          ["In a corner or behind furniture", "Blocks the intake and traps the airflow"],
          ["Against curtains or bedding", "Fabric gets sucked onto the intake"],
          ["Right next to the bed, outlet facing you", "Drafty, louder, and dries your eyes"],
          ["Beside a radiator or in direct sun", "Heat is hard on plastics and sensors"],
          ["Next to a humidifier", "Moisture can dampen the filter"],
          ["Under a desk or inside a cabinet", "Almost no air reaches it"],
        ],
      },
      { type: "h2", text: "Close the door" },
      {
        type: "p",
        text: "A purifier is rated for one room. With the door open, it tries to clean the hallway and the rest of the home too. Close the door, run it during the day, and the room is cleanest by bedtime. Use sleep mode at night and turn the display off.",
      },
      { type: "h2", text: "Pick the right size first" },
      {
        type: "p",
        text: "No placement fixes a purifier that is too small for the room. A 12 by 14 bedroom is 168 square feet and suits the [Levoit Core 300-P](/products/levoit-core-300-p). A larger bedroom suits the [Levoit Vital 200S](/products/levoit-vital-200s) or the [Winix 5530](/products/winix-5530). Check your room with the [air purifier size calculator](/tools/air-purifier-size-calculator), or read [The best air purifier for a small bedroom](/guides/best-air-purifier-small-bedroom).",
      },
      {
        type: "products",
        slugs: ["levoit-core-300-p", "levoit-vital-200s", "levoit-core-200s"],
        note: "Bedroom-sized purifiers with sleep modes.",
      },
      {
        type: "p",
        text: "Sharing the room with a cat, a baby, or a pet bird? Read [Air purifier for a bedroom with a cat](/guides/air-purifier-bedroom-with-cat), [Air purifier for a nursery](/guides/air-purifier-nursery), or [Are air purifiers safe for cats and birds?](/guides/are-air-purifiers-safe-for-cats-and-birds).",
      },
    ],
  },
  {
    slug: "air-purifier-studio-apartment",
    title: "Air purifier for a studio apartment: one machine or two?",
    description:
      "How to choose an air purifier for a studio apartment: size it for the whole open space, decide between one big purifier or two smaller ones, and where to put it when you sleep, cook, and work in one room.",
    dek: "In a studio, the bedroom, kitchen, and living room share the same air. Size the purifier for the whole open space, not the corner where the bed is. One machine is usually right. Two make sense in a long room or when you want a quiet one by the bed.",
    updated: "2026-12-01",
    minutes: 6,
    faqs: [
      {
        q: "What size air purifier do I need for a studio apartment?",
        a: "Measure the whole open space, including the kitchen area, and choose a purifier certified for at least that many square feet at about 4.8 air changes an hour. Most studios are 350 to 550 square feet, which points to a large-room purifier such as the Winix 5530, Coway Airmega 400, or Blueair Blue Pure 211i Max.",
      },
      {
        q: "Is one big air purifier or two small ones better for a studio?",
        a: "One big purifier is simpler and usually cheaper to run. Two smaller ones work better in a long or L-shaped studio, or when you want a quiet unit near the bed and a stronger one near the kitchen. Their combined CADR should match the whole space.",
      },
      {
        q: "Where should I put an air purifier in a studio?",
        a: "Near the middle of the space, or between the kitchen and the bed, with about a foot of clear space around it. Avoid corners and the spot right next to the stove. If you use two, put them at opposite ends.",
      },
      {
        q: "Will an air purifier in a studio be too loud to sleep with?",
        a: "A purifier sized for the whole studio can run on a low speed at night and still keep up, which is quieter than a small unit on high. Check the lowest published noise figure and use sleep mode.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "A studio is one room doing four jobs. You sleep, cook, work, and relax in the same air, so a purifier that only covers the bed corner is fighting the rest of the apartment all day. The fix is to size for the whole open space, then decide how many machines that takes.",
      },
      { type: "h2", text: "Measure the whole space" },
      {
        type: "p",
        text: "Include the kitchen area and any alcove that shares the air. Leave out the bathroom if it has a door you keep shut. A 20 by 22 studio is 440 square feet, which is a large-room job. Put your numbers into the [air purifier size calculator](/tools/air-purifier-size-calculator) to get the CADR you need, including your ceiling height.",
      },
      {
        type: "table",
        caption: "Studio size and what fits",
        headers: ["Open space", "One purifier", "Or two"],
        rows: [
          ["Up to about 390 sq ft", "Winix 5530 or Levoit Vital 200S", "Rarely needed"],
          ["About 400 to 550 sq ft", "Coway Airmega 400", "Winix 5530 plus Levoit Core 300-P"],
          ["About 550 to 650 sq ft", "Blueair Blue Pure 211i Max", "Two mid-size purifiers"],
        ],
      },
      { type: "h2", text: "One machine or two?" },
      {
        type: "ul",
        items: [
          "One purifier suits a roughly square studio. It is one filter to buy, one cord, one spot.",
          "Two purifiers suit a long or L-shaped studio, where one machine at one end barely reaches the other.",
          "Two also help if the bed is far from the kitchen: a quiet [Levoit Core 300-P](/products/levoit-core-300-p) by the bed on sleep mode, and a stronger purifier near the living area.",
          "Whatever you choose, the CADRs added together should cover the whole open space.",
        ],
      },
      {
        type: "products",
        slugs: ["coway-airmega-400", "winix-5530", "blueair-blue-pure-211i-max"],
        note: "Purifiers sized for a whole studio.",
      },
      { type: "h2", text: "The kitchen corner" },
      {
        type: "p",
        text: "Cooking is the biggest source of smoke and smell in most studios. Use the range hood if you have one, and keep the purifier a few steps from the stove, not beside it, so grease does not coat the pre-filter. A real carbon layer matters more here than in a bedroom. More on that in [Air purifier for cooking smells in an open kitchen](/guides/air-purifier-cooking-smells-open-kitchen).",
      },
      { type: "h2", text: "Sleeping in the same room" },
      {
        type: "p",
        text: "Because a studio purifier is sized for more than the bed corner, it can drop to a low speed at night and still clean the space. Use sleep mode, turn the display off, and set it so the outlet does not blow across the pillow. If noise is your main worry, read [Is the Levoit Core 300-P quiet enough to sleep with?](/guides/levoit-core-300-p-noise).",
      },
      {
        type: "p",
        text: "Have a pet in the studio too? See [Air purifier for dog hair and dander in a small apartment](/guides/air-purifier-dog-hair-apartment). New to purifiers? Start with [How to choose an air purifier](/guides/how-to-choose-an-air-purifier).",
      },
    ],
  },
  {
    slug: "air-purifier-home-office",
    title: "Air purifier for a home office or desk: what helps, and what doesn't",
    description:
      "Choosing an air purifier for a home office: sizing for a small room, keeping noise low for calls, where to put it by the desk, and why a purifier does not fix stuffy air.",
    dek: "A small, quiet purifier keeps dust, pollen, and pet dander down in a home office. It does not fix the stuffy, sleepy feeling of a closed room. That is fresh air, and it needs a window or ventilation.",
    updated: "2026-12-01",
    minutes: 5,
    faqs: [
      {
        q: "Does an air purifier help with a stuffy home office?",
        a: "Not much. Stuffiness in a closed room usually comes from carbon dioxide and humidity building up as you breathe, and air purifiers do not remove carbon dioxide. Open a window for a few minutes or improve ventilation. A purifier helps with particles like dust, pollen, and dander.",
      },
      {
        q: "What size air purifier do I need for a home office?",
        a: "Most home offices are 80 to 150 square feet, which suits a small purifier such as the Levoit Core 200S, rated for about 140 square feet. A larger office up to about 220 square feet suits the Levoit Core 300-P.",
      },
      {
        q: "Will an air purifier be picked up on video calls?",
        a: "On its lowest setting, a small purifier is quiet enough that most microphones and noise suppression ignore it. Avoid high speed during calls, and keep it a few feet away from your microphone rather than right beside it.",
      },
      {
        q: "Where should an air purifier go in a home office?",
        a: "On the floor or a shelf a few feet from the desk, with clear space around the intake, so it pulls air from the room rather than blowing straight at you. Keep it away from paper stacks and curtains.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "If you work from home, you may spend more waking hours in the office than in any other room. A purifier there keeps dust, pollen, and pet dander down where you breathe all day. It helps most when it is small, quiet, and sized for the room, and when you know what it cannot do.",
      },
      {
        type: "callout",
        title: "A purifier does not fix stuffy air",
        text: "That heavy, sleepy feeling in a closed room usually comes from carbon dioxide and humidity building up as you breathe. Air purifiers filter particles; they do not remove carbon dioxide. Open the window for a few minutes, crack the door, or improve ventilation. Use the purifier for dust, pollen, and dander.",
      },
      { type: "h2", text: "Size it for a small room" },
      {
        type: "p",
        text: "A 10 by 12 office is 120 square feet. That suits the [Levoit Core 200S](/products/levoit-core-200s), rated for about 140 square feet, with app schedules so it can run during your working hours. A larger office of up to about 220 square feet suits the [Levoit Core 300-P](/products/levoit-core-300-p). The [air purifier size calculator](/tools/air-purifier-size-calculator) gives you the exact number for your room.",
      },
      {
        type: "products",
        slugs: ["levoit-core-200s", "levoit-core-300-p"],
        note: "Two small purifiers sized for a home office.",
      },
      { type: "h2", text: "Quiet enough for calls" },
      {
        type: "p",
        text: "A purifier that is right-sized for the office can run on its lowest or second setting and still do its job. That is the level to use during calls. The small Levoits list 24 to 27 dB on their lowest setting, which most microphones and noise suppression ignore. Keep it a few feet away from the microphone, not under the desk next to it. For the full comparison, see [Levoit Core 200S vs Core 300-P](/compare/levoit-core-200s-vs-core-300-p).",
      },
      { type: "h2", text: "Where to put it" },
      {
        type: "ul",
        items: [
          "A few feet from the desk, on the floor or a stable shelf.",
          "With about a foot of clear space around the intake, away from paper stacks and curtains.",
          "Not blowing straight at your face, which dries your eyes over a long day.",
          "Close the office door while you work, so the purifier is cleaning one room, not the whole home.",
        ],
      },
      { type: "h2", text: "When the office has extra needs" },
      {
        type: "ul",
        items: [
          "A dog or cat that sleeps under the desk: read [Air purifier for dog hair and dander](/guides/air-purifier-dog-hair-apartment).",
          "Hay fever during the work day: read [Air purifier for pollen season](/guides/air-purifier-pollen-season).",
          "A bedroom that doubles as an office: size for the whole room with [The best air purifier for a small bedroom](/guides/best-air-purifier-small-bedroom).",
        ],
      },
    ],
  },
  {
    slug: "air-purifier-pollen-season",
    title: "Air purifier for pollen season: where to put it and when to run it",
    description:
      "How an air purifier helps with pollen and hay fever indoors: what HEPA catches, how to size it, where to put it, when to run it, and the habits that keep pollen out in the first place.",
    dek: "Pollen comes in on air, clothes, hair, and pets, then settles. A HEPA purifier catches what is still floating, which helps most in the bedroom at night. Keeping pollen out of the house does the rest.",
    updated: "2026-12-01",
    minutes: 6,
    faqs: [
      {
        q: "Do air purifiers help with pollen allergies?",
        a: "They can help reduce pollen in the air indoors. A HEPA filter catches pollen grains easily, because they are relatively large particles. Pollen also settles on floors, bedding, and clothes, so the purifier works best with habits that keep pollen out, like closing windows on high-pollen days and showering before bed.",
      },
      {
        q: "Where should I put an air purifier for hay fever?",
        a: "In the bedroom first. You spend about a third of the day there, and it is the room where symptoms at night and in the morning start. Close the door and run the purifier during the day so the room is clean by bedtime.",
      },
      {
        q: "Should I run my air purifier all day in pollen season?",
        a: "Yes. Run it all day on auto or a low speed with the door closed, and use sleep mode at night. Pollen keeps coming in on clothes and through doors, so an air purifier that runs only now and then is always catching up.",
      },
      {
        q: "Does a purifier with a sensor help in pollen season?",
        a: "A particle sensor with an auto mode speeds the fan up when pollen comes in, for example after someone walks in from outside, then slows down again. It is useful, but a manual purifier on a steady low speed works well too.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Pollen grains are big as airborne particles go, so a HEPA filter catches them easily. The challenge is that pollen does not stay in the air long. It rides in on clothes, hair, pets, and open windows, then settles on floors and bedding. A purifier catches what is still floating. Keeping pollen out of the house, and out of the bedroom, decides how much it has to catch.",
      },
      { type: "h2", text: "Start with the bedroom" },
      {
        type: "p",
        text: "If you can only clean one room, make it the bedroom. Close the door, run the purifier during the day, and the room is at its cleanest by bedtime. A 12 by 14 bedroom is 168 square feet and suits the [Levoit Core 300-P](/products/levoit-core-300-p). A larger bedroom suits the [Levoit Vital 200S](/products/levoit-vital-200s), which adds a particle sensor and auto mode. Check your room in the [air purifier size calculator](/tools/air-purifier-size-calculator).",
      },
      {
        type: "products",
        slugs: ["levoit-core-300-p", "levoit-vital-200s", "winix-5530"],
        note: "Bedroom and living room purifiers for pollen season.",
      },
      { type: "h2", text: "Run it before you need it" },
      {
        type: "ul",
        items: [
          "Run it all day on auto or a low speed, with the door closed, and switch to sleep mode at night.",
          "Turn it up for an hour after you come in from outside, or after airing the room.",
          "A sensor and auto mode, like on the Vital 200S or the [Winix 5530](/products/winix-5530), handle this for you.",
          "Clean the pre-filter every week or two in peak season. It catches the larger pollen first.",
        ],
      },
      { type: "h2", text: "Keep pollen out in the first place" },
      {
        type: "ul",
        items: [
          "Check the local pollen forecast and keep windows closed on high-count days.",
          "Change out of outdoor clothes before going into the bedroom, and leave shoes at the door.",
          "Shower and rinse your hair before bed, so pollen stays off the pillow.",
          "Wash bedding weekly in hot water during the season.",
          "Wipe pets down after walks. Fur carries a lot of pollen indoors.",
          "Vacuum with a sealed or HEPA vacuum, so pollen on the floor does not go back into the air.",
        ],
      },
      { type: "h2", text: "Living room and open spaces" },
      {
        type: "p",
        text: "For a living room of around 300 to 400 square feet, the Winix 5530 or the [Coway Mighty](/products/coway-mighty-ap-1512hh) covers it. For an open plan, see [The best air purifier for a living room](/guides/best-air-purifier-living-room).",
      },
      {
        type: "p",
        text: "A purifier helps with indoor pollen, but it does not replace allergy treatment. If hay fever is affecting your sleep or breathing, talk to a doctor or pharmacist about what else will help.",
      },
    ],
  },
  {
    slug: "air-purifier-cooking-smells-open-kitchen",
    title: "Air purifier for cooking smoke and smells in an open kitchen",
    description:
      "Does an air purifier help with cooking smoke and kitchen smells? Yes, if it has HEPA for smoke and real carbon for odors. Why the range hood comes first, how to size the purifier for an open kitchen, and where to place it.",
    dek: "In an open kitchen, cooking smoke and smell spread into the living room in minutes. The range hood is the first line: it removes them at the stove. A purifier with a real carbon layer handles what escapes, if it is sized for the whole open space.",
    updated: "2026-12-04",
    minutes: 7,
    faqs: [
      {
        q: "Does an air purifier help with cooking smoke?",
        a: "Yes. A HEPA filter catches the fine smoke and grease particles from frying and searing, and a sensor model speeds up on its own when you cook. It works best as a second step after a range hood, and it needs a carbon layer as well if you also want the smell gone.",
      },
      {
        q: "Do air purifiers remove cooking smells?",
        a: "Partly. Cooking smells are gases, so only the activated carbon layer reduces them, and a thin carbon layer fills quickly. A HEPA filter catches the smoke and grease particles. The best results come from using a range hood while cooking and running a purifier with a real carbon layer afterwards.",
      },
      {
        q: "Should an air purifier go in the kitchen?",
        a: "Near the kitchen, not beside the stove. Grease and steam right at the cooktop clog the pre-filter and shorten the main filter's life. Put it a few steps away, between the kitchen and the living area.",
      },
      {
        q: "Does an air purifier remove gas stove fumes?",
        a: "Only partly. Gas stoves release nitrogen dioxide, and in home studies purifiers with HEPA and carbon filters lowered it by about 20 to 36 percent, which is useful but not enough on its own. Use a range hood that vents outside and open a window while cooking. The purifier also catches the smoke and fine particles.",
      },
      {
        q: "What size air purifier do I need for an open kitchen and living room?",
        a: "Measure the whole open space, kitchen included. Most open kitchen and living areas are 400 to 650 square feet, which needs a large-room purifier such as the Coway Airmega 400 or the Blueair Blue Pure 211i Max.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Frying, searing, and roasting fill the air with fine particles, grease, and smells. In a closed kitchen they mostly stay put. In an open plan they drift into the sofa and curtains within minutes. A purifier helps, but it is the second tool, not the first.",
      },
      { type: "h2", text: "Does an air purifier help with cooking smoke?" },
      {
        type: "p",
        text: "Yes, with two conditions. Cooking smoke is mostly fine particles, and a HEPA filter is built to catch exactly that, so a purifier clears the haze from frying and searing faster than the room would on its own. Smells are gases, though, so the purifier also needs a real activated carbon layer, and it should be sized for the whole open space, not just the kitchen corner.",
      },
      {
        type: "ul",
        items: [
          "Smoke and grease particles: HEPA handles them.",
          "Cooking smells: only the carbon layer helps, and it fills up faster in a kitchen.",
          "Gas-stove fumes (nitrogen dioxide): a carbon layer lowers them only partly. Vent outside first.",
          "Best routine: hood on before you cook, purifier on high during cooking and for an hour after.",
        ],
      },
      { type: "h2", text: "The range hood comes first" },
      {
        type: "p",
        text: "A hood captures smoke and smell right where they start, before they spread. Turn it on before you start cooking, run it on a higher setting than feels necessary, and leave it on for a while after. A hood that vents outside removes gases as well as particles. A recirculating hood only filters and returns the air, so its charcoal filter needs regular replacement.",
      },
      {
        type: "callout",
        title: "Gas stoves",
        text: "Gas burners release nitrogen dioxide. A purifier with a real carbon layer lowers it only partly, and HEPA alone does nothing for it. If you cook on gas, use a hood that vents outside and open a window while cooking. The numbers and steps are in [Do air purifiers help with gas stove fumes?](/guides/air-purifier-gas-stove).",
      },
      { type: "h2", text: "Carbon does the smell work" },
      {
        type: "p",
        text: "HEPA catches smoke and grease particles. Smells are gases, and only activated carbon holds onto them. A thin carbon-coated sheet fills up fast in a kitchen. More carbon, ideally in pellets or a separate layer, lasts longer. The same principle is explained in [Air purifier for litter box smell](/guides/air-purifier-litter-box-smell).",
      },
      { type: "h2", text: "Size it for the whole open space" },
      {
        type: "p",
        text: "Measure the kitchen and living area together. A 20 by 25 open plan is 500 square feet. That suits the [Coway Airmega 400](/products/coway-airmega-400), with two carbon and HEPA filters, or the [Blueair Blue Pure 211i Max](/products/blueair-blue-pure-211i-max) for a space up to about 635 square feet. A smaller kitchen-diner of around 350 square feet suits the [Winix 5530](/products/winix-5530), which has a carbon layer ahead of the HEPA. Use the [air purifier size calculator](/tools/air-purifier-size-calculator) for your exact room.",
      },
      {
        type: "products",
        slugs: ["coway-airmega-400", "blueair-blue-pure-211i-max", "winix-5530"],
        note: "Purifiers sized for an open kitchen and living area.",
      },
      { type: "h2", text: "Where to put it, and how to run it" },
      {
        type: "ul",
        items: [
          "A few steps from the stove, between the kitchen and the living area, not right beside the cooktop.",
          "Turn it up while you cook and for an hour after, then back to auto or low.",
          "A particle sensor helps: it notices the cooking and speeds up on its own.",
          "Clean the pre-filter more often than the manual says. Kitchen grease builds up fast.",
          "Replace the main filter when smells start lingering again. Carbon cannot be washed back to new.",
        ],
      },
      {
        type: "p",
        text: "Comparing the two big-room options? Read [Blueair 211i Max vs Coway Airmega 400](/compare/blueair-211i-max-vs-coway-airmega-400). Living in a studio where the kitchen and bed share the air? Read [Air purifier for a studio apartment](/guides/air-purifier-studio-apartment).",
      },
    ],
  },
  {
    slug: "air-purifier-gas-stove",
    title: "Do air purifiers help with gas stove fumes? What works for nitrogen dioxide",
    description:
      "Does an air purifier remove gas stove fumes? A HEPA and carbon purifier cut indoor nitrogen dioxide by about 20 to 36 percent in home studies, but venting outside does more. What to use, in what order, and what a purifier cannot remove.",
    dek: "Gas burners release nitrogen dioxide and fine particles every time you cook. A purifier with a real carbon layer lowers both, and two home studies measured it. It is still the second step. Air that leaves the house through a hood or a window does more, and nothing in a purifier removes carbon monoxide.",
    updated: "2026-12-07",
    minutes: 6,
    faqs: [
      {
        q: "Do air purifiers remove gas stove fumes?",
        a: "Partly. In a Baltimore study, purifiers with HEPA and carbon filters lowered kitchen nitrogen dioxide by 27 percent right away and about 20 percent after three months. A 2025 Massachusetts study measured a 36 percent drop. The HEPA layer catches the fine particles, and the carbon layer handles part of the nitrogen dioxide. Venting the air outside still comes first.",
      },
      {
        q: "Does a HEPA filter remove nitrogen dioxide?",
        a: "No. Nitrogen dioxide is a gas, and HEPA only catches particles. The reduction in studies comes from the activated carbon layer, so a purifier without carbon will not help with it. More carbon, such as pellets rather than a thin coated sheet, lasts longer.",
      },
      {
        q: "Can an air purifier remove carbon monoxide?",
        a: "No. The EPA notes that air cleaners are not expected to remove every gas, and carbon monoxide is one they do not remove. If you cook or heat with gas, a carbon monoxide alarm is the device that protects you.",
      },
      {
        q: "What is the best way to reduce gas stove pollution?",
        a: "Run a range hood that vents outside every time you cook, use the back burners, and open a window. A purifier with HEPA and a real carbon layer helps with what is left. Switching to an electric or induction cooktop removes the source: in the Baltimore study it cut kitchen nitrogen dioxide by about half.",
      },
      {
        q: "Where should I put an air purifier with a gas stove?",
        a: "In or near the kitchen, a few steps from the stove rather than right beside it, so grease does not clog the pre-filter. Run it on high while you cook and for an hour after. If bedrooms are close, a second purifier there helps, since stove gases spread through the home.",
      },
    ],
    sources: [
      { label: "Paulin et al., Home interventions are effective at decreasing indoor nitrogen dioxide concentrations, Indoor Air (2014)", url: "https://pubmed.ncbi.nlm.nih.gov/24329966/" },
      { label: "Kadiri et al., Effectiveness of HEPA/carbon filter air purifiers in reducing indoor NO2 and PM2.5 in homes with gas stove use, Toxics (2025)", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12736893/" },
      { label: "EPA, Guide to Air Cleaners in the Home", url: "https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home" },
      { label: "Washington State Department of Health, Ventilation while cooking", url: "https://doh.wa.gov/community-and-environment/air-quality/indoor-air/ventilation-while-cooking" },
      { label: "Stanford University, People with gas and propane stoves breathe more unhealthy nitrogen dioxide (2024)", url: "https://news.stanford.edu/stories/2024/05/people-with-gas-and-propane-stoves-breathe-more-unhealthy-nitrogen-dioxide" },
      { label: "U.S. GAO, Gas stoves: health and safety risks (GAO-25-107514)", url: "https://www.gao.gov/assets/gao-25-107514.pdf" },
    ],
    blocks: [
      {
        type: "p",
        text: "A gas burner is a small flame inside your home. Along with heat, it releases nitrogen dioxide, fine particles, carbon monoxide, and small amounts of other gases. How much you breathe depends on how long you cook, the size of the home, and whether that air goes outside. A purifier can lower some of it. It cannot lower all of it.",
      },
      { type: "h2", text: "Do air purifiers help with gas stove fumes?" },
      {
        type: "p",
        text: "Yes, partly, and this has been measured in real homes. In a Baltimore study of homes with gas stoves, purifiers with HEPA and carbon filters lowered median kitchen nitrogen dioxide by 27 percent right away and by about 20 percent after three months. A 2025 study of 67 apartments in Lowell, Massachusetts found a 36 percent drop in nitrogen dioxide and a 45 percent drop in fine particles after purifiers were added.",
      },
      {
        type: "ul",
        items: [
          "Fine particles from the flame and the food: the HEPA layer catches them.",
          "Nitrogen dioxide: only the activated carbon layer helps, and only partly.",
          "Carbon monoxide: a purifier does not remove it. Use a carbon monoxide alarm.",
          "The source itself: a purifier cleans air after the gases spread. A hood or window removes them before they do.",
        ],
      },
      {
        type: "callout",
        title: "HEPA alone does nothing for the gas",
        text: "Nitrogen dioxide is a gas, so it passes straight through a HEPA filter. If you cook on gas, choose a purifier with a real activated carbon layer, ideally pellets rather than a thin coated sheet.",
      },
      { type: "h2", text: "What to do first: send the air outside" },
      {
        type: "p",
        text: "Health agencies agree on the order. The Washington State Department of Health advises using a range hood every time you cook, and notes that a ducted hood that sends air outside removes cooking emissions. Stanford researchers who measured nitrogen dioxide in more than 100 homes give the same advice: if you have a gas or propane stove, reduce exposure with ventilation.",
      },
      {
        type: "ul",
        items: [
          "Turn the hood on before you light the burner, and leave it on for 10 to 15 minutes after.",
          "Cook on the back burners. Most hoods capture them better.",
          "A recirculating hood only filters and returns the air. It does not remove nitrogen dioxide, so open a window as well.",
          "No hood, or a weak one? Open a window and run a fan blowing out of it while you cook.",
        ],
      },
      {
        type: "p",
        text: "A hood only works if it is used and strong enough. In the Baltimore study, installing a hood over the stove did not significantly lower nitrogen dioxide, while the purifier group and the electric-stove group did see drops. Replacing the gas stove with an electric one cut kitchen nitrogen dioxide by about half.",
      },
      { type: "h2", text: "Choosing a purifier for a gas stove kitchen" },
      {
        type: "p",
        text: "Look for three things: a True HEPA filter for the particles, as much activated carbon as you can get, and enough airflow for the space the kitchen opens onto. Size it for the whole open area, not only the kitchen corner. The [air purifier size calculator](/tools/air-purifier-size-calculator) gives the number for your room.",
      },
      {
        type: "p",
        text: "The [Levoit Vital 200S](/products/levoit-vital-200s) uses pelleted carbon in its cartridge, which holds more gas than a coated sheet. The [Coway Airmega 400](/products/coway-airmega-400) has two carbon and HEPA filters for a large open plan. The [Winix 5530](/products/winix-5530) puts a carbon layer ahead of its True HEPA filter for a medium kitchen and dining area. Expect to replace carbon sooner in a kitchen. When cooking smells start lingering, the carbon is full.",
      },
      {
        type: "products",
        slugs: ["levoit-vital-200s", "coway-airmega-400", "winix-5530"],
        note: "Purifiers with HEPA and an activated carbon layer.",
      },
      { type: "h2", text: "How to run it" },
      {
        type: "ul",
        items: [
          "Place it a few steps from the stove, not beside the cooktop, so grease does not clog the pre-filter.",
          "Run it on high while you cook and for about an hour after, then return to auto.",
          "Stove gases spread through the home. If a bedroom is close to the kitchen, a second purifier there helps.",
          "A particle sensor reacts to cooking smoke, but it does not measure nitrogen dioxide. Do not take a green light as a sign the gas is gone.",
          "Keep a carbon monoxide alarm near the kitchen and the bedrooms.",
        ],
      },
      {
        type: "p",
        text: "Researchers and the gas industry still disagree about how large the health risk is, and the U.S. GAO describes the debate as ongoing. The practical steps above make sense either way. For smoke and smells from any stove, read [Air purifier for cooking smoke and smells](/guides/air-purifier-cooking-smells-open-kitchen). For how carbon filters work and when you need one, read [Do you need a carbon filter?](/guides/do-you-need-a-carbon-filter-air-purifier).",
      },
    ],
  },
  {
    slug: "how-to-choose-an-air-purifier",
    title: "How to choose an air purifier: room size, filters, noise, pets, and smoke",
    description:
      "A plain guide to choosing an air purifier: size it by the room, read CADR, understand HEPA, carbon and ionizers, plan for noise and filter costs, and match it to pets, allergies, smoke, or a nursery.",
    dek: "Most purifier mistakes come from one number on the box. Size the machine by the room, check what it does besides filtering, and count the filters as part of the price. This page walks through each decision and points to the detailed guide for it.",
    updated: "2026-11-30",
    minutes: 10,
    faqs: [
      {
        q: "What is the most important thing when choosing an air purifier?",
        a: "The room size it is certified for, at about 4.8 air changes an hour. Measure the room's floor area, then choose a purifier rated for at least that much. The bigger coverage figure printed on many boxes assumes far fewer air changes an hour.",
      },
      {
        q: "What does CADR mean?",
        a: "Clean air delivery rate: how many cubic feet of cleaned air a purifier delivers per minute, measured separately for smoke, dust, and pollen. Higher is better. For wildfire smoke, the EPA suggests a smoke CADR of at least two-thirds of the room's floor area in square feet.",
      },
      {
        q: "Do I need a HEPA filter?",
        a: "For dust, pollen, pet dander, and smoke particles, yes. HEPA is the layer that catches fine particles. It does nothing for smells, which need an activated carbon layer.",
      },
      {
        q: "Are ionizers in air purifiers safe?",
        a: "Certified units meet California's ozone limit, and most homes run them without trouble. If you keep pet birds, or you are buying for a nursery, a filters-only purifier, or one whose ionizer you can switch off, is the cautious choice. Never use an ozone generator in an occupied room.",
      },
      {
        q: "Should I run an air purifier all the time?",
        a: "Yes, for the best results. A purifier works by changing the room's air several times an hour, so it should run all day on auto or a low speed, with sleep mode at night. Turning it on only when the air feels bad leaves it always catching up.",
      },
      {
        q: "How often do air purifier filters need replacing?",
        a: "It depends on the model and your air. Main filters on the purifiers we cover are rated at about 6 to 12 months. Smoke, pets, and running all day shorten that. Clean the pre-filter every week or two, and check the replacement price before you buy the machine.",
      },
    ],
    sources: [
      { label: "EPA, Guide to Air Cleaners in the Home", url: "https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home" },
      { label: "EPA, What is a HEPA filter?", url: "https://www.epa.gov/indoor-air-quality-iaq/what-hepa-filter" },
      { label: "California Air Resources Board, List of CARB-Certified Air Cleaning Devices", url: "https://ww2.arb.ca.gov/list-carb-certified-air-cleaning-devices" },
      { label: "Maker specifications for each purifier: Levoit, Winix, Coway, and Blueair product pages and manuals" },
    ],
    blocks: [
      {
        type: "p",
        text: "An air purifier is a fan pushing air through filters. The differences that matter are how much air it can clean, what the filters catch, what else the machine does to the air, how loud it is, and what it costs to keep running. Get those right for your room and almost any well-made purifier will do its job.",
      },
      { type: "h2", text: "1. Size it by the room, not the box" },
      {
        type: "p",
        text: "Measure the floor and multiply length by width. A 12 by 14 bedroom is 168 square feet. Then look for the room size the purifier is certified for at about 4.8 air changes an hour, which is the figure AHAM uses. Many boxes also print a much larger number, often four or five times bigger, which assumes the air is cleaned only once an hour. That number is why so many purifiers end up too small for the room. The full method is in [Match an air purifier to the room](/guides/air-purifier-room-size).",
      },
      {
        type: "table",
        caption: "The purifiers on our shelf, by the room they are rated for",
        headers: ["Room size", "Typical room", "Purifier"],
        rows: [
          ["Up to about 140 sq ft", "Nursery, small office", "Levoit Core 200S"],
          ["Up to about 220 sq ft", "Most bedrooms", "Levoit Core 300-P"],
          ["About 360 sq ft", "Large bedroom, medium living room", "Coway Mighty, Winix 5500-2"],
          ["About 390 sq ft", "Large bedroom, living room", "Winix 5530, Levoit Vital 200S"],
          ["About 550 sq ft", "Large living room", "Coway Airmega 400"],
          ["About 635 sq ft", "Open kitchen and living area", "Blueair Blue Pure 211i Max"],
        ],
      },
      {
        type: "p",
        text: "Want the math done for you? Use the [air purifier size calculator](/tools/air-purifier-size-calculator). If you are between two sizes, go up. A bigger purifier on a low speed is quieter than a small one running flat out. For specific rooms, read [The best air purifier for a small bedroom](/guides/best-air-purifier-small-bedroom) and [The best air purifier for a living room](/guides/best-air-purifier-living-room).",
      },
      { type: "h2", text: "2. Read the CADR" },
      {
        type: "p",
        text: "CADR, the clean air delivery rate, tells you how much cleaned air the machine delivers per minute, measured separately for smoke, dust, and pollen. Smoke is the hardest test, because the particles are smallest. Two purifiers for the same room can differ a lot here, and the higher one keeps up better on bad days. For wildfire smoke, the EPA's rule is a smoke CADR of at least two-thirds of the room's floor area. See [Air purifier for wildfire smoke](/guides/air-purifier-wildfire-smoke).",
      },
      { type: "h2", text: "3. Know what each filter does" },
      {
        type: "table",
        caption: "The three filter layers, and what they are for",
        headers: ["Layer", "Catches", "Good for"],
        rows: [
          ["Pre-filter", "Hair, fur, and large dust", "Protecting the main filter; clean it every week or two"],
          ["HEPA", "Fine particles", "Dust, pollen, dander, smoke particles"],
          ["Activated carbon", "Odor gases", "Cooking, pets, litter boxes, smoke smell"],
        ],
      },
      {
        type: "p",
        text: "HEPA does nothing for smells, and carbon does nothing for dust. If odor is your main problem, look for a real carbon layer, ideally pellets rather than a coated sheet. Our example is [Air purifier for litter box smell](/guides/air-purifier-litter-box-smell).",
      },
      { type: "h2", text: "4. Check what else it does to the air" },
      {
        type: "p",
        text: "Some purifiers add an ionizer or a similar charging stage on top of the filters. Certified units meet California's ozone limit, and most homes run them without trouble. Pet birds and babies are the cases where we prefer filters only. Never buy an ozone generator for a room people or pets are in.",
      },
      {
        type: "ul",
        items: [
          "Filters only: the [Levoit Core 200S](/products/levoit-core-200s), [Levoit Core 300-P](/products/levoit-core-300-p), and [Coway Airmega 400](/products/coway-airmega-400).",
          "Ionizer you can switch off: the [Winix 5530](/products/winix-5530) and [Winix 5500-2](/products/winix-5500-2). Read [Winix PlasmaWave: on or off?](/guides/winix-plasmawave-on-or-off).",
          "A charging stage built in: the [Coway Mighty](/products/coway-mighty-ap-1512hh) has a bipolar ionizer, and the [Blueair Blue Pure 211i Max](/products/blueair-blue-pure-211i-max) has an electrostatic stage that cannot be turned off.",
        ],
      },
      {
        type: "p",
        text: "The details are in [Are air purifiers safe for cats and birds?](/guides/are-air-purifiers-safe-for-cats-and-birds).",
      },
      { type: "h2", text: "5. Plan for noise" },
      {
        type: "p",
        text: "Look at the lowest published noise level, the one you will hear at night, and remember the purifier only stays that quiet if it is sized for the room. Small Levoits list 24 to 27 dB in sleep mode, about as loud as a soft whisper. Read [Is the Levoit Core 300-P quiet enough to sleep with?](/guides/levoit-core-300-p-noise).",
      },
      { type: "h2", text: "6. Count the filters as part of the price" },
      {
        type: "p",
        text: "The purchase price is only the start. Main filters on our shelf are rated at about 6 to 12 months, and some machines take two at once. Smoke and pets shorten that. Check the replacement filter's price on the same day you buy the purifier, and buy the filter that names your exact model. Our filter guides cover the [Levoit Core 300](/guides/levoit-core-300-filter-replacement), the [Winix 5530](/guides/winix-5530-filter-replacement), and the [Coway Mighty](/guides/coway-mighty-filter-replacement).",
      },
      { type: "h2", text: "7. Smart features: useful or not" },
      {
        type: "p",
        text: "A particle sensor with an auto mode is the most useful extra: the purifier speeds up when you cook or when pollen comes in, then quiets down. An app adds schedules and remote control. Plain buttons are fine if you will run it all day anyway. The [Levoit Core 300 vs 300S vs 300-P](/guides/levoit-core-300-models) guide shows how one model family splits along exactly this line.",
      },
      { type: "h2", text: "8. Match it to your situation" },
      {
        type: "ul",
        items: [
          "A cat in the bedroom: [Air purifier for a bedroom with a cat](/guides/air-purifier-bedroom-with-cat).",
          "A dog in a small apartment: [Air purifier for dog hair and dander](/guides/air-purifier-dog-hair-apartment).",
          "Litter box smell: [why carbon matters more than HEPA](/guides/air-purifier-litter-box-smell).",
          "Wildfire smoke: [sizing for bad-air days](/guides/air-purifier-wildfire-smoke).",
          "A baby's room: [Air purifier for a nursery](/guides/air-purifier-nursery).",
          "Pet birds or ionizer worries: [Are air purifiers safe for cats and birds?](/guides/are-air-purifiers-safe-for-cats-and-birds)",
          "Cooking smells in an open plan: [Air purifier for cooking smells in an open kitchen](/guides/air-purifier-cooking-smells-open-kitchen).",
          "Hay fever: [Air purifier for pollen season](/guides/air-purifier-pollen-season).",
          "Working from home: [Air purifier for a home office](/guides/air-purifier-home-office).",
          "One open room for everything: [Air purifier for a studio apartment](/guides/air-purifier-studio-apartment).",
        ],
      },
      { type: "h2", text: "9. Narrow it to two, then compare" },
      {
        type: "ul",
        items: [
          "Small rooms: [Levoit Core 200S vs Core 300-P](/compare/levoit-core-200s-vs-core-300-p).",
          "Bedrooms: [Levoit Core 300-P vs Winix 5530](/compare/levoit-core-300-p-vs-winix-5530) and [Levoit Core 300-P vs Coway Mighty](/compare/levoit-core-300-p-vs-coway-mighty).",
          "Medium rooms: [Winix 5530 vs Coway Mighty](/compare/winix-5530-vs-coway-mighty) and [Winix 5530 vs Winix 5500-2](/compare/winix-5530-vs-winix-5500-2).",
          "Big rooms: [Blueair 211i Max vs Coway Airmega 400](/compare/blueair-211i-max-vs-coway-airmega-400).",
        ],
      },
      { type: "h2", text: "10. Running costs and filter care" },
      {
        type: "ul",
        items: [
          "Electricity by model: [How much electricity does an air purifier use?](/guides/air-purifier-electricity-cost)",
          "What the filter label means: [True HEPA vs HEPA-type](/guides/true-hepa-vs-hepa-type).",
          "Cleaning versus replacing: [Can you wash a HEPA filter?](/guides/can-you-wash-a-hepa-filter)",
          "Odors versus particles: [Do you need the carbon filter?](/guides/do-you-need-a-carbon-filter-air-purifier)",
          "Dry or damp air instead: [Air purifier vs humidifier vs dehumidifier](/guides/air-purifier-vs-humidifier-vs-dehumidifier).",
        ],
      },
      {
        type: "products",
        slugs: ["levoit-core-300-p", "winix-5530", "blueair-blue-pure-211i-max"],
        note: "One purifier for a bedroom, one for a living room, and one for an open plan.",
      },
      {
        type: "callout",
        title: "Where to put it, and how to run it",
        text: "Put the purifier on the floor with about a foot of clear space around the intake, away from curtains and behind no furniture. Close the door to the room you are cleaning. Run it all day on auto or a low speed, and use sleep mode at night. More in [Where to put an air purifier in a bedroom](/guides/where-to-put-an-air-purifier-in-a-bedroom) and [Should you run an air purifier 24/7?](/guides/should-you-run-an-air-purifier-24-7)",
      },
      {
        type: "p",
        text: "A purifier helps with allergies and smoke, but it does not replace medical advice. If someone at home has asthma or a heart or lung condition, ask their doctor what will help most.",
      },
    ],
  },
  {
    slug: "air-purifier-nursery",
    title: "Air purifier for a nursery: small, quiet, and filters only",
    description:
      "How to choose an air purifier for a baby's nursery: the right size for a small room, why filters-only is the safe default, quiet sleep modes, and where to put it.",
    dek: "A nursery needs less purifier than most parents buy. Pick a small, quiet machine that only filters, size it to the room, and put it where little hands and the crib can't reach it.",
    updated: "2026-11-30",
    minutes: 6,
    faqs: [
      {
        q: "Is it safe to use an air purifier in a baby's room?",
        a: "A purifier that cleans only with filters, such as a pre-filter, carbon, and HEPA, adds nothing to the air, so it is a sensible choice for a nursery. Avoid ozone generators, and prefer a model without an ionizer. Keep the unit and its cord out of reach, and away from the crib.",
      },
      {
        q: "What size air purifier does a nursery need?",
        a: "Measure the floor. Most nurseries are 100 to 150 square feet, which suits a small purifier like the Levoit Core 200S. For a nursery around 150 to 220 square feet, the Levoit Core 300-P fits.",
      },
      {
        q: "Where should I put the air purifier in the nursery?",
        a: "On a stable surface or the floor, a few feet from the crib, with the outlet not blowing directly at the baby. Keep the cord out of reach of the crib and of a crawling baby, and leave space around the intake.",
      },
      {
        q: "Can an air purifier replace a humidifier in the nursery?",
        a: "No. A purifier removes particles and some odors but does not add moisture. If the air is dry, that is a humidifier's job, and it should be cleaned often to avoid mold.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Parents buy nursery purifiers for dust, pet dander from the rest of the home, pollen, or smoke from outside. The best one for that room is smaller and simpler than you might expect. Three things matter: the size, what it does to the air besides filtering, and where it sits.",
      },
      { type: "h2", text: "Size it to a small room" },
      {
        type: "p",
        text: "Measure the nursery's length and width and multiply. Most are 100 to 150 square feet. A purifier rated for that room at about 4.8 air changes an hour can run on a low, quiet speed and still keep up. A big living-room machine in a small nursery is louder at the same cleaning rate and takes up floor space you need for a crib and a chair.",
      },
      {
        type: "table",
        caption: "Which purifier fits which nursery",
        headers: ["Nursery size", "Example", "Fits"],
        rows: [
          ["Up to about 140 sq ft", "10 by 12 feet", "Levoit Core 200S"],
          ["About 150 to 220 sq ft", "12 by 14 feet", "Levoit Core 300-P"],
          ["Larger, shared with a parent", "A primary bedroom with a crib", "Levoit Vital 200S or Winix 5530"],
        ],
      },
      { type: "h2", text: "Filters only is the safe default" },
      {
        type: "p",
        text: "A pre-filter, a carbon layer, and a HEPA filter only take things out of the air. Some purifiers add an ionizer or a similar charging stage, and some products sold as purifiers are ozone generators. The EPA calls ozone a lung irritant, and there is no reason to add any of it to a baby's room. Choose a filters-only unit, and check that it is on California's list of certified air cleaners.",
      },
      {
        type: "ul",
        items: [
          "[Levoit Core 200S](/products/levoit-core-200s): filters only, about 140 square feet, with a sleep mode, a night light, and app schedules.",
          "[Levoit Core 300-P](/products/levoit-core-300-p): filters only, about 222 square feet, and a 24 dB sleep mode.",
          "Avoid for a nursery: any ozone generator, and any purifier whose ionizer you cannot switch off. Our longer note is [Are air purifiers safe for cats and birds?](/guides/are-air-purifiers-safe-for-cats-and-birds), and the same logic applies to a baby.",
        ],
      },
      {
        type: "products",
        slugs: ["levoit-core-200s", "levoit-core-300-p"],
        note: "Two small, filters-only purifiers for a nursery.",
      },
      { type: "h2", text: "Quiet, and dark at night" },
      {
        type: "p",
        text: "Look at the sleep-mode figure, not the high-speed one. The Core 300-P lists 24 dB in sleep mode and the Core 200S lists 27 dB. Check that the lights dim or switch off in sleep mode. A steady low hum can blend into the room, but a fan that keeps changing speed can be more noticeable. If you want the fan to react to the air, run it on auto during the day and on sleep mode at night.",
      },
      { type: "h2", text: "Where to put it" },
      {
        type: "ul",
        items: [
          "On the floor or a stable dresser, a few feet from the crib.",
          "With the outlet not blowing straight at the baby.",
          "With the cord out of reach from the crib and secured along the wall, before the baby starts crawling.",
          "With about a foot of clear space around the intake, away from curtains.",
          "Out of a toddler's reach once they can pull up on furniture. Buttons and filter doors are tempting.",
        ],
      },
      {
        type: "callout",
        title: "Safe sleep comes first",
        text: "A purifier cleans the air. It is not a sleep-safety device and does not replace a firm, flat, empty crib or your pediatrician's advice. If your baby has breathing problems or allergies, ask the doctor what will help.",
      },
      {
        type: "p",
        text: "Shopping by noise? Read [Is the Levoit Core 300-P quiet enough to sleep with?](/guides/levoit-core-300-p-noise). Unsure about the size? The method is in [Match an air purifier to the room](/guides/air-purifier-room-size).",
      },
    ],
  },
  {
    slug: "air-purifier-wildfire-smoke",
    title: "Air purifier for wildfire smoke: sizing for bad-air days",
    description:
      "How to size an air purifier for wildfire smoke using the smoke CADR, how to set up a cleaner-air room, and which purifiers cover which room size.",
    dek: "For wildfire smoke, size the purifier by its smoke CADR, not the room size on the box. Then set up one room to stay in, keep it closed, and check the filter often.",
    updated: "2026-11-30",
    minutes: 7,
    faqs: [
      {
        q: "What size air purifier do I need for wildfire smoke?",
        a: "The EPA's rule is a smoke CADR of at least two-thirds of the room's floor area in square feet. For a 300 square foot room, that is a smoke CADR of at least 200. In heavy smoke, aim higher, closer to the room's full area.",
      },
      {
        q: "Does an air purifier remove wildfire smoke smell?",
        a: "The HEPA filter removes the fine particles, which are the main health concern. The smell comes from gases, which only a carbon layer can reduce, and thin carbon layers fill up quickly in heavy smoke. Expect the particles to drop well before the smell fades completely.",
      },
      {
        q: "How often should I change the filter during wildfire season?",
        a: "Check it more often than the manual says. Heavy smoke loads a filter much faster than normal air. If the filter looks dark or the room stops clearing as quickly, replace it, and keep a spare on hand before the season starts.",
      },
      {
        q: "Can I use a box fan with a filter instead?",
        a: "As a backup, yes. The EPA has published research and instructions for do-it-yourself air cleaners made with a box fan and a MERV 13 or better filter. It suggests a newer fan with a UL or ETL safety mark, and never leaving it running unattended.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "When smoke rolls in, people buy whatever purifier is in stock and put it in the biggest room. That rarely works. Wildfire smoke is mostly fine particles that slip indoors through every gap, so you need enough cleaning for the room you are actually in, and a plan for that room.",
      },
      { type: "h2", text: "Size by the smoke CADR" },
      {
        type: "p",
        text: "CADR is the clean air delivery rate, in cubic feet per minute, measured separately for smoke, dust, and pollen. The smoke number is the one that matters here, because smoke particles are the smallest. The EPA and ENERGY STAR both give the same rule: choose a smoke CADR of at least two-thirds of the room's floor area. If you often face very heavy smoke, choose a CADR closer to the room's full area.",
      },
      {
        type: "table",
        caption: "Largest room each purifier covers for smoke, by the EPA's two-thirds rule",
        headers: ["Purifier", "Smoke CADR", "Room up to about"],
        rows: [
          ["Levoit Core 200S", "90 (Levoit, overall)", "135 sq ft"],
          ["Levoit Core 300-P", "143", "215 sq ft"],
          ["Coway Mighty", "233", "350 sq ft"],
          ["Levoit Vital 200S", "250 (Levoit, overall)", "375 sq ft"],
          ["Winix 5530", "253", "380 sq ft"],
          ["Coway Airmega 400", "328 (older Coway sheet)", "490 sq ft"],
          ["Blueair Blue Pure 211i Max", "410", "615 sq ft"],
        ],
      },
      {
        type: "p",
        text: "To size your own room, including ceiling height, use the [air purifier size calculator](/tools/air-purifier-size-calculator). The figures are the makers' published CADRs. Where a maker gives one CADR rather than a smoke figure, we used that number and marked it. For heavy smoke, pick a model whose figure is comfortably above your room size.",
      },
      { type: "h2", text: "Set up a cleaner-air room" },
      {
        type: "p",
        text: "The EPA recommends picking one room, usually a bedroom, and making it the cleanest air in the house. One properly sized purifier in a closed room does far more than one undersized purifier in an open plan.",
      },
      {
        type: "ul",
        items: [
          "Choose a room you can close, ideally the one where you sleep.",
          "Close the windows and the door, and keep them closed while the air outside is bad.",
          "Run the purifier on a high setting during the worst hours, then auto or medium.",
          "If you have central air or heat, run its fan and use a MERV 13 filter or the best your system allows.",
          "Avoid adding smoke inside: no candles, no frying, no vacuuming without a sealed HEPA vacuum.",
          "Check the air-quality forecast on AirNow to know when to open up again.",
        ],
      },
      {
        type: "products",
        slugs: ["winix-5530", "coway-airmega-400", "blueair-blue-pure-211i-max"],
        note: "Purifiers for a bedroom, a large room, and an open plan in smoke season.",
      },
      { type: "h2", text: "Pick the purifier for the room you'll stay in" },
      {
        type: "ul",
        items: [
          "A bedroom up to about 350 square feet: the [Winix 5530](/products/winix-5530) or the [Coway Mighty](/products/coway-mighty-ap-1512hh). Both have a carbon layer, which helps with the smell.",
          "A large bedroom or living room up to about 490 square feet: the [Coway Airmega 400](/products/coway-airmega-400), with two filter sets and no ionizer stage.",
          "An open plan up to about 600 square feet: the [Blueair Blue Pure 211i Max](/products/blueair-blue-pure-211i-max), the most smoke CADR on our shelf, at a low noise level.",
          "A small bedroom or a child's room: the [Levoit Core 300-P](/products/levoit-core-300-p), rated for about 215 square feet in smoke.",
        ],
      },
      {
        type: "callout",
        title: "Use a CARB-certified purifier",
        text: "The EPA recommends a purifier certified by the California Air Resources Board, so you know it makes little or no ozone. Never use an ozone generator to fight smoke. Ozone is itself a lung irritant.",
      },
      { type: "h2", text: "Filters load fast in smoke" },
      {
        type: "p",
        text: "A filter that lasts a year in normal air can be spent in weeks of heavy smoke. Buy a spare filter before the season starts, check the pre-filter weekly, and replace the main filter when it darkens or the room stops clearing. Our filter guides cover the [Levoit Core 300](/guides/levoit-core-300-filter-replacement), the [Winix 5530](/guides/winix-5530-filter-replacement), and the [Coway Mighty](/guides/coway-mighty-filter-replacement).",
      },
      {
        type: "p",
        text: "If you or someone at home has heart or lung disease, follow your doctor's plan for smoke days. A purifier lowers indoor smoke. It does not make outdoor air safe, and it is not a reason to stay put if officials tell you to leave.",
      },
    ],
  },
  {
    slug: "air-purifier-litter-box-smell",
    title: "Air purifier for litter box smell: why carbon matters more than HEPA",
    description:
      "What an air purifier can do about cat litter box smell, why the carbon filter does the work and HEPA does not, where to put it, and the litter habits that matter most.",
    dek: "Litter box smell is a gas, mostly ammonia. HEPA filters catch particles and let gases through. The carbon layer is what helps, and a clean box helps more than any machine.",
    updated: "2026-11-30",
    minutes: 6,
    faqs: [
      {
        q: "Will an air purifier get rid of litter box smell?",
        a: "It can reduce it, if the purifier has a real activated carbon layer. Carbon adsorbs ammonia and other odor gases. A HEPA filter alone does nothing for smell. No purifier can keep up with a box that is not scooped often.",
      },
      {
        q: "Where should I put an air purifier for the litter box?",
        a: "In the same room, a few feet from the box, not right beside it. Many cats avoid a box with a fan humming next to it. Put the purifier between the box and the rest of the home, with space around the intake.",
      },
      {
        q: "Does HEPA help with cat litter dust?",
        a: "Yes. Litter dust and cat dander are particles, and HEPA catches those. So a carbon and HEPA purifier handles both the dust from the box and some of the smell.",
      },
      {
        q: "Are odor-removing ozone machines a good idea?",
        a: "No. Ozone generators are sometimes sold for pet odors, but the EPA says ozone is a lung irritant, and it is a particular risk for cats and other pets with small, sensitive airways. Use a filter-based purifier instead.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Most purifier listings lead with HEPA. For a litter box, HEPA is the less important half. The smell is gas, mostly ammonia from urine and sulfur compounds from waste, and gases pass straight through a particle filter. Activated carbon is the layer that holds onto them.",
      },
      {
        type: "table",
        caption: "What each filter does near a litter box",
        headers: ["Filter", "Catches", "Helps with"],
        rows: [
          ["Pre-filter", "Fur and large dust", "Keeps the other filters from clogging"],
          ["HEPA", "Fine particles", "Litter dust and dander, not smell"],
          ["Activated carbon", "Odor gases", "Ammonia and litter smell, until it fills up"],
        ],
      },
      { type: "h2", text: "More carbon, longer relief" },
      {
        type: "p",
        text: "Carbon works by adsorption: gas molecules stick to its surface until the surface is full. A thin carbon-coated sheet fills quickly, while a deep bed of carbon pellets lasts longer. Makers rarely publish the carbon weight, so look at how they describe it. Pellets or a separate carbon filter are a better sign than a carbon-coated mesh.",
      },
      {
        type: "ul",
        items: [
          "[Levoit Vital 200S](/products/levoit-vital-200s): pelleted activated carbon in the main cartridge, plus a pet mode and a fur-catching intake. A good fit for a room up to about 388 square feet.",
          "[Winix 5530](/products/winix-5530): an activated carbon layer ahead of the True HEPA filter, replaced together as Filter Q, for a room up to about 392 square feet. Turn PlasmaWave off if you prefer a filters-only setup.",
          "[Coway Airmega 400](/products/coway-airmega-400): two carbon and HEPA filters, for an open plan where the box shares a large space.",
        ],
      },
      {
        type: "products",
        slugs: ["levoit-vital-200s", "winix-5530"],
        note: "Purifiers with a real carbon stage, sized for the room the box is in.",
      },
      { type: "h2", text: "Where to put it" },
      {
        type: "p",
        text: "Put the purifier in the same room as the box, a few feet away rather than right next to it, so the cat is not put off by the noise and the airflow. Placing it between the box and the rest of the home catches odor before it drifts out. Keep about a foot clear around the intake, and set the fan to run all day on a low or auto setting.",
      },
      { type: "h2", text: "Fix the source first" },
      {
        type: "p",
        text: "A purifier is the finishing step. Most litter smell is solved at the box itself.",
      },
      {
        type: "ul",
        items: [
          "Scoop at least once a day, and twice with more than one cat.",
          "Replace all the litter and wash the box on a regular schedule, not just top it up.",
          "Keep one box per cat plus one extra, so no box gets overloaded.",
          "Clean any accidents on carpet or upholstery with an enzyme cleaner. A spot cleaner like the [Bissell Little Green](/products/bissell-little-green) helps get it out of fabric.",
          "If the smell suddenly gets much stronger, or your cat starts avoiding the box, ask your vet. A change in urine can be a health sign.",
        ],
      },
      {
        type: "callout",
        title: "Replace the carbon when the smell comes back",
        text: "When the smell returns even though the box is clean, the carbon is likely full. Replace the filter that holds it. A carbon layer cannot be washed back to new.",
      },
      {
        type: "p",
        text: "For the cat's comfort around the purifier itself, read [Are air purifiers safe for cats and birds?](/guides/are-air-purifiers-safe-for-cats-and-birds). If the box is in your bedroom, also see [Air purifier for a bedroom with a cat](/guides/air-purifier-bedroom-with-cat).",
      },
    ],
  },
  {
    slug: "are-air-purifiers-safe-for-cats-and-birds",
    title: "Are air purifiers good and safe for cats and birds?",
    description:
      "Is an air purifier good for cats? Yes: HEPA filters cut airborne cat allergen and fur. Which purifiers are safe around cats and pet birds, why ionizers and ozone are the concern, and what to check on Winix, Coway, and Levoit models.",
    dek: "A purifier that only pushes air through filters adds nothing to the room. The risk comes from the extras: ozone generators, ionizers, and similar stages. Birds are the most sensitive pets of all.",
    updated: "2026-12-04",
    minutes: 7,
    faqs: [
      {
        q: "Is an air purifier good for cats?",
        a: "Yes, for the people and the home. A HEPA purifier catches floating fur and the fine dander that carries cat allergen, and a carbon layer helps with litter smell. It does not harm the cat, as long as it only filters. Skip ozone generators, and turn off any ionizer if you also keep birds.",
      },
      {
        q: "Is a HEPA air purifier safe for cats?",
        a: "A purifier that cleans only with a pre-filter, carbon, and HEPA filter releases nothing into the room, so it is safe to run around cats. Keep the cord out of reach of chewers and keep the cat from sleeping on the air outlet.",
      },
      {
        q: "Are ionizers bad for birds?",
        a: "Bird-care experts advise against running an ionizer around pet birds, because ionizers and ozone-producing cleaners can irritate their very sensitive airways. If your purifier has an ionizer stage, turn it off, or choose a model without one.",
      },
      {
        q: "Is the Winix PlasmaWave safe for pets?",
        a: "Winix's PlasmaWave purifiers are certified under California's ozone limit. For a home with birds, turn PlasmaWave off. The pre-filter, carbon, and True HEPA keep cleaning without it.",
      },
      {
        q: "Can an air purifier help my bird's dust and dander?",
        a: "Yes. Birds, especially cockatiels and cockatoos, shed fine feather dust, and a HEPA filter catches it. Run a mechanical-only machine or one with the ionizer switched off, and keep it a few feet from the cage so the bird is not in a strong draft.",
      },
    ],
    sources: [
      { label: "EPA, Guide to Air Cleaners in the Home", url: "https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home" },
      { label: "Effect of HEPA air cleaning on airborne cat, dog, and mite allergen in homes (2022 study)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9022093" },
      { label: "Does air filtration work for cat allergen exposure? (Current Allergy and Asthma Reports, 2020 review)", url: "https://pubmed.ncbi.nlm.nih.gov/32409912/" },
      { label: "California Air Resources Board, Regulation to Limit Ozone Emissions from Indoor Air Cleaning Devices", url: "https://ww2.arb.ca.gov/resources/fact-sheets/californias-regulation-limit-ozone-emissions-indoor-air-cleaning-devices" },
      { label: "California Air Resources Board, List of CARB-Certified Air Cleaning Devices", url: "https://ww2.arb.ca.gov/list-carb-certified-air-cleaning-devices" },
    ],
    blocks: [
      {
        type: "p",
        text: "Pet owners buy purifiers for the dander, the fur, and the smell, then wonder whether the machine itself is safe for the animals. The short answer depends on what the purifier does besides filtering.",
      },
      { type: "h2", text: "Is an air purifier good for cats?" },
      {
        type: "p",
        text: "Yes. A HEPA air purifier is good for a home with cats, and safe for the cat, as long as it cleans with filters only. The pre-filter catches floating fur, the HEPA filter catches the fine dander that carries Fel d 1, the main cat allergen, and a carbon layer helps with litter-box smell. In a 2022 study in real homes, HEPA air cleaning cut airborne cat allergen by a median of about 77 percent.",
      },
      {
        type: "ul",
        items: [
          "Good for: cat allergies, floating fur, dander, and some litter smell.",
          "Not a fix for: hair already on the floor and sofa (that is the vacuum's job) or a dirty litter box.",
          "Safe for the cat: filters-only machines add nothing to the air. Avoid ozone generators.",
          "Results on allergy symptoms vary, so pair it with regular cleaning and, if allergies are strong, a cat-free bedroom.",
        ],
      },
      { type: "h2", text: "Filters are safe. Emissions are the question." },
      {
        type: "p",
        text: "A pre-filter, a carbon filter, and a HEPA filter only take things out of the air. Nothing is added to the room, so they are the safe core of any purifier. The concern is with technologies that put something into the air to clean it: ozone generators, ionizers, and similar \"active\" stages.",
      },
      {
        type: "table",
        caption: "What to look for in a pet home",
        headers: ["Technology", "What it does", "Around pets"],
        rows: [
          ["Pre-filter, carbon, HEPA", "Traps particles and odors", "Safe. This is what you want."],
          ["Ionizer, PlasmaWave, bipolar stage", "Charges particles in the air", "Turn it off with birds. Optional with cats and dogs."],
          ["Ozone generator", "Makes ozone on purpose", "Do not use in an occupied home."],
        ],
      },
      { type: "h2", text: "Why birds are a special case" },
      {
        type: "p",
        text: "Birds have far more sensitive respiratory systems than mammals and take in more air for their body weight. Bird-care experts consistently advise avoiding ozone-type purifiers and switching off any ionizer feature. The same households should also keep birds well away from the kitchen: fumes from overheated non-stick pans are a known danger to pet birds, and no purifier fixes that.",
      },
      {
        type: "callout",
        title: "Check the California list",
        text: "California's Air Resources Board publishes a list of certified air cleaners that meet its ozone limit of 0.050 parts per million. It is a minimum standard for people. For birds, choose a machine with no ionizer, or turn the ionizer off.",
      },
      { type: "h2", text: "How the purifiers on our shelf compare" },
      {
        type: "ul",
        items: [
          "[Levoit Core 300-P](/products/levoit-core-300-p): no ionizer stage. A mechanical-only choice for a bedroom or a bird room up to about 220 square feet.",
          "[Winix 5530](/products/winix-5530) and [Winix 5500-2](/products/winix-5500-2): PlasmaWave can be switched off, and the filters keep working. Check it after a power cut. Our longer note is [Winix PlasmaWave: on or off?](/guides/winix-plasmawave-on-or-off).",
          "[Coway Mighty](/products/coway-mighty-ap-1512hh): includes a bipolar ionizer stage. Confirm in the current manual whether it can be disabled before you put it near a bird.",
          "[Levoit Vital 200S](/products/levoit-vital-200s): built for pet hair, with a pet mode. Check the listing for any ionizer before buying it for a bird room.",
        ],
      },
      {
        type: "products",
        slugs: ["levoit-core-300-p", "winix-5530"],
        note: "One with no ionizer at all, and one whose ionizer switches off.",
      },
      { type: "h2", text: "Everyday safety with cats and dogs" },
      {
        type: "ul",
        items: [
          "Keep the power cord out of reach of chewing puppies and kittens, or run it through a cord cover.",
          "Cats love the warm air outlet on top. A cat sleeping on it blocks the airflow, so place the purifier where it cannot become a bed.",
          "Clean the pre-filter more often than the manual says. Fur clogs it first.",
          "Keep the purifier on the floor and stable, so it cannot be knocked over during zoomies.",
        ],
      },
      {
        type: "p",
        text: "Shopping for a pet home? Read [Air purifier for a bedroom with a cat](/guides/air-purifier-bedroom-with-cat) and [Air purifier for dog hair in a small apartment](/guides/air-purifier-dog-hair-apartment). If a pet has breathing problems, ask your vet before adding any device to the room.",
      },
    ],
  },
  {
    slug: "air-purifier-dog-hair-apartment",
    title: "Air purifier for dog hair and dander in a small apartment",
    description:
      "What an air purifier can and cannot do about dog hair, dander, and smell in a small apartment, how to size one, and which models fit.",
    dek: "A purifier catches dander and the fine fur floating in the air. The hair on the floor and the sofa is a vacuum's job. In a small apartment you need both, sized for the space you actually live in.",
    updated: "2026-11-30",
    minutes: 6,
    faqs: [
      {
        q: "Does an air purifier get rid of dog hair?",
        a: "Partly. Its pre-filter catches loose fur floating in the air, and the HEPA filter catches dander, the tiny skin flakes that carry most dog allergen. Hair that has already landed on floors and furniture needs a vacuum.",
      },
      {
        q: "Will an air purifier help with dog allergies?",
        a: "It can lower the amount of dog allergen in the air. In one 2022 home study, HEPA air cleaning cut airborne dog allergen by a median of about 89 percent. The EPA notes that results on symptoms vary, so pair it with cleaning and a dog-free bedroom if allergies are strong.",
      },
      {
        q: "Does an air purifier remove dog smell?",
        a: "Odors are gases, so the carbon filter does that work, not the HEPA. A purifier with a real carbon layer helps with everyday dog smell. It will not fix a smell coming from a dirty bed or carpet, so wash those too.",
      },
      {
        q: "How often should I clean the pre-filter with a dog?",
        a: "Check it weekly and clean it whenever you see a layer of fur, especially in shedding season. A blocked pre-filter cuts airflow and makes the fan work harder.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Dogs leave three things in an apartment: hair, dander, and smell. They travel differently, so they need different tools. Knowing which is which keeps you from expecting a purifier to do a vacuum's job, or the other way round.",
      },
      {
        type: "table",
        caption: "What carries the problem, and what removes it",
        headers: ["Problem", "What it is", "What removes it"],
        rows: [
          ["Hair", "Heavy strands that fall within seconds", "Vacuum. A purifier's pre-filter catches only what floats."],
          ["Dander", "Tiny skin flakes that stay in the air", "HEPA filter, plus regular cleaning"],
          ["Smell", "Gases from skin, breath, and bedding", "Carbon filter, plus washing the bed"],
        ],
      },
      { type: "h2", text: "What a purifier does well" },
      {
        type: "p",
        text: "Dander is light and stays airborne, which is exactly what a HEPA filter is built for. In a 2022 study of homes with pets, HEPA air cleaning reduced airborne dog allergen by a median of about 89 percent. That will not empty the apartment of allergen, because dander also settles into fabric, but it lowers what you breathe.",
      },
      { type: "h2", text: "Size it for the whole open space" },
      {
        type: "p",
        text: "In a studio or a one-bedroom with an open living area, measure the whole space the dog uses, not one corner. A 15 by 20 studio is 300 square feet and needs a machine certified for at least that much. If the bedroom door stays closed at night, the bedroom is a second, separate room.",
      },
      {
        type: "ul",
        items: [
          "Studio or open living area of 250 to 390 square feet: the [Levoit Vital 200S](/products/levoit-vital-200s), which has a U-shaped intake aimed at pet fur, a pet mode, and a particle sensor.",
          "Larger open space near 400 square feet: the [Winix 5530](/products/winix-5530), certified for 392 square feet with a carbon layer for smell.",
          "A separate bedroom where the dog does not sleep: the [Levoit Core 300-P](/products/levoit-core-300-p), sized for about 220 square feet.",
        ],
      },
      {
        type: "products",
        slugs: ["levoit-vital-200s", "winix-5530"],
        note: "Sized for a studio or an open living area with a dog.",
      },
      { type: "h2", text: "Hair is a floor problem" },
      {
        type: "p",
        text: "Most dog hair falls to the floor within seconds and gathers in corners and on rugs. Daily, a robot vacuum like the [eufy Omni C28](/products/eufy-omni-c28) keeps up between deeper cleans. Weekly, an upright like the [Shark Navigator Lift-Away](/products/shark-navigator-lift-away) pulls hair out of carpet and the sofa. For muddy paws and accidents on fabric, a spot cleaner like the [Bissell Little Green](/products/bissell-little-green) is the tool.",
      },
      {
        type: "products",
        slugs: ["eufy-omni-c28", "shark-navigator-lift-away", "bissell-little-green"],
        note: "The other half of a pet-hair plan.",
      },
      { type: "h2", text: "A routine that works in a small space" },
      {
        type: "ul",
        items: [
          "Run the purifier all day on auto or a low speed. Air cleaning works by changing the room's air several times an hour.",
          "Check the pre-filter weekly and clean it whenever fur builds up.",
          "Wash the dog's bed and any throw on the sofa every week or two. That is where smell and dander collect.",
          "Brush the dog outside or on the balcony during shedding season.",
          "Keep the bedroom a dog-free zone if anyone has allergies.",
        ],
      },
      {
        type: "p",
        text: "Worried about the purifier itself around pets? Read [Are air purifiers safe for cats and birds?](/guides/are-air-purifiers-safe-for-cats-and-birds). For a larger living room, read [The best air purifier for a living room](/guides/best-air-purifier-living-room).",
      },
    ],
  },
  {
    slug: "air-purifier-bedroom-with-cat",
    title: "Air purifier for a bedroom with a cat: what helps and what doesn't",
    description:
      "How an air purifier helps with cat allergen in a bedroom, why the cat's hair is not the real problem, how to size one, and the habits that matter as much as the machine.",
    dek: "Cat allergy comes from a tiny protein on skin flakes and dried saliva, not from the hair itself. It floats for hours and settles into bedding. A purifier sized for the bedroom lowers what you breathe at night, and a few habits do the rest.",
    updated: "2026-11-30",
    minutes: 6,
    faqs: [
      {
        q: "Do air purifiers help with cat allergies?",
        a: "They can lower the amount of cat allergen in the air. Studies of homes with cats have found HEPA air cleaners reduce airborne cat allergen, including a 2022 study that measured a median drop of about 77 percent. The EPA notes symptom relief varies, so combine the purifier with a cat-free bedroom and regular washing of bedding.",
      },
      {
        q: "What size air purifier do I need for a bedroom with a cat?",
        a: "Match the certified room size to the bedroom's floor area. A bedroom up to about 220 square feet fits the Levoit Core 300-P. A larger bedroom, or one where the cat sleeps on the bed, is better served by the Levoit Vital 200S, rated for 388 square feet.",
      },
      {
        q: "Should my cat sleep in the bedroom if I am allergic?",
        a: "Keeping the cat out of the bedroom is one of the most effective steps you can take, because the bedroom is where you spend about a third of your day. A purifier helps most when it is not fighting a fresh supply of allergen on the pillow.",
      },
      {
        q: "Where should the purifier go in the bedroom?",
        a: "On the floor a few feet from the bed, with a foot of clear space around the intake. Keep it out of the cat's favorite sleeping spot, because a cat lying on the outlet blocks the airflow.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Most people blame the hair. The real trigger is Fel d 1, a protein from the cat's skin glands and saliva that ends up on tiny skin flakes. It is the main allergen in most people with cat allergy. Those flakes are light enough to float for hours and stick to fabric, which is why a bedroom with a cat can bother you even when the cat is in another room.",
      },
      { type: "h2", text: "What a purifier can do" },
      {
        type: "p",
        text: "A HEPA filter is built to catch particles of exactly this size. Home studies have shown portable HEPA air cleaners cut airborne cat allergen. A 2022 study measured a median reduction of about 77 percent. What a purifier cannot do is clean the allergen already stuck to the duvet, the curtains, and the carpet. That part is washing and vacuuming.",
      },
      {
        type: "callout",
        title: "The bedroom rule",
        text: "If anyone in the bed is allergic, the most effective single change is keeping the cat out of the bedroom. Then the purifier only has to clear what drifts in, not a fresh supply on the pillow every night.",
      },
      { type: "h2", text: "Sizing for the bedroom" },
      {
        type: "table",
        caption: "Which purifier fits which bedroom",
        headers: ["Bedroom", "Example", "Fits"],
        rows: [
          ["Up to about 220 sq ft", "12 by 14 feet", "Levoit Core 300-P"],
          ["220 to 390 sq ft, or the cat sleeps there", "A large primary bedroom", "Levoit Vital 200S"],
          ["Near 400 sq ft, wants an app", "A bedroom that doubles as an office", "Winix 5530"],
        ],
      },
      {
        type: "p",
        text: "The [Levoit Core 300-P](/products/levoit-core-300-p) is the quiet, simple pick for a normal bedroom, with a 24 dB sleep mode and no ionizer. The [Levoit Vital 200S](/products/levoit-vital-200s) adds more room capacity, a pet mode, and a U-shaped intake meant for fur. For a bedroom you also use as a workspace, the [Winix 5530](/products/winix-5530) covers about 392 square feet.",
      },
      {
        type: "products",
        slugs: ["levoit-core-300-p", "levoit-vital-200s"],
        note: "A small-bedroom pick and a step up for a cat who shares the room.",
      },
      { type: "h2", text: "Habits that matter as much as the machine" },
      {
        type: "ul",
        items: [
          "Run the purifier all day with the bedroom door closed, then on sleep mode at night.",
          "Wash pillowcases, sheets, and the duvet cover weekly in hot water. Allergen collects in bedding.",
          "Vacuum the bedroom floor and any rug weekly, ideally with a vacuum that has a sealed system or HEPA filter.",
          "Clean the purifier's pre-filter every week or two. Cat fur clogs it quickly.",
          "Give the cat a washable bed elsewhere in the home, so it has its own place to sleep.",
        ],
      },
      {
        type: "p",
        text: "Worried about noise at night? Read [Is the Levoit Core 300-P quiet enough to sleep with?](/guides/levoit-core-300-p-noise). Wondering whether purifiers are safe for the cat itself? Read [Are air purifiers safe for cats and birds?](/guides/are-air-purifiers-safe-for-cats-and-birds). Severe allergy or asthma is a question for your doctor, not just a purifier.",
      },
    ],
  },
  {
    slug: "best-air-purifier-living-room",
    title: "The best air purifier for a living room (300–400 sq ft)",
    description:
      "How to size an air purifier for a 300 to 400 square-foot living room, which models fit, and when one machine is not enough for an open plan.",
    dek: "A living room is where the cooking, the pets, the open window, and the most hours happen. It needs a machine certified for the room, not one that promises the whole house.",
    updated: "2026-11-30",
    minutes: 7,
    faqs: [
      {
        q: "What size air purifier do I need for a 350 square-foot living room?",
        a: "Look for a certified room size of at least 350 square feet, or a smoke CADR of about 233 CFM or more. That is the two-thirds rule: CADR of at least two-thirds of the floor area. The Winix 5530, the Levoit Vital 200S, and the Coway Mighty are all in that class.",
      },
      {
        q: "Can one air purifier clean an open-plan living room and kitchen?",
        a: "Only if the combined floor area is within the machine's certified room. Measure the whole open space, not just the sofa end. If it adds up to 500 square feet or more, you need a larger machine or two units.",
      },
      {
        q: "Where should it go in the living room?",
        a: "On the floor, in the part of the room where people actually sit, with a foot or two of clear space around it. Keep it out of corners and away from behind furniture, so it is not pulling the same pocket of air.",
      },
      {
        q: "Should I run it all day?",
        a: "Yes, on a low or auto setting. Purifiers work by changing the room's air several times an hour. Switching one on only when the room smells means it is always catching up.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The living room is the hardest room for a purifier. It is usually the biggest closed space, it opens onto the kitchen, the dog sleeps there, and someone opens a window. A machine sized for a bedroom will run flat out and still fall behind. A box that promises 1,500 square feet is quoting one air change an hour, which is a slow background refresh, not a room you can breathe easier in.",
      },
      { type: "h2", text: "Size it first" },
      {
        type: "p",
        text: "Multiply the length by the width in feet. A 15 by 20 room is 300 square feet. An 18 by 22 room is about 400. If the living room is open to the kitchen or dining area with no wall between them, include that floor too. If the ceiling is higher than 8 feet, size up.",
      },
      {
        type: "callout",
        title: "The two-thirds rule",
        text: "AHAM's rule of thumb is a smoke CADR of at least two-thirds of the room's area. A 300-square-foot room wants about 200 CFM of smoke CADR. A 400-square-foot room wants about 267.",
      },
      { type: "h2", text: "The three that fit a 300–400 square-foot room" },
      {
        type: "table",
        caption: "Living-room purifiers on the Guidevale shelf",
        headers: ["Model", "Certified room", "Smoke CADR", "What sets it apart"],
        rows: [
          ["Winix 5530", "392 sq ft", "253 CFM", "Wi-Fi app, auto mode, one yearly filter set"],
          ["Levoit Vital 200S", "388 sq ft", "250 CFM (single figure)", "Sensor, pet mode, 50 W draw"],
          ["Coway Mighty AP-1512HH", "361 sq ft", "233 CFM", "Sensor whose eco mode can stop the fan"],
        ],
      },
      {
        type: "p",
        text: "All three clean nearly the same room. The choice comes down to how you want to live with the machine, not raw power.",
      },
      { type: "h2", text: "Pick by how the room is used" },
      {
        type: "ul",
        items: [
          "A room near 400 square feet, a household that likes an app, and one filter set a year: the [Winix 5530](/products/winix-5530).",
          "A cat or dog on the sofa, and a lower power draw for a machine that runs all day: the [Levoit Vital 200S](/products/levoit-vital-200s).",
          "People who will never touch the controls, and a room of 300 to 360 square feet: the [Coway Mighty](/products/coway-mighty-ap-1512hh). Its sensor speeds the fan up when someone cooks and can stop it when the air is clean.",
        ],
      },
      {
        type: "products",
        slugs: ["winix-5530", "levoit-vital-200s", "coway-mighty-ap-1512hh"],
        note: "Each one is certified for a room in the 360 to 390 square-foot range.",
      },
      { type: "h2", text: "When one machine is not enough" },
      {
        type: "p",
        text: "If your living space is one open room well past 400 square feet, none of these three is the honest answer on its own. Two smaller machines at opposite ends of the space often beat one large one in the middle, because each one cleans the air near the people instead of one corner. The same is true when the kitchen is part of the room: one unit near the cooking and one near the sofa.",
      },
      { type: "h2", text: "Running cost matters more than price" },
      {
        type: "p",
        text: "A living-room purifier should run most of the day, so filters and power are the real cost. The Winix uses one Filter Q set a year. The Coway needs a deodorizing filter about every six months and a HEPA filter about every year. Price a year of filters for each on the same day you compare the machines. Our filter notes: [Winix 5530 filters](/guides/winix-5530-filter-replacement) and [Coway Mighty filters](/guides/coway-mighty-filter-replacement).",
      },
      {
        type: "p",
        text: "Comparing two of these head to head? Read [Winix 5530 vs Coway Mighty](/compare/winix-5530-vs-coway-mighty). For a bedroom instead, read [The best air purifier for a small bedroom](/guides/best-air-purifier-small-bedroom). The full sizing method is in [Match an air purifier to the room](/guides/air-purifier-room-size).",
      },
    ],
  },
  {
    slug: "winix-plasmawave-on-or-off",
    title: "Winix PlasmaWave: should you leave it on or turn it off?",
    description:
      "What PlasmaWave does on the Winix 5530 and 5500-2, what Winix and California's air board say about ozone, and how to run the purifier with it off.",
    dek: "PlasmaWave is Winix's ionizer stage. It is certified under California's ozone limit and it has its own off button. Whether to use it is a judgment call, and the purifier still cleans without it.",
    updated: "2026-12-03",
    minutes: 5,
    faqs: [
      {
        q: "What does the P button on a Winix air purifier do?",
        a: "The button marked P or PlasmaWave turns the PlasmaWave ionizer stage on and off. A PlasmaWave indicator light on the panel shows whether it is on. It does not change the fan speed or the filters, which keep cleaning either way.",
      },
      {
        q: "Does the Winix 5530 still work with PlasmaWave off?",
        a: "Yes. The pre-filter, carbon, and True HEPA keep working with PlasmaWave off. Those mechanical stages are what the published CADR and room size describe.",
      },
      {
        q: "Does PlasmaWave produce ozone?",
        a: "Ionizer stages can produce small amounts of ozone as a by-product. Winix's PlasmaWave purifiers are certified by the California Air Resources Board, which caps ozone from indoor air cleaners at 0.050 parts per million, and Winix says its products stay below 0.01 ppm.",
      },
      {
        q: "Does PlasmaWave stay off after I turn it off?",
        a: "Not always. Winix manuals for several models say PlasmaWave is enabled by default whenever the unit is powered on, so it can come back on after a power cut or after you unplug it. If you want it off, check the PlasmaWave indicator whenever the purifier restarts.",
      },
      {
        q: "Should I turn PlasmaWave off around pets or a baby?",
        a: "If you are unsure, turn it off. The purifier's particle and odor cleaning does not depend on it, and turning it off removes the one stage people worry about. People with asthma or other breathing conditions can ask their doctor.",
      },
    ],
    sources: [
      { label: "Winix 5500-2 user manual (PDF)", url: "https://www.winixamerica.com/wp-content/uploads/2024/03/5500-2116102_User-Manual.pdf" },
      { label: "Winix XLC user manual (PDF, hosted by Filters Fast)", url: "https://www.filtersfast.com/ProdImages/PDF/Winix-XLC-User-Manual.pdf" },
      { label: "California Air Resources Board, Regulation to Limit Ozone Emissions from Indoor Air Cleaning Devices", url: "https://ww2.arb.ca.gov/resources/fact-sheets/californias-regulation-limit-ozone-emissions-indoor-air-cleaning-devices" },
      { label: "California Air Resources Board, List of CARB-Certified Air Cleaning Devices", url: "https://ww2.arb.ca.gov/list-carb-certified-air-cleaning-devices" },
      { label: "EPA, Guide to Air Cleaners in the Home", url: "https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home" },
    ],
    blocks: [
      {
        type: "p",
        text: "Every Winix tower on the Guidevale shelf, the [Winix 5530](/products/winix-5530) and the older [Winix 5500-2](/products/winix-5500-2), has a button marked PlasmaWave. It is the question owners ask most after setup: what is it, is it safe, and does the purifier work without it?",
      },
      { type: "h2", text: "What the P button does" },
      {
        type: "p",
        text: "If your Winix has a button marked P or PlasmaWave, it switches the PlasmaWave stage on and off. Press it while the purifier is running, and the PlasmaWave indicator light on the panel shows whether the stage is on or off. On models with a remote, the same switch is on the remote. The button does not change the fan speed, the auto mode, or the filters. Those keep cleaning whether PlasmaWave is on or off.",
      },
      {
        type: "ul",
        items: [
          "PlasmaWave light on: the ionizer stage is running.",
          "PlasmaWave light off: only the pre-filter, carbon, and True HEPA are working, which is what the CADR on the box measures.",
          "After unplugging or a power cut: check the light again. Winix manuals for several models say PlasmaWave turns on by default at power-up.",
          "In sleep mode: on some newer Winix models, PlasmaWave switches off automatically and can be turned back on.",
        ],
      },
      { type: "h2", text: "What PlasmaWave is" },
      {
        type: "p",
        text: "PlasmaWave is Winix's name for an ionization stage that sits after the mechanical filters. It charges molecules in the air, and Winix says this helps break down some pollutants. It is an extra, layered on top of the pre-filter, carbon, and True HEPA that do the measured cleaning.",
      },
      { type: "h2", text: "What the ozone rules say" },
      {
        type: "p",
        text: "The concern with any ionizer is ozone, a lung irritant. California's Air Resources Board limits indoor air cleaners to 0.050 parts per million of ozone and certifies models that pass. Winix's PlasmaWave purifiers are on that list, and Winix states its products stay below 0.01 ppm. The U.S. EPA still treats bipolar ionization as an emerging technology, which means the long-term evidence is thinner than for HEPA filtration.",
      },
      {
        type: "callout",
        title: "The part that is not in question",
        text: "The CADR and room size on the box describe the mechanical filters. You do not need PlasmaWave on to get the cleaning the purifier is rated for.",
      },
      { type: "h2", text: "How to decide" },
      {
        type: "ul",
        items: [
          "Turn it off if anyone in the home has asthma or is sensitive to ozone, if there is a pet bird, or if you simply would rather not run an ionizer.",
          "Leaving it on is reasonable if you are comfortable with a CARB-certified stage and want the extra odor help Winix describes.",
          "Either way, check the button after the purifier loses power. Some owners report it comes back on.",
        ],
      },
      { type: "h2", text: "If you want no ionizer at all" },
      {
        type: "p",
        text: "Some people would rather own a machine that never had the stage. The [Levoit Core 300-P](/products/levoit-core-300-p) has no ionizer and suits a bedroom. For a living room, check the current manual of whichever model you open. The Coway Mighty, for example, includes a bipolar stage, and whether it can be disabled is worth confirming before you buy.",
      },
      {
        type: "products",
        slugs: ["winix-5530", "levoit-core-300-p"],
        note: "A Winix with a switchable PlasmaWave stage, and a Levoit with no ionizer at all.",
      },
      {
        type: "p",
        text: "Comparing the two Winix towers? Read [Winix 5530 vs Winix 5500-2](/compare/winix-5530-vs-winix-5500-2). Changing filters? Read [Winix 5530 filter replacement](/guides/winix-5530-filter-replacement).",
      },
    ],
  },
  {
    slug: "coway-mighty-filter-replacement",
    title: "Coway Mighty filters: what to replace, and when",
    description:
      "The Coway Airmega Mighty AP-1512HH filter schedule: washable pre-filter, carbon deodorizing filter every 6 months, True HEPA every 12 months, and how to keep it running well.",
    dek: "The Mighty runs on three layers with three different schedules. Knowing which is which saves you from replacing a filter early, or running one long after it stopped working.",
    updated: "2026-12-04",
    minutes: 5,
    faqs: [
      {
        q: "Which replacement filter does the Coway Mighty use?",
        a: "The Coway Airmega Mighty AP-1512HH uses Coway's AP-1512HH replacement filter set, which is also sold for the Airmega 200M. The standard genuine set carries part number 3304899 and holds one True HEPA filter and two carbon filters. Third-party sets often say they replace 3304899.",
      },
      {
        q: "How often do you change the Coway AP-1512HH filters?",
        a: "Coway's schedule is to clean the pre-filter every 2 to 4 weeks, replace the carbon deodorizing filter about every 6 months, and replace the True HEPA filter about every 12 months. Heavy smoke, pets, or cooking can shorten both.",
      },
      {
        q: "Can I wash the HEPA or carbon filter?",
        a: "No. Only the pre-filter is washable. Water damages HEPA media and soaks the carbon, so both have to be replaced.",
      },
      {
        q: "Do the AP-1512HH filters fit the Airmega 200M?",
        a: "Yes. Coway sells one replacement set for both the Airmega Mighty AP-1512HH and the Airmega 200M.",
      },
      {
        q: "What is in the Coway one-year filter set?",
        a: "One True HEPA filter and two carbon deodorizing filters: enough for a year at Coway's 12-month and 6-month intervals. The washable pre-filter is not included, because it is permanent.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The [Coway Airmega Mighty AP-1512HH](/products/coway-mighty-ap-1512hh) stacks a washable pre-filter, a carbon deodorizing filter, and a True HEPA filter, plus a bipolar ionizer stage. The carbon and the HEPA wear out at different speeds, which is why the Mighty asks for more attention than a one-cartridge purifier.",
      },
      { type: "h2", text: "Which filter does the Coway Mighty use?" },
      {
        type: "p",
        text: "The Mighty takes Coway's AP-1512HH replacement filter set, the same set sold for the Airmega 200M. The standard genuine set is part number 3304899: one True HEPA filter and two carbon deodorizing filters, which covers about a year. Coway has also sold variants of the set, such as Allergen, Pet and Intense Smoke versions, with their own part numbers, so check the box says AP-1512HH or 200M before you buy.",
      },
      {
        type: "ul",
        items: [
          "Fits: Airmega Mighty AP-1512HH and Airmega 200M.",
          "Genuine set: 1 True HEPA + 2 carbon filters (part 3304899).",
          "Replace the HEPA about every 12 months and each carbon filter about every 6 months.",
          "The pre-filter is permanent: wash it, don't buy it.",
        ],
      },
      { type: "h2", text: "The schedule" },
      {
        type: "table",
        caption: "Coway AP-1512HH filter care, per Coway",
        headers: ["Layer", "What it catches", "What to do", "How often"],
        rows: [
          ["Pre-filter", "Hair, fur, lint, large dust", "Vacuum or rinse, dry fully", "Every 2 to 4 weeks"],
          ["Carbon deodorizing filter", "Cooking smells, pets, some gases", "Replace", "About every 6 months"],
          ["True HEPA filter", "Fine dust, pollen, smoke particles", "Replace", "About every 12 months"],
        ],
      },
      {
        type: "p",
        text: "Coway sells a one-year set for the Mighty and the Airmega 200M: one True HEPA filter and two carbon filters. That matches the schedule exactly, so one set a year is the normal running cost.",
      },
      {
        type: "callout",
        title: "Odor is the carbon's job",
        text: "The particle sensor and its colored light watch particles, not smells. If the room starts smelling stale while the light still shows good air, the carbon is likely spent even though the HEPA is fine.",
      },
      { type: "h2", text: "Changing the filters" },
      {
        type: "ul",
        items: [
          "Unplug the purifier and take off the front panel.",
          "Pull out the pre-filter, then the carbon filter, then the HEPA filter behind it.",
          "Fit the new HEPA first, with its front side facing out, then the new carbon filter over it.",
          "Put the clean, dry pre-filter back and close the panel.",
          "Reset the filter indicator with the button sequence described in your manual, so the timer starts again.",
        ],
      },
      { type: "h2", text: "Keep the sensor honest" },
      {
        type: "p",
        text: "The Mighty's auto and eco modes depend on its particle sensor. Dust on the sensor makes it misread the room, and the fan slows down when it should not. Each time you clean the pre-filter, vacuum the sensor opening too. The manual shows where it sits on your unit.",
      },
      { type: "h2", text: "Genuine or third-party filters?" },
      {
        type: "p",
        text: "Third-party sets are cheaper, and some list shorter replacement intervals than Coway does. Fit matters most: a HEPA filter that does not seal lets air go around it instead of through it. If you try one, check that it seats as snugly as the original and that the indicator resets.",
      },
      {
        type: "products",
        slugs: ["coway-mighty-ap-1512hh"],
        note: "Price a year of filters on the same day you price the machine.",
      },
      {
        type: "p",
        text: "Comparing running costs? Read [Winix 5530 filter replacement](/guides/winix-5530-filter-replacement) and [Winix 5530 vs Coway Mighty](/compare/winix-5530-vs-coway-mighty).",
      },
    ],
  },
  {
    slug: "winix-5530-filter-replacement",
    title: "Winix 5530 filter replacement: which filter, how often, and what to clean",
    description:
      "The Winix 5530 uses Filter Q (1712-0123-00), the same set as the 5510 and 5520. When to replace it, how often to clean the pre-filter, and how to reset the light.",
    dek: "One part number, one yearly change, and a pre-filter that wants a quick clean every two weeks. Get those three right and the 5530 keeps cleaning at its rated speed.",
    updated: "2026-11-30",
    minutes: 5,
    faqs: [
      {
        q: "What filter does the Winix 5530 use?",
        a: "Filter Q, part number 1712-0123-00. It is the same filter set as the Winix 5510 and 5520. The older Winix 5500-2 uses a different set, Filter H.",
      },
      {
        q: "How often should I replace the Winix 5530 filter?",
        a: "Winix's guidance is to replace the True HEPA and the AOC carbon filter about once every 12 months. Clean the washable pre-filter about every 14 days. Smoke, pets, or heavy cooking can shorten the yearly change.",
      },
      {
        q: "Can I wash the Winix HEPA filter?",
        a: "No. Only the pre-filter is meant to be cleaned. Water ruins HEPA media, so the HEPA has to be replaced.",
      },
      {
        q: "Does Filter H fit the 5530?",
        a: "No. Filter H is for the 5500-2 and is a different size. Buy filters by the model number printed on your unit.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The [Winix 5530](/products/winix-5530) is a four-stage tower: a washable pre-filter, an AOC carbon filter, a True HEPA filter, and PlasmaWave. Only two of those are consumables, and Winix sells them together as Filter Q.",
      },
      { type: "h2", text: "The filter and the schedule" },
      {
        type: "table",
        caption: "Winix 5530 filter care, per Winix",
        headers: ["Layer", "Part", "What to do", "How often"],
        rows: [
          ["Pre-filter", "Built in", "Vacuum or brush clean", "About every 14 days"],
          ["AOC carbon filter", "Filter Q (1712-0123-00)", "Replace", "About every 12 months"],
          ["True HEPA filter", "Filter Q (1712-0123-00)", "Replace", "About every 12 months"],
        ],
      },
      {
        type: "p",
        text: "Filter Q fits the 5510, 5520, and 5530. Winix describes it as a complete one-year set and recommends changing the HEPA and carbon together about every 12 months. Some retailer listings describe the pack contents and carbon interval differently, so read what the set includes on the listing you open.",
      },
      {
        type: "callout",
        title: "The 5500-2 is different",
        text: "The older Winix 5500-2 uses Filter H, not Filter Q, and the two are not the same size. If you own both towers, keep the part numbers on a note near the machines.",
      },
      { type: "h2", text: "Clean the pre-filter, save the HEPA" },
      {
        type: "p",
        text: "The pre-filter is the cheapest way to make the expensive layers last. It catches hair, lint, and large dust before they reach the HEPA. Winix suggests vacuuming it or brushing it clean about every two weeks. Do it more often with pets. A matted pre-filter makes the fan work harder for the same airflow.",
      },
      { type: "h2", text: "Changing the filters" },
      {
        type: "ul",
        items: [
          "Unplug the purifier and open the front panel.",
          "Remove the pre-filter, then take out the old carbon and HEPA filters.",
          "Take the new filters out of their plastic bags. A filter left in its bag blocks the airflow.",
          "Fit the new HEPA and carbon filters in the order shown in the manual, then put the pre-filter back.",
          "Close the panel, plug in, and reset the filter light the way the manual describes. On Winix towers this is a long press of the reset button until the unit beeps.",
        ],
      },
      { type: "h2", text: "When to change early" },
      {
        type: "p",
        text: "The filter light runs on time, not on how dirty the filter is. Change early if the room starts to smell stale after cooking, if the airflow from the top feels weaker on the same fan speed, or after a smoke event like a wildfire week. Carbon in particular loads up quickly in smoky or smelly homes.",
      },
      {
        type: "products",
        slugs: ["winix-5530"],
        note: "Budget a Filter Q set each year when you buy the machine.",
      },
      {
        type: "p",
        text: "Wondering about the PlasmaWave button? Read [Winix PlasmaWave: on or off?](/guides/winix-plasmawave-on-or-off). Comparing running costs? Read [Coway Mighty filters](/guides/coway-mighty-filter-replacement).",
      },
    ],
  },
  {
    slug: "best-air-purifier-small-bedroom",
    title: "The best air purifier for a small bedroom (150–250 sq ft)",
    description:
      "How to size an air purifier for a small bedroom, which models fit 150 to 250 square feet, and how to run one at night without hearing it.",
    dek: "A small bedroom needs less machine than the listings suggest, and more than a desk gadget. Measure the floor, match it to the certified room size, and the choice gets short.",
    updated: "2026-11-29",
    minutes: 7,
    faqs: [
      {
        q: "What size air purifier do I need for a 12 by 12 bedroom?",
        a: "A 12 by 12 room is 144 square feet. Look for a certified room size of at least that, or a smoke CADR of about 100 CFM or more. The Levoit Core 300-P, rated for about 222 square feet, covers it with room to spare and can run on a low, quiet speed.",
      },
      {
        q: "Is a bigger air purifier better for a small bedroom?",
        a: "Up to a point. A machine with some headroom can run on a lower, quieter speed. Past that, you pay for floor space, power, and larger filters you do not need. A purifier rated for one to one and a half times your room is the comfortable range.",
      },
      {
        q: "Should the bedroom door be open or closed?",
        a: "Closed, if you can. A purifier rated for your bedroom is sized for that room, not for the hallway and the rest of the home. With the door shut it keeps changing the same air several times an hour.",
      },
      {
        q: "Where should I put it?",
        a: "On the floor or a low, hard surface a few feet from the bed, with about a foot of clear space around the intake. Not behind a dresser and not in a corner where it pulls the same pocket of air.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Most bedrooms in apartments and family homes fall between 100 and 250 square feet. That is a small job for an air purifier, and it is the job most listings oversell. A box that promises a thousand square feet is quoting one air change an hour. A bedroom wants four or five.",
      },
      { type: "h2", text: "Measure first" },
      {
        type: "p",
        text: "Multiply the length by the width in feet. A 10 by 12 room is 120 square feet. A 12 by 14 room is 168. A 14 by 16 room is 224. If your ceiling is higher than 8 feet, size up, because there is more air to clean than the floor suggests.",
      },
      {
        type: "callout",
        title: "The two-thirds rule",
        text: "AHAM's rule of thumb is a smoke CADR of at least two-thirds of the room's area. A 150-square-foot bedroom wants about 100 CFM of smoke CADR. A 220-square-foot room wants about 147.",
      },
      { type: "h2", text: "What fits which bedroom" },
      {
        type: "table",
        caption: "Bedroom size and the purifier class that fits it",
        headers: ["Bedroom", "Example", "What fits"],
        rows: [
          ["Under 140 sq ft", "A 10 by 12 kid's room", "A compact unit like Levoit's Core 200S class, or the Core 300-P on low"],
          ["140 to 220 sq ft", "A 12 by 14 primary bedroom", "Levoit Core 300-P"],
          ["220 to 390 sq ft", "A large primary suite, or a bedroom with a cat", "Levoit Vital 200S"],
          ["Near 400 sq ft, wants an app", "A bedroom that doubles as an office", "Winix 5530"],
        ],
      },
      { type: "h2", text: "Our pick for most small bedrooms: Levoit Core 300-P" },
      {
        type: "p",
        text: "The [Levoit Core 300-P](/products/levoit-core-300-p) is rated for about 222 square feet, with a CADR of 143 for smoke, 153 for dust, and 167 for pollen. That covers the 150 to 220 square-foot range with the headroom to run on a low speed. It is a cylinder under 9 inches across, it has a 24 dB sleep mode, and the display turns off. There is no sensor and no app, which in a bedroom is often a relief.",
      },
      {
        type: "products",
        slugs: ["levoit-core-300-p"],
        note: "The simple choice for a bedroom up to about 220 square feet.",
      },
      { type: "h2", text: "For a larger bedroom or a pet: Levoit Vital 200S" },
      {
        type: "p",
        text: "Once the room passes about 220 square feet, or a cat or dog sleeps there, step up to the [Levoit Vital 200S](/products/levoit-vital-200s). Levoit rates it for 388 square feet at 4.8 air changes an hour, with a particle sensor, an auto mode, a pet mode, and an app. It is a flat box about 20 inches tall, so it belongs on the floor.",
      },
      {
        type: "products",
        slugs: ["levoit-vital-200s"],
        note: "More room, a sensor, and a pet mode.",
      },
      { type: "h2", text: "When a bigger tower makes sense" },
      {
        type: "p",
        text: "If the bedroom is close to 400 square feet, or it is also where you work, the [Winix 5530](/products/winix-5530) is certified for 392 square feet and adds an app and auto mode. In a true small bedroom it is more machine than you need. The side-by-side is [Levoit Core 300-P vs Winix 5530](/compare/levoit-core-300-p-vs-winix-5530).",
      },
      { type: "h2", text: "Running it at night" },
      {
        type: "ul",
        items: [
          "Run it on a high speed for 30 to 60 minutes before bed with the door shut, then drop to sleep mode.",
          "Turn the display off. Light keeps more people awake than a steady fan.",
          "Leave a foot of space around the intake and keep it a few feet from the bed.",
          "Clean the pre-filter every few weeks, more often with a pet.",
        ],
      },
      {
        type: "p",
        text: "If noise is the worry, read [Is the Levoit Core 300-P quiet enough to sleep with?](/guides/levoit-core-300-p-noise). If you are not sure which Core 300 you are looking at, read [Levoit Core 300 vs 300S vs 300-P](/guides/levoit-core-300-models). The full sizing method is in [Match an air purifier to the room](/guides/air-purifier-room-size).",
      },
    ],
  },
  {
    slug: "levoit-core-300-models",
    title: "Levoit Core 300 vs 300S vs 300-P: which model is which?",
    description:
      "The difference between the Levoit Core 300, Core 300S, and Core 300-P: sensor, app, auto mode, power, filters, and which one to buy for a bedroom.",
    dek: "Three names, one body. The S adds a sensor and an app. The P is the version on the shelf now. The filters fit across the family, and the room size barely moves.",
    updated: "2026-12-04",
    minutes: 6,
    faqs: [
      {
        q: "What is the difference between the Levoit Core 300S and 300-P?",
        a: "The Core 300S has an air-quality sensor, an auto mode, and the VeSync app. The Core 300-P has none of those: you control it with buttons. Both are the same size, clean a room of about the same size, and use the same filter family.",
      },
      {
        q: "What is the Levoit 300X?",
        a: "Usually the Levoit Eleva 300X, a newer model from a different line, not a Core 300. RTINGS, which tested both, rates it a slight improvement over the Core 300S. If a listing says 300X, compare it as its own purifier, not as a Core 300 variant.",
      },
      {
        q: "What does the S mean on the Levoit Core 300S?",
        a: "Smart. The Core 300S adds the VeSync app, an air-quality sensor, and an auto mode that changes the fan speed on its own. The plain Core 300 and the Core 300-P are controlled with buttons only.",
      },
      {
        q: "What does the P mean on the Levoit Core 300-P?",
        a: "It marks the current version Levoit sells. Levoit uses the same suffix on other models, such as the Core 200S-P, and the replacement filters are sold for the P versions. Read the model on the box and shop the filter that names it.",
      },
      {
        q: "Do the Core 300, 300S, and 300-P use the same filter?",
        a: "The Core 300 and Core 300S use the same filter family, and Levoit's replacement filters are labeled for the 300-P and 300S-P. Levoit sells several versions: the standard filter plus pet allergy, toxin absorber, and smoke remover options.",
      },
      {
        q: "Which Core 300 is quietest?",
        a: "They are close. Testers who measured both found the Core 300S up to about 2 dB louder at the same settings. Levoit publishes a 24 dB sleep mode for the Core 300-P. In a bedroom, the speed you run matters more than the model.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Levoit's small cylinder purifier comes in enough versions that shoppers often compare two listings that are the same machine. Here is what actually differs, so you can open the right one.",
      },
      { type: "h2", text: "Levoit Core 300S vs 300-P: the one difference that matters" },
      {
        type: "p",
        text: "The Core 300S is smart and the Core 300-P is not. The 300S adds an air-quality sensor, an auto mode that changes the fan speed by itself, and control from the VeSync app; the 300-P is buttons only. Size, room rating, and filters are close enough that the choice comes down to whether you want the fan to react on its own or stay exactly where you set it.",
      },
      {
        type: "ul",
        items: [
          "Pick the Core 300S if you want auto mode, schedules, or to control it from your phone.",
          "Pick the Core 300-P if you want a simple bedroom purifier that never changes speed by itself.",
          "Core 300S-P: the current version of the 300S, with the same smart features. The filters are labeled for both 300-P and 300S-P.",
          "Levoit 300X: usually the Eleva 300X, a separate newer model rather than a Core 300 variant. Compare it on its own specs.",
        ],
      },
      { type: "h2", text: "The short version" },
      {
        type: "table",
        caption: "Levoit Core 300 family",
        headers: ["Model", "Sensor and auto mode", "App", "Best for"],
        rows: [
          ["Core 300", "No", "No", "The original. Fine if you already own one"],
          ["Core 300-P", "No", "No", "A bedroom, buttons only, the current simple version"],
          ["Core 300S", "Yes", "Yes, VeSync", "A bedroom where you want the fan to react, or scheduling"],
        ],
      },
      {
        type: "p",
        text: "All three are the same compact cylinder in the same size class: a room of about 220 square feet at a real air-change rate. The [Levoit Core 300-P](/products/levoit-core-300-p) is rated for about 222 square feet, with a CADR of 143 for smoke, 153 for dust, and 167 for pollen.",
      },
      {
        type: "products",
        slugs: ["levoit-core-300-p"],
        note: "The version we cover. Check the model line on the box.",
      },
      { type: "h2", text: "Core 300 and Core 300-P: the simple ones" },
      {
        type: "p",
        text: "The original Core 300 and the current Core 300-P are the button-only versions. You pick a fan speed, set a timer if you want, use sleep mode, and turn the display off. There is no air-quality sensor and no auto mode, so the fan does whatever you last told it. For a bedroom that is often what people want: nothing changes speed at 3 a.m.",
      },
      { type: "h2", text: "Core 300S: the smart one" },
      {
        type: "p",
        text: "The Core 300S adds an air-quality sensor, an auto mode that speeds the fan up when the room gets worse, and the VeSync app for schedules and readings on your phone. Reviewers note it usually costs noticeably more than the plain Core 300, and that it can be slightly louder at the same speed. One detail in its favor: ENERGY STAR listings show the 300S drawing far less power for about the same cleaning rate, which suggests a more efficient motor.",
      },
      {
        type: "callout",
        title: "Pick the feature, not the letter",
        text: "If you want the fan to react on its own or you want a schedule on your phone, buy the S. If you will set a speed and forget it, buy the P and keep the difference.",
      },
      { type: "h2", text: "Filters across the family" },
      {
        type: "p",
        text: "The Core 300 and Core 300S share a filter family, and current replacement filters are labeled for the 300-P and 300S-P. Levoit sells a standard filter and specialty versions for pet allergy, toxins, and smoke. Use Levoit's own filters. A cheap cartridge that does not seal well lets air go around the filter instead of through it. The schedule, the four versions and the reset steps are in [Levoit Core 300 filter replacement](/guides/levoit-core-300-filter-replacement).",
      },
      { type: "h2", text: "When none of the Core 300s is right" },
      {
        type: "ul",
        items: [
          "A very small room under about 140 square feet: Levoit's Core 200S class is rated for 140 square feet at 4.8 air changes an hour and draws less power.",
          "A large bedroom, a living room, or a pet home: the [Levoit Vital 200S](/products/levoit-vital-200s) is rated for 388 square feet and adds a pet mode.",
          "A room near 400 square feet where you want an app: the [Winix 5530](/products/winix-5530).",
        ],
      },
      {
        type: "p",
        text: "Still deciding on room size? Read [The best air purifier for a small bedroom](/guides/best-air-purifier-small-bedroom). Worried about noise? Read [Is the Levoit Core 300-P quiet enough to sleep with?](/guides/levoit-core-300-p-noise).",
      },
    ],
  },
  {
    slug: "levoit-core-300-p-noise",
    title: "Is the Levoit Core 300-P quiet enough to sleep with?",
    description:
      "How loud the Levoit Core 300-P is on sleep mode and on high, what 24 dB means in a real bedroom, and how to run it overnight without hearing it.",
    dek: "Levoit prints 24 dB for sleep mode. That number is real, and it is also the quietest the machine gets. Whether you hear it at night depends on room size and the speed you need.",
    updated: "2026-11-29",
    minutes: 5,
    faqs: [
      {
        q: "How loud is the Levoit Core 300-P on sleep mode?",
        a: "Levoit publishes 24 dB for sleep mode and about 54.5 dB at the top speed. Independent testers who measure at a set distance often report the low setting in the low 30s dBA for Core 300 units, which is still a soft, steady hum.",
      },
      {
        q: "Can I leave it running all night?",
        a: "Yes. It is designed to run continuously, and a purifier only cleans the air while the fan is moving. Use sleep mode or the lowest speed, turn the display off, and keep it a few feet from the bed with space around the intake.",
      },
      {
        q: "Is 24 dB actually quiet?",
        a: "Yes. It is below the level of a whisper and close to the background hush of a quiet bedroom at night. Remember it is the lowest setting measured in the maker's conditions. The speed your room needs is the number that matters.",
      },
      {
        q: "Is sleep mode enough to clean the room?",
        a: "In a small bedroom, sleep mode keeps the air moving gently. For allergy season or smoke, run a higher speed for an hour before bed with the door closed, then drop to sleep mode when you lie down.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The [Levoit Core 300-P](/products/levoit-core-300-p) is the purifier people buy for bedrooms, and the most common question about it is whether it will keep them awake. Short answer: on sleep mode, in a bedroom it is sized for, most people stop noticing it within a night or two. On its top speed it is a fan you will hear across the room.",
      },
      {
        type: "products",
        slugs: ["levoit-core-300-p"],
        note: "Check that the box says Core 300-P. Levoit sells several Core 300 variants.",
      },
      { type: "h2", text: "The numbers Levoit publishes" },
      {
        type: "table",
        caption: "Levoit Core 300-P published figures",
        headers: ["Setting", "Published noise", "What it is for"],
        rows: [
          ["Sleep mode", "24 dB", "Overnight in a small bedroom"],
          ["Low and medium", "Between the two", "Everyday running, reading, working"],
          ["High", "About 54.5 dB", "Clearing the room fast, smoke days"],
        ],
      },
      {
        type: "p",
        text: "Makers measure in quiet labs, at a distance they choose. Independent testers often get a few decibels more on the lowest setting. RTINGS, for example, measured about 33 dBA on the lowest speed of the Core 300. Either way, the bottom of the range is in the territory of a quiet bedroom at night, and the top is closer to a normal conversation.",
      },
      {
        type: "callout",
        title: "Every 10 dB sounds about twice as loud",
        text: "Decibels are a log scale. The jump from 24 to 54 dB is not double the noise. It is closer to eight times as loud to your ear. That is why the speed you can live with matters more than the lowest number on the box.",
      },
      { type: "h2", text: "Why room size decides the noise" },
      {
        type: "p",
        text: "The Core 300-P is rated for about 222 square feet. In a 150-square-foot bedroom it can stay on sleep mode or low and still change the air several times an hour. In a 300-square-foot room it has to run on high to keep up, and that is the setting people end up turning off at midnight.",
      },
      {
        type: "p",
        text: "So the honest way to buy a quiet purifier is to buy one sized for the room. If your bedroom is past about 250 square feet, a larger machine on a low speed, like the [Winix 5530](/products/winix-5530), will usually be quieter at night than a small one straining. The side-by-side is [Levoit Core 300-P vs Winix 5530](/compare/levoit-core-300-p-vs-winix-5530).",
      },
      { type: "h2", text: "How to run it at night without hearing it" },
      {
        type: "ul",
        items: [
          "Run it on high for 30 to 60 minutes before bed with the door shut, then switch to sleep mode when you lie down.",
          "Turn the display off. Light keeps more people awake than a steady fan sound.",
          "Put it a few feet from the bed, not on the nightstand by your head, with a foot of clear space around the intake.",
          "Set it on a hard, level surface. A rattle usually means it is rocking or the cartridge is not seated.",
          "Keep the pre-filter clean. A clogged filter makes the fan work harder for the same airflow.",
        ],
      },
      { type: "h2", text: "Who should pick something else" },
      {
        type: "ul",
        items: [
          "Light sleepers who need near silence: a purifier will always make some fan noise. Try it for a few nights inside the return window.",
          "People who want the machine to react on its own: the Core 300-P has no sensor. The [Coway Mighty](/products/coway-mighty-ap-1512hh) speeds up and slows down by itself, and its eco mode can stop the fan.",
          "Large bedrooms: size up rather than run a small unit on high all night.",
        ],
      },
      {
        type: "p",
        text: "For the full sizing method, read [Match an air purifier to the room](/guides/air-purifier-room-size). For the room-by-room choice against the Coway, read [Levoit Core 300-P vs Coway Mighty](/compare/levoit-core-300-p-vs-coway-mighty).",
      },
      {
        type: "products",
        slugs: ["winix-5530", "coway-mighty-ap-1512hh"],
        note: "For a bigger bedroom, or a machine that adjusts itself.",
      },
    ],
  },
  {
    slug: "read-a-discount",
    title: "How to read an Amazon discount",
    description:
      "A percent-off badge is a story about a list price. Here is how to tell a price worth paying from a number that was never the price.",
    dek: "The orange badge is the loudest thing on a product page and the least reliable. The useful question is whether you would buy the thing at today's price with the badge turned off.",
    updated: "2026-11-22",
    minutes: 8,
    faqs: [
      {
        q: "Why doesn't Guidevale print the price?",
        a: "Amazon's associate rules allow a product price on a site like this only when it comes from Amazon's own API and is refreshed on a short clock, with the time shown. A price we typed would be wrong the next time Amazon's algorithm moved, and it would put an Associates account at risk. The button opens today's price. That is the only number we want you to use.",
      },
      {
        q: "Are all list prices fake?",
        a: "No. Some items really do sell at the higher number between promotions. The problem is that a shopper cannot see which is which from a percent badge alone. Compare today's price with the job the product does, and with the other model sitting next to it, instead of with a strikethrough.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "A deal page is good at one optical trick. It prints a large percent, a crossed-out number, and a smaller number in a friendly color. The eye does the rest. You feel late, and you feel lucky, and you add the item to a cart before you have decided you wanted it on a normal day.",
      },
      {
        type: "p",
        text: "Sometimes the smaller number is a genuine low. Sometimes the crossed-out number is a list price the item has barely ever sold at, and the 'deal' is the ordinary price in a costume. Amazon's own page is allowed to tell that story. A careful independent desk does not copy the costume and leave it up for a month.",
      },
      {
        type: "h2",
        text: "Start with the job, then look at the number",
      },
      {
        type: "p",
        text: "Open the listing. Ignore the badge for ten seconds. Ask what job you are hiring the product to do, and what you would pay for that job on a Tuesday with no holiday attached. A [Winix 5530](/products/winix-5530) is a large-room purifier with a yearly filter. A [Lodge skillet](/products/lodge-12-skillet) is a pan you buy once. A [Blink Outdoor 4](/products/blink-outdoor-4) is a camera plus whatever the current plan charges to keep the clips. The job has a fair price. The badge does not know it.",
      },
      {
        type: "h2",
        text: "What the strikethrough is, and what it isn't",
      },
      {
        type: "p",
        text: "A strikethrough on Amazon is Amazon's claim, at that moment, that the item was offered at the higher number. It is not a history you can audit from a blog post, and it is not a promise that the higher number was common. When the promotion ends, the claim has to come down with it. A page that still says a specific percent off next month is not a research site. It is a stale ad.",
      },
      {
        type: "callout",
        title: "The only price that counts",
        text: "Guidevale links you to Amazon and lets Amazon show the price. If a number on some other site and the number on Amazon disagree, Amazon is the one about to charge your card.",
      },
      {
        type: "h2",
        text: "Five ways a 'deal' gets flattering",
      },
      {
        type: "ul",
        items: [
          "The list price was raised, then cut. Echo hardware has been through exactly this kind of repricing. A percent off a newly higher MSRP can land you near the old ordinary price.",
          "The cheap tile is a different variant: fewer watts, a smaller basket, a renewed return, a colorway missing the part you wanted. Read the title under the photo, not the photo.",
          "A coupon checkbox changes the price after you thought you understood it. Click it, watch the total, and see whether it stacks with the sale or replaces it.",
          "Subscribe and Save is a discount in exchange for a cadence. That is a good deal on filters you know you need. It is a bad deal on a gadget you wanted once.",
          "The bundle includes a thing you will not use. A doorbell kit with a base you already own, or a headphone color exclusive, is not 'more off.' It is a different product.",
        ],
      },
      {
        type: "h2",
        text: "Who is selling it",
      },
      {
        type: "p",
        text: "Sold by Amazon, shipped by Amazon, and sold by a third-party storefront are three different promises. The photo can be identical. The return is not. If the price looks strangely low next to every other offer, open the seller line before you congratulate yourself. Renewed and used are honest when they are labeled and you meant to buy them. They are a trick when the title is quiet and the photo is of a new unit.",
      },
      {
        type: "h2",
        text: "A small test that takes one minute",
      },
      {
        type: "p",
        text: "Look at the current price. Look at the closest sibling: the previous Sony generation next to the [WH-1000XM6](/products/sony-wh-1000xm6), the Mini next to the full-size [Little Green](/products/bissell-little-green), the Core 300-P next to a living-room purifier. If you cannot explain why this one costs what it costs relative to that one, you are not looking at a deal. You are looking at a badge.",
      },
      {
        type: "p",
        text: "Then ask the question the badge is designed to skip. Would you buy it at today's price if the orange rectangle disappeared? If yes, buy it. If you need the rectangle to feel good, close the tab. The product notes on this site exist so that question has somewhere to land.",
      },
    ],
  },
  {
    slug: "air-purifier-room-size",
    title: "Match an air purifier to the room",
    description:
      "The giant square-foot number on the box is one air change an hour. The certified number is the one that clears a room. Here is how to use it.",
    dek: "AHAM's suggested room assumes several air changes an hour under an 8-foot ceiling. The marketing number is often about five times larger, and both can be printed on the same page.",
    updated: "2026-11-22",
    minutes: 9,
    faqs: [
      {
        q: "What is CADR?",
        a: "Clean air delivery rate, in cubic feet per minute, for smoke, dust, and pollen. Higher CADR moves more cleaned air. It is a particle number. Odors and gases need carbon, and carbon loads up on its own schedule.",
      },
      {
        q: "Do I need a purifier in every room?",
        a: "You need air changes where you breathe. A machine in the living room does little for a closed bedroom. One honest unit in the room you sleep in beats three oversized claims in a hallway.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Purifier listings lead with the largest square-foot number they can print. Levoit has put a figure past 1,000 square feet on a Core 300-class page whose certified room is a little over 200. Coway prints a one-air-change figure near 1,700 next to a certified room of 361. Winix's one-hour claim for this line is near 1,900, next to an AHAM room of 392. Nobody is inventing the arithmetic. They are answering a different question than the one you asked.",
      },
      {
        type: "p",
        text: "The question you asked is: how big a room will this clean properly? AHAM's Verifide suggestion uses about 4.8 air changes an hour and assumes an 8-foot ceiling. That rate sits above the rough minimum indoor-air researchers talk about, with some margin. One air change an hour is a slow background stir. It is not pollen season, and it is not a smoky week.",
      },
      {
        type: "h2",
        text: "Three machines, three rooms",
      },
      {
        type: "table",
        caption:
          "Published manufacturer figures, not a Guidevale lab test. Marketing square footage is intentionally left off.",
        headers: ["", "Levoit Core 300-P", "Coway Mighty", "Winix 5530"],
        rows: [
          ["Certified room", "222 sq ft", "361 sq ft", "392 sq ft"],
          ["CADR, smoke / dust / pollen", "143 / 153 / 167", "233 / 246 / 240", "253 / 252 / 247"],
          ["Sensor", "No", "Yes, with auto and eco", "App / Wi-Fi"],
          ["Sleep", "24 dB mode, display off", "Low around the mid-20s dB", "Has a quiet setting"],
          ["Best room", "Small bedroom", "Medium living room", "Large bedroom or modest living room"],
        ],
      },
      {
        type: "products",
        slugs: ["levoit-core-300-p", "coway-mighty-ap-1512hh", "winix-5530"],
        note: "Open the note before the listing. The listing will try to sell you the larger number.",
      },
      {
        type: "h2",
        text: "How to pick without a spreadsheet",
      },
      {
        type: "ul",
        items: [
          "Measure the room you will close the door on. A 12 by 15 bedroom is 180 square feet. The Core 300-P has air to spare there. A 20 by 18 living room is 360. That is the Mighty's neighborhood, not the Levoit's.",
          "If the room is one open plan past about 400 square feet, none of these three is the honest buy. Step up in CADR. A Levoit Core 600S-class machine is the shape of that conversation, and you should read its certified room, not its banner.",
          "Smoke and wildfire days want the higher CADR running on a higher speed, with the windows shut, in the room you are in. Carbon helps with odor and then it loads. A green light is a particle reading.",
          "A purifier behind a sofa is a piece of furniture. Leave the intake a path.",
        ],
      },
      {
        type: "h2",
        text: "The second price",
      },
      {
        type: "p",
        text: "Filters are the part the deal badge never includes. The Winix 5530 takes Filter Q, a yearly HEPA-and-carbon replacement. The Mighty splits a deodorizing layer and a HEPA layer on different intervals. The Core 300-P wants Levoit's own cartridge, and a loose third-party filter is a way to buy a fan. When you open Amazon, look at a year of filters next to the machine. A cheap unit with a costly cartridge can pass a pricier unit somewhere in year two.",
      },
      {
        type: "h2",
        text: "Ionizers, briefly",
      },
      {
        type: "p",
        text: "Winix includes PlasmaWave and lets you switch it off, which is the correct design if you want the option. Coway's Mighty stack includes a bipolar stage. The Levoit Core 300-P is the mechanical filter without that conversation. If you came here to avoid ionizers, buy the machine that doesn't have one, or buy the Winix and turn the stage off. Don't pay extra for a feature you intend to disable and then forget.",
      },
      {
        type: "callout",
        title: "A purifier is not a medical device",
        text: "These machines reduce particles in a room. They do not treat asthma, and they do not make a smoky apartment safe to ignore. If breathing is a medical problem, that problem belongs to a clinician. The machine belongs in the right-sized room.",
      },
      {
        type: "p",
        text: "To do the math for your own room, use the [air purifier size calculator](/tools/air-purifier-size-calculator). Sizing is the first decision. For filters, noise, ionizers, pets, and smoke, start with [How to choose an air purifier](/guides/how-to-choose-an-air-purifier).",
      },
    ],
  },
  {
    slug: "apartment-robot-vacuum",
    title: "A robot vacuum in an apartment",
    description:
      "What a robot mop is for, what it still refuses to do, and why the dock's footprint matters more than the percent off.",
    dek: "A robot maintains a floor you already picked up. It does not renovate one. In a small home the station is often the piece that doesn't fit.",
    updated: "2026-11-22",
    minutes: 7,
    faqs: [
      {
        q: "Do I still need a regular vacuum?",
        a: "Yes, if you have stairs, a car, or a rug that has never met a beater bar. The robot is the Tuesday pass. The upright is the job the robot is built to refuse.",
      },
      {
        q: "Is a camera on a robot a problem?",
        a: "It is a preference with a tradeoff. A camera can help a robot see a cable. It is also a lens in your home. The Omni C28 skips the camera and, in a published test, pays for that with weaker obstacle avoidance. Pick the side you will actually live with.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Apartments are where robot mops make the most sense and where they are most often returned. The floor is small, mostly hard, and you are tired of it. The closet is also small, and the dock is a piece of furniture nobody put in the rendering. Measure the station before you measure the discount.",
      },
      {
        type: "h2",
        text: "The one on the desk",
      },
      {
        type: "p",
        text: "The [eufy Omni C28](/products/eufy-omni-c28) is here because two different kinds of evidence pointed at it in November 2026. It was leading twelve-month robot sales lists, and The Verge's smart-home editor, after testing 16 robot mops, called it a top pick for apartments and smaller homes. The notes worth keeping: a narrow robot, navigation that handled real furniture, a mop that lifted dried oatmeal on hardwood, and a dock that washes the mop with hot water and dries it with hot air.",
      },
      {
        type: "p",
        text: "The same review was plain about the miss. There is no camera, which is a privacy advantage, and obstacle detection is mediocre. Socks, cables, and pet toys still come off the floor before a run. A robot that eats a charger cable is not a story you want from a sale.",
      },
      {
        type: "products",
        slugs: ["eufy-omni-c28", "shark-navigator-lift-away", "bissell-little-green"],
        note: "Robot, upright, extractor. Three jobs.",
      },
      {
        type: "h2",
        text: "What to confirm on the listing",
      },
      {
        type: "ul",
        items: [
          "Whether the dock empties the dust bin, or only washes and dries the mop. Those are different Tuesday nights.",
          "The mop's behavior when it meets a rug. A pad that drags a wet edge onto a tasseled rug is a return.",
          "The height of the robot against the sofa you actually own, not the sofa in the diagram.",
          "What the replacement parts cost: bags if it has them, mop rollers, and whatever solution the dock wants.",
        ],
      },
      {
        type: "h2",
        text: "The jobs that stay yours",
      },
      {
        type: "p",
        text: "Stairs. The inside of a car. The first time you clean a place that has been neglected. A spot that is a stain rather than dust, which is why the [Little Green](/products/bissell-little-green) is on the same shelf. Hair wound around a brush you still have to cut. A robot is a maintenance crew. The [Navigator](/products/shark-navigator-lift-away) is the crew you send when the maintenance crew reports that the problem has legs.",
      },
      {
        type: "callout",
        title: "Run it like a roommate, not like a miracle",
        text: "Pick up the floor, start the job when you leave, and empty whatever the dock doesn't empty. Homes that do this like their robots. Homes that don't, write the one-star review the robot was always going to earn.",
      },
    ],
  },
  {
    slug: "headphones-you-keep",
    title: "Headphones you'll still want next year",
    description:
      "Travel pair, all-day pair, flagship. Fit decides the return. Last year's flagship often decides the money.",
    dek: "Three over-ear pairs cover the actual choice. The spec that never shows up in the badge is whether they hurt at minute forty.",
    updated: "2026-11-22",
    minutes: 7,
    faqs: [
      {
        q: "Which one is the best?",
        a: "The one you are still wearing in March. For a few flights a year, that is usually the Beats Studio Pro. For a full day of calls and a cabin, try Bose on your own glasses. For headphones that are your office, price the Sony XM6 against the XM5 and buy the gap you can explain.",
      },
      {
        q: "Does noise canceling work with glasses?",
        a: "The seal is the silence. Glasses arms break it. Bose has the reputation for being kinder about that. It is still a thing to test inside the return window, on your glasses, not on a reviewer's.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Headphone reviews pick a winner because a winner is a headline. Heads are less consistent than headlines. Clamp force, cushion heat, a piercing, glasses, and whether you wear a hood decide more returns than a frequency chart you will not read twice.",
      },
      {
        type: "h2",
        text: "Three jobs",
      },
      {
        type: "p",
        text: "The [Beats Studio Pro](/products/beats-studio-pro) is the travel pair. Published battery up to 40 hours, USB-C, noise canceling, a case, a sound with some weight in it. Lossless is a cable at a desk, not a Bluetooth promise. Buy these when you want the headphones to disappear into a bag and not into a settings menu.",
      },
      {
        type: "p",
        text: "The [Bose QuietComfort](/products/bose-quietcomfort) is the five-hour pair. The line's whole reputation is that you forget the clamp. Confirm you are buying the over-ear generation you meant. QuietComfort, Ultra, and the earbuds share a family name and not a product. The sound is calmer than a Beats or an EQ'd Sony. Calm is the point, until it isn't.",
      },
      {
        type: "p",
        text: "The [Sony WH-1000XM6](/products/sony-wh-1000xm6) is the flagship people compare the other two against. Buy it if the headphones are how you work and you will open the app. Then open the previous generation in the next tab. A large price gap and a small list of changes you can name is the previous generation's argument, and it is often the correct one.",
      },
      {
        type: "products",
        slugs: ["beats-studio-pro", "bose-quietcomfort", "sony-wh-1000xm6"],
      },
      {
        type: "h2",
        text: "The return window is part of the price",
      },
      {
        type: "p",
        text: "Wear them at your desk for a long call before the return window closes. Walk outside. Wear your glasses. Turn ANC on and off. If you need the orange badge to justify a pair that hurts, the badge is doing the only job it is good at, which is rushing you. How that badge gets painted is covered in [How to read a discount](/guides/read-a-discount).",
      },
      {
        type: "ul",
        items: [
          "A case you will crush by packing the cans sideways is how flagship hinges die. Put them in the case, then in the bag.",
          "Multipoint, the trick of staying on a phone and a laptop, changes by generation. Read the listing's line. Don't inherit it from the pair you owned in 2022.",
          "Refurbished is fine from a seller with a return window you will use. A strangely cheap third-party listing with a stock photo is a different hobby.",
        ],
      },
    ],
  },
  {
    slug: "kitchen-counter-space",
    title: "Kitchen tools that earn the counter",
    description:
      "An air fryer, a skillet, and a mixer. Only the ones you will use on a Wednesday belong in the room.",
    dek: "Counter space is the expensive part of a small kitchen. A tool that lives in a cabinet is a tool you used to mean to use.",
    updated: "2026-11-22",
    minutes: 6,
    faqs: [
      {
        q: "Should I buy all three?",
        a: "Only if the kitchen is empty and the habits are real. Most homes need the skillet. Homes that cook on weeknights earn the air fryer. Homes that bake earn the mixer. One in, and something else out.",
      },
      {
        q: "Is cast iron actually hard to keep?",
        a: "It is hard to keep if you soak it and ignore it. Dry it on a warm burner and wipe on a drop of oil. Soap is fine. A dishwasher is how you start the seasoning over, which is annoying and not fatal.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The kitchen tools that disappoint are rarely bad at the task on the box. They are bad at living in the room. A single-purpose machine that has to be hauled off a high shelf will lose to a worse tool that was already on the counter. Guidevale's kitchen shelf is three objects, and the test for each is a Wednesday in March.",
      },
      {
        type: "h2",
        text: "The air fryer, if you cook",
      },
      {
        type: "p",
        text: "The [Ninja Air Fryer Pro](/products/ninja-air-fryer-pro) in the 5-quart 4-in-1 is a basket that air-fries, roasts, reheats, and dehydrates. It is the right size for two to four people and the wrong size for a crowd you imagined while reading a quart number. It earns the counter if dinner happens on weeknights and you are tired of heating an apartment with the oven. It does not earn a cabinet. If it goes in a cabinet, sell it to your future self by not buying it.",
      },
      {
        type: "h2",
        text: "The skillet, almost regardless",
      },
      {
        type: "p",
        text: "The [Lodge 12-inch](/products/lodge-12-skillet) is the pan that survives the purge. It sear, it goes in the oven, it has no coating to peel. Twelve inches is right until the day you cannot lift it full, in which case a smaller Lodge is the same pan and a kinder one. Eggs stick until you use it. That is the tuition, and it is cheaper than replacing nonstick every three years.",
      },
      {
        type: "h2",
        text: "The mixer, only if you bake",
      },
      {
        type: "p",
        text: "The [KitchenAid Artisan](/products/kitchenaid-artisan) is a 5-quart tilt-head, and it is wonderful at cookies, cakes, frosting, and ordinary dough. It is a lot of money and a lot of counter if you bake twice a year. A hand mixer is the honest tool in that house. A tilt-head will also tell you, by walking across the counter, when a dough is stiffer than the machine wants. Believe it.",
      },
      {
        type: "products",
        slugs: ["ninja-air-fryer-pro", "lodge-12-skillet", "kitchenaid-artisan"],
      },
      {
        type: "callout",
        title: "One in, one out",
        text: "Before a new plug-in appliance arrives, name the thing that leaves. A kitchen with no empty outlet does not have an appliance problem. It has an editing problem, and another sale will not edit it.",
      },
    ],
  },
  {
    slug: "smart-home-subscriptions",
    title: "Smart home without a surprise subscription",
    description:
      "The camera is the advertisement. The plan is the product. What to read before a doorbell, a yard camera, or a voice speaker lands in the cart.",
    dek: "Ask what still works the day you don't pay. Then ask whether you are allowed to drill. The hardware percent-off is the smallest number in the story.",
    updated: "2026-11-22",
    minutes: 8,
    faqs: [
      {
        q: "Are all cameras a subscription now?",
        a: "No. Some store video locally and sell a plan for extras. Some are barely a camera without the plan. The only way to know which you are holding is to read the current plan for that model, not a review from a different year.",
      },
      {
        q: "Is a voice speaker a privacy problem?",
        a: "It is a microphone you chose to put in a room. The mute button matters. It is a smaller problem than a camera aimed at a neighbor, and it is still a choice, not a default a sale should make for you.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Smart-home deals are priced like the interesting object is the plastic. Often the interesting object is the plan that starts the month after the return window, or the hub that was not in the photo, or a hole in a wall you don't own. Guidevale's home shelf is three devices and a set of questions. The questions are the guide.",
      },
      {
        type: "h2",
        text: "The questions, in order",
      },
      {
        type: "ul",
        items: [
          "What still works the day the subscription lapses? Live view, recorded history, person alerts, and a siren are frequently four different answers.",
          "Where is the video stored? On a base in the house, on a card, or on someone else's server. Local is not automatically private if the app is sloppy, and cloud is not automatically a scam. You should know which you are buying.",
          "Is there a second device in the kit? Blink's Outdoor cameras have historically wanted a Sync Module. A doorbell bundle with a base is not the same box as a doorbell alone.",
          "How is it powered? Battery cameras sleep. That is why the battery lasts, and it is why they are not a 24/7 recorder. Wired is better when the wire already exists.",
          "Are you allowed to install it? If you rent, don't drill. A removable mount is the product.",
        ],
      },
      {
        type: "h2",
        text: "Three devices, three jobs",
      },
      {
        type: "p",
        text: "The [Echo Dot (5th Gen)](/products/echo-dot-5) is a timer and a voice on a counter. It still leads speaker sales lists because the job is small and real. It is a bad music speaker. It has a microphone, and it has a mute. There is no video. Keep it that way unless you meant to add video.",
      },
      {
        type: "p",
        text: "The [Blink Outdoor 4](/products/blink-outdoor-4) is a battery camera for a yard or a porch, with person detection and a wider view than the Outdoor before it. It is discounted deeply and often. The hardware price can be genuinely low and the plan can still be the bill. Read Blink's current plan page before a multi-camera kit. A battery camera records events. It does not sit there filming the whole night unless the current hardware and the current plan explicitly say so.",
      },
      {
        type: "p",
        text: "The [eufy Video Doorbell E340](/products/eufy-doorbell-e340) is the dual-camera doorbell, visitor plus the package at the step. eufy advertises local storage. Read the kit anyway: which events stay on the base, which ask for an add-on, and whether you are buying a battery, a wired install, or a box that can do both. If packages are not your problem, don't pay for the lens that looks at the mat.",
      },
      {
        type: "products",
        slugs: ["echo-dot-5", "blink-outdoor-4", "eufy-doorbell-e340"],
      },
      {
        type: "h2",
        text: "Fewer devices, still used in March",
      },
      {
        type: "p",
        text: "A weekend that starts with one viral roundup ends with a speaker, two cameras, a doorbell, and three apps. You will open one of them. Buy that one. Point cameras at your own door and your own yard. The percent off a four-pack is not a reason to film a sidewalk you don't care about, and it is not a reason to skip the plan page. [How to read a discount](/guides/read-a-discount) applies twice as hard here, because the second price isn't even on the product tile.",
      },
    ],
  },
];
