// Every sentence of the site, in English.
//
// pt.mjs has the same shape, key for key; the build fails if the two differ.
// Text is written in the small markup described in src/lib/html.mjs.
// `{commit}` is replaced by the short hash of the pinned framework commit and
// `{juce}` by the JUCE version the comparisons describe.

export default {
  site: {
    name: 'Manguebyte',
    fullName: 'Manguebyte Audio Framework',
    tagline: 'An audio framework for Rust',
    description:
      'The Manguebyte Audio Framework is open-source audio for Rust, released on crates.io: DSP and instruments, metering, MIDI, files, devices, plugin editors, CLAP, VST 3, LV2 and Audio Unit plugins, and hosting. Sample-accurate automation, output independent of block size and allocation-free processing, each enforced by a test.',
  },

  nav: {
    label: 'Main',
    home: 'Home',
    beyond: 'Beyond JUCE',
    features: 'Features',
    start: 'Get started',
    roadmap: 'Roadmap',
    name: 'The name',
    contribute: 'Contribute',
    aratu: 'Aratu',
    caecilia: 'Caecilia',
    parabolic: 'Parabolic',
    github: 'GitHub',
    menu: 'Menu',
    skip: 'Skip to content',
    theme: 'Switch between the light and the dark theme',
    otherLanguage: 'Português',
    otherLanguageHint: 'Ler esta página em português',
    logoAlt: 'Manguebyte: a crab wearing headphones and playing an electric guitar',
  },

  code: {
    copy: 'Copy',
    copied: 'Copied',
    excerpt: 'Excerpt from [{file}]({url}) at commit `{commit}`.',
    whole: 'From [{file}]({url}) at commit `{commit}`, as it is in the file.',
    gaps: 'Lines beginning `// ...` mark what is left out.',
  },

  status: {
    done: 'Done',
    wip: 'In progress',
    todo: 'Not started',
    none: 'Not planned',
  },

  footer: {
    statusTitle: 'Where the project stands',
    status:
      'Manguebyte is young. Version {version} is its second release on crates.io. What exists is tested and usable, but it covers a small part of the road ahead, the API will change before 1.0, and of its plugin editors only one has been opened in a host by hand.',
    sourceTitle: 'Where this site gets its facts',
    source:
      'Every statement, proof link and code sample here was read from the framework’s repository at commit [{commit}]({commitUrl}) ({date}), where [all {ciJobs} CI jobs passed]({ciUrl}). That commit comes after the [{version} release]({releaseUrl}), commit `{releaseCommit}`, so not everything described here is on crates.io yet: the processor budget spent by the instruments, a SIMD register type and lookup tables, WASAPI’s exclusive mode and its crate `manguebyte-wasapi`, windows on Linux and macOS, plugin editors in hosts on Linux, file dialogs on Linux, and the newer effects, tunings and controllers of the browser engine, listed under “Unreleased” in the [changelog](repo:CHANGELOG.md), are in the repository only so far. The repository is the authority; if the two disagree, the site is out of date.',
    legalTitle: 'Names and marks',
    legal:
      'Manguebyte is an independent project. It is not affiliated with, sponsored by or endorsed by the makers of JUCE, by Steinberg, by Apple, by Avid, by Cockos or by the CLAP project. JUCE is a trademark of its respective owner and CLAP is the name of its own project; both are mentioned only to describe what this framework aims to be and what it works with. VST is a trademark of Steinberg Media Technologies GmbH. ASIO is a trademark of Steinberg Media Technologies GmbH, registered in Europe and other countries. Audio Units, Mac and macOS are trademarks of Apple Inc. AAX and Pro Tools are trademarks of Avid Technology, Inc. REAPER is a trademark of Cockos Incorporated.',
    unrelated: 'This project is also unrelated to the company of a similar name that operates manguebyte.com.',
    licenceTitle: 'Licence',
    licence: 'The framework is licensed under [MIT](proof:licence-mit) or [Apache-2.0](proof:licence-apache), at your option. The one exception is the opt-in ASIO crate, `manguebyte-pro-io`, which is under the [GPLv3](proof:pro-io-licence).',
    contactTitle: 'Contact',
    contact: 'Questions and bugs go to the [issue tracker]({issuesUrl}). To reach the author directly, write to [{email}](mailto:{email}).',
    privacy: 'No cookies, no trackers, no requests to anyone else’s servers until you play a video.',
    colophon:
      'Headings are set in Londrina Solid, drawn by Marcelo Magalhães from the hand-painted signs of Brazilian streets. Text and code are in Atkinson Hyperlegible Next and Mono, from the Braille Institute. All three are under the SIL Open Font License.',
    madeIn: 'Made in Recife, Brazil.',
  },

  notFound: {
    title: 'Page not found',
    heading: 'Nothing here but mud.',
    body: 'The page you asked for does not exist, or has moved.',
    back: 'Back to the home page',
  },

  home: {
    title: 'Manguebyte Audio Framework: audio for Rust, tested, not promised',
    kicker: 'Open-source audio framework for Rust',
    heading: ['Tested,', 'not promised.'],
    lede:
      'Manguebyte builds audio plugins and applications in Rust: DSP and instruments, metering, MIDI, files, devices, plugin editors and hosting, and native CLAP, VST 3, LV2 and Audio Unit export from one line each. Its goal is to be for Rust what JUCE is for C++, and then to go further. Every claim on this site links to the test that proves it.',
    ctaStart: 'Get started',
    ctaSource: 'Read the source',
    young:
      '**Version {version}, on [crates.io]({crateUrl}).** The project is young and the API will change before 1.0. Plugin editors open in Win32 windows and are tested in CI, and in the repository since that release also in X11 windows, under `Xvfb`; by hand, one has been opened in a host so far, Mangue Pluck’s in REAPER. [See what is missing](/features/#missing).',
    ring: 'Crabs with brains · Caranguejos com cérebro · ',

    proof: {
      heading: 'Green on every commit',
      caption:
        'These are real tests and validator results, not a mock-up. All of them passed in [CI at commit {commit}]({ciUrl}). Follow any line to the code.',
      command: 'cargo test --workspace',
      ok: 'ok',
      validators: [
        { name: 'clap-validator · Mangue Pluck.clap', result: '37 passed, 0 failed, 7 skipped', proof: 'ci-clap' },
        { name: 'clap-validator · Mangue Duck.clap', result: '36 passed, 0 failed, 8 skipped', proof: 'ci-clap' },
        { name: 'VST 3 validator · Windows, Linux, macOS', result: '537 passed, 0 failed', proof: 'ci-vst3' },
        { name: 'auval · Mangue Pluck and Mangue Duck, macOS', result: 'AU VALIDATION SUCCEEDED', proof: 'ci-au' },
      ],
    },

    proven: {
      heading: 'Four things it proves on every commit',
      intro:
        'Matching JUCE is the baseline. These are places where Manguebyte already does something JUCE {juce} does not, each one backed by a test that runs in CI. [The full list has seventeen](/beyond-juce/), with a source for everything said about JUCE and the limit of every claim.',
      juceLabel: 'In JUCE {juce}',
      proofLabel: 'Proof',
      limitLabel: 'Limit',
      more: 'All seventeen claims, with proofs and limits',
      cards: [
        {
          claim: 'automation',
          title: 'Automation lands on the exact sample',
          body:
            'Every parameter change arrives with the frame it falls on and is applied on that frame: in the test harness, through CLAP, and through VST 3, where every point of every automation queue is delivered.',
          juce: 'A processor reads each parameter once per block.',
          limit: 'A processor chooses whether to use the timing. Reading a value once per block is still valid, and cheaper.',
          proofs: ['automation-harness', 'automation-clap', 'automation-vst3'],
        },
        {
          claim: 'block-size',
          title: 'The same sound at any block size',
          body:
            'One song rendered with six block patterns, from a steady 64 frames to an irregular `1, 511, 7, 300, 64, 2, 129`, must match bit for bit. The first time this test ran, it failed, and exposed a real bug.',
          juce: 'Whether the sound depends on the host’s buffer size is up to each plugin.',
          limit: 'It covers what follows events. A value read once per block changes at block boundaries by definition.',
          proofs: ['block-size'],
        },
        {
          claim: 'real-time',
          title: 'No heap on the audio thread, or CI fails',
          body:
            'The tests replace the global allocator with one that counts. If any processor, or the CLAP wrapper, allocates or frees while processing, the build is red. It has already caught a mutex that allocates on macOS.',
          juce: 'Real-time safety is a rule in the documentation.',
          limit: 'A test that runs, not a compile-time proof. It catches heap use on the paths the tests exercise.',
          proofs: ['no-heap', 'no-heap-clap'],
        },
        {
          claim: 'clap',
          title: 'CLAP and VST 3 from one line each, checked by their own validators',
          body:
            '`export_clap!` and `export_vst3!` turn the same plugin into both formats. CI runs the CLAP project’s validator and Steinberg’s on an instrument and an effect, and neither fails a test; all 537 of Steinberg’s pass on Windows, Linux and macOS, its double-precision tests included. Both were also [tested by hand in REAPER](proof:host-tests), and `export_lv2!` and `export_au!` add LV2 and Audio Units, which pass Apple’s `auval` in CI.',
          juce: 'CLAP export is not available natively.',
          limit: 'Editors are tested in CI; by hand, only Mangue Pluck’s CLAP editor has been opened in a host. LV2 has run in no host but the framework’s own, and no DAW has loaded the Audio Units yet. No AUv3 or AAX.',
          proofs: ['ci-clap', 'ci-vst3', 'ci-au'],
        },
      ],
    },

    code: {
      heading: 'A whole plugin, then one line per format',
      intro:
        'This is the example effect from the repository: a sidechain ducker. It describes itself, splits each block at its events, and is exported in four formats. None of the code below was written for this page.',
      notes: [
        {
          title: 'One description',
          body: '`INFO` and `LAYOUT` are constants. The same description becomes the CLAP descriptor, the VST 3 class, whose id is the same on every platform, the LV2 plugin’s Turtle files, and the Audio Unit’s codes, which are hashed from the plugin’s id.',
        },
        {
          title: 'Events on their frame',
          body: '`split_at_events` renders up to each event, applies it and carries on, without copying or allocating. That call is all a plugin does to get sample-accurate automation.',
        },
        {
          title: 'Four formats, four lines',
          body: 'The macros are the whole integration, and `editor` hands the wrappers the plugin’s editor. `cargo mangue` then builds a `.clap`, a `.vst3` and an `.lv2` bundle in each system’s layout, and on a Mac a `.component`.',
        },
      ],
      testHeading: 'And a test of it, with no host',
      testIntro:
        '`Harness` plays audio, a sidechain and automation into the plugin inside an ordinary unit test. This one checks that a change of depth lands on frame 1,000 of the block, and not one frame earlier.',
    },

    today: {
      heading: 'What you get today',
      intro: 'Twenty-eight crates that work together, each usable on its own, one of them a command-line tool. Twenty-seven are on crates.io as version {version}, with their documentation on docs.rs; `manguebyte-wasapi` came after that release and is in the repository only. `manguebyte-core` has no dependencies at all.',
      more: 'Every feature, by area',
    },

    missing: {
      heading: 'Where JUCE is ahead',
      intro:
        'JUCE has more than twenty years of production use behind it, and far more breadth. Today it has, and Manguebyte does not:',
      outro: 'The [roadmap](/roadmap/) says what exists and in what order the gap is being closed.',
    },

    name: {
      heading: 'Crabs with brains',
      body: [
        'The name comes from Recife, the city in the north-east of Brazil where this project was born. Recife is built on mangroves, [[pt:mangue]] in Portuguese.',
        'In the early 1990s a group of local musicians answered the city’s troubles with a manifesto, [[pt:Caranguejos com Cérebro]], “Crabs with Brains”: plug the rich, muddy roots of the region’s culture into the global network of ideas. The image they chose was a satellite dish stuck in the mangrove mud.',
      ],
      more: 'The story of the name',
    },

    ecosystem: {
      heading: 'The Manguebyte ecosystem',
      intro: 'Four more projects from Recife grow from the same mangue, built to run on Manguebyte.',
      more: 'More about Aratu',
      others: {
        heading: 'Built on it by others',
        items: [
          {
            name: 'muser',
            by: 'By cloudbeer · Apache-2.0',
            url: 'https://github.com/claw-works/muser',
            logo: 'img/muser.svg',
            body: 'A headless music-arrangement engine built for AI agents. An agent writes the project as JSON, through a command-line tool or an MCP server, and muser turns it into audio on Manguebyte, which synthesizes its more than 100 built-in instruments. Playing live and rendering to a WAV file share the same code and come out sample for sample the same.',
          },
        ],
      },
    },

    start: {
      heading: 'Start with one dependency',
      intro: 'Manguebyte is on [crates.io]({crateUrl}), with its documentation on [docs.rs]({docsUrl}):',
      tool: 'Or install the command-line tool and let it write a plugin crate for you:',
      guide: 'The getting started guide',
      repo: 'The repository on GitHub',
    },
  },

  beyond: {
    title: 'Where Manguebyte goes beyond JUCE',
    description:
      'Seventeen places where Manguebyte already does something JUCE does not, each with the problem, what JUCE does, what Manguebyte does, the test that proves it and the limit of the claim.',
    kicker: 'Beyond JUCE',
    heading: 'Where it already goes beyond JUCE',
    intro: [
      'JUCE is the reference for what a complete audio framework contains, and Manguebyte’s first goal is to match it. This page is about the second goal: the places where Manguebyte already does something JUCE does not, and how each claim can be checked.',
      'JUCE is far ahead in breadth, and [the last section](#ahead) says where. Nothing in Manguebyte contains JUCE code: see [ADR 0004](repo:docs/adr/0004-juce-as-reference.md).',
    ],
    rulesHeading: 'Three rules keep this page honest',
    rules: [
      '**Every claim points at a test.** If it cannot be verified by running something in the repository, it is not listed.',
      '**Every statement about JUCE has a source**, and describes JUCE’s `master` branch at version {juce} (October 2026). JUCE keeps moving; the JUCE team has announced an “AudioProcessor v2” that targets several of these points, so some of them may change in later releases.',
      '**Limits are stated next to the claim**, not left for the reader to find.',
    ],
    summaryHeading: 'Summary',
    summaryCaption: 'The seventeen claims. Each row links to its section below.',
    table: { claim: 'Claim', juce: 'JUCE {juce}', mangue: 'Manguebyte', checked: 'Checked by' },
    labels: {
      problem: 'The problem',
      juce: 'In JUCE',
      mangue: 'In Manguebyte',
      check: 'Check it',
      limit: 'Limit',
      proofs: 'The proofs',
      showTest: 'Show the test',
    },
    aheadHeading: 'Where JUCE is ahead',
    aheadIntro:
      'JUCE has been in production for more than twenty years, and it shows. Today it has, and Manguebyte does not:',
    aheadOutro:
      '[JUCE_PARITY.md](repo:docs/JUCE_PARITY.md) tracks that gap module by module, and the [roadmap](/roadmap/) says in what order it is being closed.',
    sourceNote:
      'This page follows [docs/BEYOND_JUCE.md](repo:docs/BEYOND_JUCE.md) in the repository at commit `{commit}`. Four limits say a little more, or something newer, from the repository’s other documents: that of section 2 cites what testing in REAPER found; that of section 5 adds, from [TECH_DEBT.md](repo:docs/TECH_DEBT.md), how CI checks the ports that speak MIDI 2.0, and that no MIDI 2.0 device has been tried; that of section 6 says, as the README does, that lilv loads the LV2 plugins in CI; and that of section 9 says, as the README does, that one opt-in crate is under the GPLv3. The last list, of where JUCE is ahead, leaves out SIMD wrappers and lookup tables, which that document still names: the [changelog](repo:CHANGELOG.md) and the [roadmap](repo:ROADMAP.md) say Manguebyte has them now.',
  },

  features: {
    title: 'Features',
    description:
      'What Manguebyte contains today, area by area: core types, DSP and instruments, a live processing graph, parameters, CLAP, VST 3, LV2 and Audio Unit plugins, hosting, MIDI, audio files and devices. And what it does not contain yet.',
    kicker: 'Features',
    heading: 'What exists today',
    intro: [
      'Twenty-eight crates, designed to work together and each usable on its own: take the whole framework, or only the buffer type. Everything listed here is in the repository at commit `{commit}` and covered by its tests, but not all of it is released: twenty-seven of the crates are on [crates.io]({crateUrl}) as version {version}, with their documentation on [docs.rs]({docsUrl}), and what came after that release, `manguebyte-wasapi` among it, is listed under “Unreleased” in the [changelog](repo:CHANGELOG.md). To use it now, depend on the repository.',
      'This is a small part of the road ahead. [What is missing](#missing) is listed just as plainly.',
    ],
    cratesLabel: 'Crates',
    facade: 'The `manguebyte` crate gathers nineteen of the others under one name, with a prelude; the plugin formats, editors, hosting and the sampler are behind features. It leaves seven out: `manguebyte-gfx` and `manguebyte-window`, which the editors are built on, `manguebyte-ump-io`, which the device crate’s MIDI output uses, `manguebyte-state`, for application state, the browser engine `manguebyte-web`, the command-line tool and `manguebyte-pro-io`.',
    missingHeading: 'Not there yet',
    missingIntro: 'These do not exist in Manguebyte today. If you need one of them now, JUCE has it.',
    missingOutro: 'The [roadmap](/roadmap/) lists every planned item and its status, and [where JUCE is ahead](/beyond-juce/#ahead) says the same from the other side.',
  },

  start: {
    title: 'Get started',
    description:
      'Add Manguebyte to a Rust project from crates.io, start a plugin with its command-line tool, make a sound, build the example plugin as CLAP and VST 3, play it without a host and test it in a unit test.',
    kicker: 'Get started',
    heading: 'From nothing to a plugin',
    intro: [
      'Everything on this page comes from the repository’s README and its two example plugins, as they are at commit `{commit}`. That commit comes after the [{version} release]({releaseUrl}). The README’s quick start and the two example plugins are the same as in the release; what came after it, and is not on crates.io yet, is listed under “Unreleased” in the [changelog](repo:CHANGELOG.md).',
      'Before you build on it: Manguebyte is young, {version} is its second release, and **the API will change before 1.0**. Plugin editors exist and are tested in CI; by hand, only Mangue Pluck’s CLAP editor has been opened in a host so far.',
    ],
    steps: {
      before: {
        heading: 'Before you start',
        body: [
          'You need a stable Rust toolchain, version 1.85 or newer.',
          'On Linux, the device backend needs the ALSA development headers, and the JACK host (feature `jack`) the JACK ones (`libjack-jackd2-dev`):',
        ],
      },
      dependency: {
        heading: 'Add the dependency',
        body: [
          'Manguebyte is on [crates.io]({crateUrl}), and the documentation of every crate is on [docs.rs]({docsUrl}). Add it to your `Cargo.toml`:',
        ],
        after: 'To follow the newest work on `main` instead, depend on the repository with a `git` dependency, as the [README](repo:README.md) shows.',
      },
      newPlugin: {
        heading: 'Start a plugin',
        body: [
          'Install the command-line tool, and let it write a plugin crate. The crate depends on the release `cargo mangue` came with; `--manguebyte-git` makes it follow the repository instead, and `--manguebyte-path` a checkout of it.',
        ],
      },
      render: {
        heading: 'Make a sound',
        body: [
          'A tuple of processors is itself a processor. Build a synth voice by putting three of them in a tuple, then render one second of it to a WAV file. This needs no audio hardware.',
        ],
      },
      play: {
        heading: 'Play it live',
        body: ['The same kind of chain, on the default output device. The closure runs on the audio thread.'],
      },
      examples: {
        heading: 'Run the examples',
        body: ['Clone the repository to run its examples and to build the example plugins:'],
      },
      plugin: {
        heading: 'Build a plugin',
        body: [
          '[plugins/pluck](repo:plugins/pluck/src/lib.rs) is a complete instrument in one file: a 16-voice plucked synth with per-note expression and modulation, automation on the exact sample, a reverb and a small editor. [plugins/duck](repo:plugins/duck/src/lib.rs) is the same for an effect: a sidechain ducker with a bypass switch that does not click and an editor with a gain-reduction meter. Each becomes a CLAP, a VST 3, an LV2 plugin and an Audio Unit with one line per format.',
          'Build either one into something a host can load with the framework’s command-line tool, `cargo mangue`, which writes a `.clap` and a `.vst3` in each system’s layout (add `--format lv2` for an `.lv2` bundle, and on a Mac `--format au` for a `.component`):',
        ],
        after:
          '`cargo mangue new my-synth --kind instrument` starts a plugin of your own from a template; `install` copies a plugin into the user’s plugin folders, and `validate` runs the CLAP and VST 3 validators on it (`validate --format au` runs Apple’s `auval` on a `.component`). Both examples go through those validators on every commit, and [were tested by hand in REAPER](proof:host-tests) as CLAP and VST 3 before they had editors; since then [Mangue Pluck’s CLAP editor has been opened there](proof:host-tests-19). [plugins/divisions](repo:plugins/divisions/src/lib.rs) is an instrument with several outputs: a small organ whose Great, Swell, Choir and Pedal go out on four stereo auxiliary buses, and together on the main output. It passes the same validators in CI, and no DAW has loaded it.',
      },
      standalone: {
        heading: 'Play it without a host',
        body: [
          'The standalone wrapper runs the instrument straight on the sound card, with any connected MIDI keyboard. The argument is the level in decibels.',
        ],
      },
      test: {
        heading: 'Test it without a host',
        body: [
          'The same plugin runs inside a unit test through `Harness`, on a machine with no sound card. This test from the example instrument plays an A and checks, by FFT, that 440 Hz is what comes out.',
        ],
      },
      params: {
        heading: 'Declare parameters',
        body: [
          'Parameters are fields of a struct: typed, lock-free, with ranges, units and text conversion. This is the whole declaration from the example effect.',
        ],
      },
      next: {
        heading: 'Where to read next',
        items: [
          '[docs.rs]({docsUrl}): the documentation of every crate of the release.',
          '[ARCHITECTURE.md](repo:docs/ARCHITECTURE.md): how the crates fit together, and which thread runs what.',
          '[The decision records](repo:docs/adr/): why parameters have no listeners, why there is one event stream, and the rest.',
          '[Beyond JUCE](/beyond-juce/): what the framework proves, and the limit of each claim.',
          '[CONTRIBUTING.md](repo:CONTRIBUTING.md): the rules for code that runs on the audio thread.',
        ],
      },
    },
  },

  roadmap: {
    title: 'Roadmap and status',
    description:
      'What exists in Manguebyte and what is planned, phase by phase, and where it stands against each of JUCE’s 24 modules.',
    kicker: 'Roadmap',
    heading: 'What exists and what is planned',
    intro: [
      'Manguebyte aims to become the complete equivalent of JUCE for Rust. That is years of work, so it is split into phases, and each phase leaves the framework useful for a wider set of projects than the one before.',
      '**Nothing here is a promise or a schedule.** It is a statement of direction, and it changes as people show up and build things. If an item interests you, [open an issue]({issuesUrl}) and say so.',
    ],
    legend: 'Legend',
    count: '{done} of {total} done',
    beyondHeading: 'Beyond parity',
    beyondIntro:
      'Matching JUCE is the baseline, not the finish line. These are the places where a framework designed for Rust can do better. They are goals: [what is already proven](/beyond-juce/) has its own page.',
    parityHeading: 'Against JUCE, module by module',
    parityIntro:
      'JUCE {juce} has 24 modules. Parity means the same capability, not the same classes: where Rust or its ecosystem already solves something well, the plan is to not rebuild it. [JUCE_PARITY.md](repo:docs/JUCE_PARITY.md) explains every row.',
    parityTable: { module: 'JUCE module', crates: 'Manguebyte crates', status: 'Status' },
    sourceNote:
      'This page follows [ROADMAP.md](repo:ROADMAP.md) and [docs/JUCE_PARITY.md](repo:docs/JUCE_PARITY.md) at commit `{commit}`.',
  },

  name: {
    title: 'Why “Manguebyte”?',
    description:
      'The name comes from Recife and from mangue bit, the movement the world came to know as manguebeat: local roots plugged into global technology.',
    kicker: 'The name',
    heading: 'Why “Manguebyte”?',
    lede: 'The name comes from Recife, the city in the north-east of Brazil where this project was born.',
    story: [
      'Recife is built on mangroves, [[pt:mangue]] in Portuguese: tidal forests where rivers meet the sea, and one of the most fertile ecosystems on Earth.',
      'In the early 1990s the city was in deep economic trouble, and a group of local musicians answered with a manifesto called [[pt:Caranguejos com Cérebro]], “Crabs with Brains”. Its proposal was to plug the rich, muddy roots of the region’s culture into the global network of ideas. The image they chose was a satellite dish stuck in the mangrove mud.',
      'The movement was called **mangue bit**: [[pt:mangue]] for the mangrove, *bit* for the unit of digital information. The press heard “beat”, and the world came to know it as **manguebeat**. Bands such as Chico Science & Nação Zumbi and Mundo Livre S/A mixed maracatu, coco and ciranda with rock, funk, hip-hop and electronic music, and changed Brazilian music for good.',
    ],
    fitsHeading: 'The name fits in more ways than one',
    fits: [
      {
        term: 'Mangue',
        body: 'is where we come from, and it is the home of the crab, which is both the symbol of the movement and, as it happens, the mascot of Rust.',
      },
      {
        term: 'Byte',
        body: 'is the bit grown up: eight of them, the unit that software is actually written in. It is our nod to *mangue bit*, one step further on.',
      },
      {
        term: 'Music',
        body: 'It is a music name for a music framework, taken from a movement that was about connecting local roots to global technology. That is what open source does.',
      },
    ],
    logoHeading: 'So the logo is a crab',
    logo: 'A crab with headphones and a guitar: a crab with brains, making noise.',
    quote: 'A satellite dish stuck in the mangrove mud.',
    quoteSource: 'The image of the manifesto',
  },

  // The projects of the ecosystem, shown on the home page and on Aratu’s.
  projects: [
    {
      id: 'manguebyte',
      name: 'Manguebyte',
      status: 'This framework',
      body: 'The open-source audio framework for Rust, under MIT or Apache-2.0, released on crates.io. Aratu already plays on its browser engine, and its Aratu Bridge plugin plays the same music in a DAW; Caecilia and Parabolic are built on it.',
    },
    {
      id: 'aratu',
      name: 'Aratu',
      status: 'In development',
      body: 'A live-coding language that reads like music: measures, beats and note values first, in Portuguese, Spanish and English. Its editor runs in the browser and plays on Manguebyte.',
    },
    {
      id: 'caecilia',
      name: 'Caecilia',
      status: 'Alpha',
      body: 'A virtual pipe organ written in Rust on Manguebyte: a program of its own and VST3 and CLAP plugins.',
    },
    {
      id: 'parabolic',
      name: 'Parabolic',
      status: 'In development',
      body: 'A tool for musicians to turn their own sounds into plugins and samplers without writing code.',
    },
    {
      id: 'mare',
      name: 'MARÉ',
      status: 'In design',
      body: 'Multi-device Audio Realtime Exchange: an open protocol for low-latency audio and MIDI, to replace ASIO. Many programs on one device at once, many devices as one, MIDI 2.0 on the same clock.',
    },
  ],

  caecilia: {
    title: 'Caecilia: a virtual pipe organ in Rust',
    description:
      'Caecilia is an open-source virtual pipe organ written in Rust on Manguebyte: a program of its own and VST3 and CLAP plugins. Download the alpha for Windows or Linux and hear the demonstrations.',
    kicker: 'The Manguebyte ecosystem',
    heading: 'Caecilia',
    lede: 'An open-source virtual pipe organ written in Rust on Manguebyte: a program of its own and VST3 and CLAP plugins.',
    status:
      '**Alpha.** Still in active development, and the sound is still being worked on.',
    logoAlt: "Caecilia's golden C",
    download: 'Download for Windows (alpha)',
    source: 'Code on GitHub',
    downloadHeading: 'Download',
    downloadBody: [
      'Version **2.0.0-alpha.2** has a [64-bit Windows installer](caecilia-windows), which installs the program and the VST3 and CLAP plugins. Organs you add go in `%APPDATA%\\Caecilia\\Organs`, and the console’s Organs page lists them beside the ones it carries.',
      'The installer is not digitally signed yet, so Windows SmartScreen may warn you: choose **More info**, then **Run anyway**. The known limits are in the [release notes](caecilia-release). The sound has not changed since 2.0.0-alpha.1: the same passage renders the same samples, bit for bit, checked on one machine through CLAP and VST3.',
    ],
    // Shown only once the Linux file exists (see site.config.mjs).
    downloadLinux: 'Download for Linux (alpha)',
    downloadBodyLinux: [
      'The Linux version (x86_64) is [one `.tar.gz`](caecilia-linux) with the program, its console and the CLAP and VST3 plugins, with a `.sha256` file next to it. Extract it and run `./caecilia`. It needs only ALSA’s library and glibc 2.35 or newer (Ubuntu 22.04, Debian 12 and Fedora 36 or later), and it runs on X11, or on Wayland through XWayland. Organs go in `~/.config/caecilia/organs`, where the console’s Organs page lists them, or come on the command line with `--organ`; there is no button to open a file, on Linux or on Windows.',
      'In a Linux host, the CLAP and VST3 plugins’ console opens inside the host’s window. Every build checks that on a virtual X server, in both formats: it opens at its size, runs from the host’s loop, takes the host’s scale and a smaller window, and closes and opens again cleanly. No Linux DAW has tried it yet. It is X11 only (XWayland on Wayland) and x86_64 only, and there are no distribution packages yet.',
    ],
    systems: [
      { id: 'windows', name: 'Windows', detail: '64-bit' },
      { id: 'linux', name: 'Linux', detail: 'x86_64 (Intel/AMD)' },
      { id: 'macos', name: 'macOS', detail: 'Apple Silicon' },
    ],
    get: 'Download the alpha',
    soon: 'In preparation',
    videosHeading: 'Hear it',
    videosIntro: 'Four demonstrations, [also as a YouTube playlist](caecilia-playlist). A video loads only when you press play.',
    videoTitles: ['Demonstration I', 'Demonstration II', 'Demonstration III', 'Demonstration IV'],
    whatHeading: 'What it is',
    what: [
      'Caecilia is a pipe organ you play on a computer, as a program of its own or as a VST3 and CLAP plugin inside a DAW. It is open source, under the Apache-2.0 licence, and developed by Alesson Queiroz.',
      'It comes with the Caecilia Pipe Organ, in the French style: two manuals and pedal (Grand-Orgue, Récit and Pédale) and 32 stops. An organ is a JSON file of windchests, ranks, divisions, stops and couplers, so other organs can be loaded, and they change live, without a click.',
      'Its console is drawn as an organ console: drawstops, manuals with pistons, swell and crescendo shoes, a pedalboard and wind gauges in millimetres of water. It also plays by itself, with pieces that draw their own stops, so you can hear the organ without a keyboard. And there is registration by a stop\'s nature (every string of the Récit, say), undo and redo with a history, combinations on the pistons, and MIDI learn: press a stop or a piston, then move a key, pedal or controller.',
    ],
    soundHeading: 'How the sound works',
    sound: [
      '**No recorded samples.** Every pipe is computed in real time, as a sum of partials: sines that follow the wind, each with its own slow drift. With no recording, there is no loop for the ear to catch repeating.',
      '**The wind is the heart of the model.** A reservoir, like an organ\'s bellows, has its pressure worked out every audio block under the air the sounding pipes draw, and each windchest follows it behind its own regulator. A full chord makes the wind give way, and the pipes answer in pitch, level and brightness. The tremulant shakes the wind\'s pressure, not the output\'s volume.',
      '**Every rank has its own voice.** Partials do not start together, mixtures break back an octave as they climb the keyboard, reeds have formants fixed in hertz, and the treble has its own tilt of timbre.',
      '**From the key to the room.** A key is one event: the engine turns it into one voice for each rank drawn in the division, plus those the couplers lend. Each voice goes to the bus of its rank\'s windchest, enclosed chests pass through their swell box, and everything sums. Then come the reverb (room, chamber, hall, cathedral or plate) and a five-band equaliser, with eight historical temperaments on any key and the pitch of A of your choice.',
      '**What is still to come.** The sound is still being worked on. Next are each pipe\'s place in space, a church\'s first reflections and a more realistic attack.',
    ],
    devHeading: 'How it was made',
    dev: [
      'The first Caecilia was written in C++ with JUCE, with its console as a web page inside a WebView. Version 2.0 is a full rewrite in Rust: no JUCE, no WebView and no JavaScript. The old code is kept at the tag [v1-cpp-final](caecilia-v1).',
      'What version 1.x measured was frozen as a reference, and 2.0\'s tests compare its sound and behaviour with that reference, so the port loses nothing on the way. The reference is the floor, not the goal: the goal is to go past it.',
      'Nothing is copied from other organs: no code from JUCE or from GPL projects such as GrandOrgue and Aeolus is read. The spectra of each family come from version 1.x and are checked against it. The tilt of the treble, the drift of the pipes and the headroom per pipe were redone from the public literature on pipe acoustics and from our own measurements. And on the audio path nothing allocates memory, locks or waits, even while an organ changes or a demonstration plays: tests with an allocator that counts calls prove it.',
    ],
    frameworkHeading: 'How it uses Manguebyte',
    frameworkIntro: 'What is an organ\'s stays in Caecilia: the wind, the voices, the engine, the registration and the console. What would serve any audio program comes from Manguebyte, and what was missing was built there, where other projects can use it too.',
    framework: [
      { term: 'The voices', body: '`manguebyte-dsp`\'s `PartialBank` computes the partials with the processor\'s vector instructions, with the same result bit for bit on those it has run on so far: SSE2, AVX and AVX2.' },
      { term: 'Several cores', body: '`manguebyte-core`\'s `RenderPool` shares the voices among the cores inside the audio callback, without changing a bit of the result.' },
      { term: 'Sound and tuning', body: 'The reverb, the equaliser\'s filters, the limiter and the temperaments, with Scala scales, come from `manguebyte-dsp`.' },
      { term: 'Plugin and program', body: 'The same code becomes CLAP and VST3 with `manguebyte-plugin`, `manguebyte-clap` and `manguebyte-vst3`, and a program of its own with `manguebyte-standalone`, which looks after the sound card and the MIDI devices.' },
      { term: 'The console', body: 'Everything you see is drawn natively, with `manguebyte-gfx`, `manguebyte-ui`, `manguebyte-gui` and `manguebyte-window`. The installer is made with the same toolkit.' },
      { term: 'MIDI', body: '`manguebyte-midi` reads the MIDI files of the pieces the organ plays by itself.' },
    ],
    frameworkOutro: 'The road runs back too: rendering on several cores, tuning, streaming samples and the CPU governor were made with it in mind too; the first two already play in the alpha, the others do not yet. The blocks for a pipe\'s place in space and for air and attack per partial were born of its requests; they are built and tested, and in Caecilia\'s code, but not yet in a published version.',
    contact: 'To talk about it, write to [alessonqueiroz.dev@gmail.com](mailto:alessonqueiroz.dev@gmail.com).',
  },

  parabolic: {
    title: 'Parabolic: build plugins and samplers without writing code',
    description:
      'Parabolic is a plugin and sampler generator for musicians, built on Manguebyte. It is in development, and here are its screens.',
    kicker: 'The Manguebyte ecosystem',
    heading: 'Parabolic',
    lede: 'Build your own audio plugins and samplers without writing code: you shape a sound with the controls a musician already knows and press one button to get a real plugin.',
    status:
      '**In development.** There is no version to download yet, and the code is not public yet.',
    logoAlt: 'The Parabolic logo: an orange crab wearing headphones at a pad controller, under a satellite dish sending out waves',
    screensHeading: 'The screens',
    screensIntro: 'Captures of the program as it is today, made by the program itself. The interface exists in English, Portuguese and Spanish, in a light and a dark mode.',
    whatHeading: 'What it is',
    what: [
      'Parabolic is a plugin and sampler generator for musicians. You shape a sound with the controls you already know (samples, oscillators, filters, envelopes, effects, a keyboard) and press one button to get a real plugin, in CLAP or VST 3.',
      'Tools that turn ideas into plugins already exist, but each asks the musician to become something else first: a patcher, a programmer, or a customer of someone else\'s player. Parabolic speaks the musician\'s language.',
      'The name comes from Recife\'s manguebeat, whose symbol is a satellite dish planted in the mud of the mangrove, pulling signals from the world and sending the mangue\'s back out. Parabolic is that dish for sound: it receives what a musician imagines and transmits it as a plugin anyone can open.',
    ],
    doesHeading: 'What you can do',
    does: [
      { term: 'Sampler', body: 'Import your samples: the program maps them across the keyboard, and you set start, end and loop on the waveform, with volume, attack and release.' },
      { term: 'Synthesiser', body: 'A layer together with the sampler: oscillators, with a wavetable and unison on the first, a sub and noise, a filter and envelopes.' },
      { term: 'Effects', body: 'A chain of effects you build and reorder, each with its own panel.' },
      { term: 'Drums', body: 'A grid of the 16 main pieces of the General MIDI map and any other key the kit uses: drop a sample on a pad and set its level, pan and tuning.' },
      { term: 'Presets', body: 'Ready sounds by category to start from. Your own stay in My sounds, with every control, and serve in every project.' },
      { term: 'Export', body: 'Give a name, a maker, a version and a description and choose CLAP, VST 3 or SFZ, with no compiler on your machine and checks before it exports. The plugin has a panel of its own, made without programming, with the controls in use, an output meter and a light or dark theme. For now, on 64-bit Windows only. SFZ carries the samples, the map, the tuning, the gain and the loops, without effects or the synthesiser.' },
    ],
    howHeading: 'How it works',
    how: [
      'A project is a folder: a text document with everything you did, with undo and redo, and the sample files, which are never changed. Before it is heard, a project is compiled into a frozen description of what to play.',
      'The preview inside Parabolic and the exported plugin play that same description, on the same engine. Exporting compiles nothing: a plugin is a ready-made engine with your instrument appended to it, which is why it needs no compiler on the machine of whoever makes it.',
    ],
    frameworkHeading: 'How it uses Manguebyte',
    framework: [
      'Parabolic is built entirely on Manguebyte: the sampler and the sound come from `manguebyte-sampler` and `manguebyte-dsp`, the plugins from `manguebyte-clap` and `manguebyte-vst3`, the samples from `manguebyte-formats` and `manguebyte-analysis`, the projects from `manguebyte-state`, and what you see from `manguebyte-ui` and `manguebyte-gui`.',
      'With that it inherits the framework\'s rules: nothing on the audio thread allocates memory, locks, waits or panics. What Parabolic lacks is asked of the framework and built there, in the open.',
    ],
    licenceHeading: 'Licence',
    licence: 'Parabolic will be free for personal, educational and research use, under the PolyForm Noncommercial 1.0.0. Commercial use, including selling plugins made with it, needs a commercial licence. Manguebyte stays under MIT or Apache-2.0.',
    shots: [
      { id: 'sampler-en', caption: 'Sampler: the samples, the loop and the key map' },
      { id: 'synth', caption: 'Synthesiser' },
      { id: 'effects', caption: 'Effects' },
      { id: 'drums', caption: 'Drums: one pad for each piece' },
      { id: 'presets', caption: 'Presets' },
      { id: 'dark', caption: 'The dark mode' },
    ],
  },

  aratu: {
    title: 'Aratu: a live-coding language that reads like music',
    description:
      'Aratu is a live-coding language for musicians: measures, beats and note values first, in Portuguese, Spanish and English. Its editor runs in the browser, with a course of 24 lessons, and plays on Manguebyte’s browser engine.',
    kicker: 'The Manguebyte ecosystem',
    heading: 'Aratu',
    lede: 'A live-coding language that reads like music: measures, beats and note values first, in Portuguese, Spanish and English, in the browser. In development, and playing on Manguebyte.',
    status:
      '**In development.** The language reads, checks and schedules every example in its book, and the editor runs in the browser with nothing to install. Its DAW button plays the page through Manguebyte’s [Aratu Bridge](#bridge) plugin on a DAW track, so far [against a stand-in plugin](proof:aratu-daw), not yet in a real DAW.',
    mascotAlt: 'Aratu, an orange mangrove crab wearing headphones, coding music on a laptop',
    tryIt: 'Try it in the browser',
    whatHeading: 'Time the way a musician counts it',
    what: [
      'Aratu is a live-coding language and environment for people who know music. Measures, time signatures, note values and tempo come first, so that what you type is laid out in time the way a musician already thinks about it.',
      'Note names work in solfège ([[pt:dó4 ré4 mi4]]) as well as in letters, and the keywords themselves can be written in Portuguese, Spanish or English. When a bar does not add up, Aratu says so in a musician’s words, in any of the three. It runs in the browser, and a DAW button plays it through Manguebyte’s Aratu Bridge plugin, led by the host’s transport ([so far against a stand-in plugin](proof:aratu-daw), not yet in a real DAW).',
    ],
    placesHeading: 'Three places in the editor',
    places: [
      {
        term: 'Learn',
        body: 'A course of 24 lessons, from the first sound to a whole piece, made for the classroom: rhythm and meters, Brazilian percussion, melody and harmony, dynamics and form, tempo and feel, playing live, sound and mixing. It ends with a maracatu project. Every example plays on the page, and every exercise is checked by what it plays, with what differs told bar by bar.',
      },
      {
        term: 'Manual',
        body: 'The whole language in 21 chapters, in the same order as the course, with every example playable.',
      },
      {
        term: 'Play',
        body: 'A free editor with an editable rhythm map, a knob beside every number that sets the tempo or the sound, and a Sounds panel. A change made while it plays comes in at the next bar line, or at the next beat. A stage mode shows only the code, full screen, for playing in front of an audience.',
      },
    ],
    tasteHeading: 'A taste',
    tasteIntro: 'From Aratu’s README. A space separates beats, symbols written together share their beat (`cc` is two eighths), `_` holds and `-` rests; chords are written as a lead sheet, and strums with `d` and `u`.',
    engineHeading: 'Built on Manguebyte',
    engine:
      'The editor plays through `manguebyte-web`, Manguebyte’s engine for the browser: every voice in its Sounds panel, from sampled instruments to modelled strings, FM, an organ, an acid bass and a synth, each part’s effects, and the master bus with its true-peak limiter. At Aratu’s pinned commit its Brazilian percussion lines, the guitar’s golpe and the clap (except on the 808) still play on provisional sounds of its own, in Web Audio; Manguebyte’s engine now [synthesises them on every drum kit](proof:web-percussion), at the same level on each. The engine is Manguebyte at commit `44da4f1`, the 0.2.0 release and a few commits after it, built in Aratu’s CI. That CI [checks the committed engine against the build of the pinned commit](proof:aratu-engine-ci), runs the engine’s own JavaScript tests on it and, for a change of engine, plays five of the examples on the old engine and the new one and fails if a piece goes silent or its level moves by more than a decibel. [Aratu’s notes](proof:aratu-engine-update) say what the update changed in `manguebyte-web`: two mixing loops, now vectorised, so the sound can differ a little from before; what the crates under it have gained since, such as tunings, new effects and sampler filters, the engine Aratu has does not offer from JavaScript. The engine itself is still [in progress](/roadmap/#phase-5): tested natively and in Node.js, its demo tried once in Chromium, not yet under load in a browser.',
    bridgeHeading: 'In a DAW: the Aratu Bridge',
    bridge: [
      'Manguebyte’s [Aratu Bridge](repo:plugins/aratu-bridge/) is an example CLAP, VST 3 and Audio Unit instrument that runs the browser’s engine inside a DAW. The page sends it the music, not the audio: the control calls and event records it would send its own engine, timed in beats, over a WebSocket on 127.0.0.1. The plugin plays them with `manguebyte-web` built natively, on the DAW’s device and in time with its transport, so the sound lands on a DAW track like any other instrument’s. A session sent over a real socket renders the same, bit for bit, as the engine renders it alone. On the page’s side, [bridge.js](proof:bridge-js) offers the same methods as the engine in the browser, though the six that read the engine’s state back, such as `paramValue` and `partLevels`, are not answered over the network; [the protocol](proof:bridge-doc) is written down, and wiring it into Aratu is Aratu’s side to write.',
      'It has been tried by hand once: on 19 October 2026, a page in Chromium served from `http://127.0.0.1` played through the CLAP build in REAPER 7.82 on Windows, which applied all 44 events the page sent, none late and none dropped, following REAPER’s tempo. Other DAWs, the VST 3 and AU builds, other browsers and `https://` pages are not tried yet, and the plugin has no editor and one stereo output.',
    ],
    bridgeProofsIntro: 'What backs this, at commit `{commit}`: three tests that run in Manguebyte’s CI, the record of the hand test, and the list of what is still owed:',
    nameHeading: 'Why “Aratu”?',
    name: 'The aratu is a crab of the mangrove, the [[pt:mangue]] of Recife that gave manguebeat, and Manguebyte, their names.',
    licenceHeading: 'Licence',
    licence: 'Aratu is free software under the GNU Affero General Public License, version 3 or later, with two added terms: works that contain Aratu keep the attribution “Made with Aratu, by Alesson Lucas Oliveira de Queiroz”, and the name and the mascot are not licensed as trademarks. The course and the manual are under CC BY-SA 4.0, and there is a commercial licence for use without the AGPL’s obligations ([its README](proof:aratu-licence)). Manguebyte, which it plays on, stays under MIT or Apache-2.0.',
    proofsHeading: 'What its tests check',
    proofsIntro: 'Aratu has its own [repository]({aratuUrl}) and CI, at commit `{aratuCommit}`. These tests run there on every commit:',
    readHeading: 'Read more',
    links: {
      repo: 'Aratu on GitHub',
      manual: 'Read the manual',
      vision: 'The vision',
    },
  },

  contribute: {
    title: 'Contribute',
    description:
      'How to help build Manguebyte: where help is needed, the clean-room rule, the checks to run, the rules for real-time code, and the licence.',
    kicker: 'Contribute',
    heading: 'Built in the open',
    intro: [
      'Manguebyte is a large project with a long road ahead, and it only gets there if many people build it together. Contributions are welcome, from typo fixes to whole new crates.',
      'Everything in the repository is in English: code, comments, commit messages, issues and pull requests. Imperfect English is completely fine.',
    ],
    waysHeading: 'Ways to help',
    ways: [
      { term: 'Report a bug', body: 'Open an issue with [the bug report form](proof:issue-bug): what you did, what you expected and what happened. A small program that reproduces the problem is worth a lot.' },
      { term: 'Ask a question', body: 'Questions, and ideas not yet ready to be an issue, go to [Discussions]({discussionsUrl}).' },
      { term: 'Propose a feature', body: 'Open an issue with [the feature request form](proof:issue-feature) before writing a large change, so the design can be discussed first. The [roadmap](/roadmap/) lists what is planned.' },
      { term: 'Improve documentation', body: 'Clearer explanations and better examples are always welcome.' },
      { term: 'Write code', body: 'Pick an item from the roadmap or an open issue, comment that you are taking it, and send a pull request. Issues labelled [good first issue]({goodFirstUrl}) are small and a good place to begin.' },
    ],
    cleanHeading: 'One rule above the others: clean room',
    clean: [
      'Manguebyte is inspired by what JUCE makes possible, but it contains no JUCE code and must never contain any. JUCE is licensed under the AGPL or a commercial licence, both incompatible with this project’s.',
      '**Do** use JUCE’s module list, public documentation, changelog, issue tracker and forum to decide what to build and which designs to avoid.',
      '**Never** copy, translate or paraphrase JUCE source code, and do not write an implementation with the corresponding JUCE implementation open. The same goes for any other project whose licence is not compatible with MIT or Apache-2.0.',
      'Work from specifications, standards, papers, textbooks and your own knowledge. The reasoning is in [ADR 0004](repo:docs/adr/0004-juce-as-reference.md).',
    ],
    setupHeading: 'Set up and check',
    setup: [
      'You need a stable Rust toolchain, 1.85 or newer, with `rustfmt` and `clippy`. On Linux, also the ALSA development headers, and the JACK ones, which `--all-features` builds.',
      'Before opening a pull request, run the same checks the CI runs. One script does all of them and stops at the first failure:',
    ],
    setupAfter:
      'A pull request should do one thing and say what and why; include tests for new behaviour and for fixed bugs; document every public item; and keep the build free of warnings.',
    realtimeHeading: 'Writing real-time code',
    realtimeIntro:
      'Code on the audio thread has a deadline of a few milliseconds, every time. In `Processor::process` and anything it calls:',
    realtime: [
      '**Do not allocate or free memory.** Allocate in `prepare`.',
      '**Do not lock.** Use atomics or the wait-free queue.',
      '**Do not block or do I/O.** No files, no network, no printing.',
      '**Do not panic.** Validate in `prepare`, and clamp instead of asserting.',
    ],
    realtimeAfter:
      'These rules are enforced: [a test](proof:no-heap) replaces the allocator with one that counts and fails if a processor touches the heap while processing. When you add a processor, add it to that test.',
    licenceHeading: 'Licence of contributions',
    licence: [
      'Manguebyte is dual licensed under [MIT](proof:licence-mit) and [Apache-2.0](proof:licence-apache). Unless you explicitly state otherwise, any contribution you intentionally submit for inclusion in the project, as defined in the Apache-2.0 licence, is dual licensed in the same way, without any additional terms or conditions.',
      'The one exception is `crates/manguebyte-pro-io`, which is under the [GPLv3](proof:pro-io-licence) only, for the reason [its README](proof:pro-io-readme) gives: a contribution to it is under the GPLv3.',
    ],
    securityHeading: 'Security problems',
    security: 'Do not open a public issue for a security problem. Report it privately, as [SECURITY.md](proof:security) describes.',
    conductHeading: 'Conduct',
    conduct:
      'Be kind, be patient and assume good faith. Criticise code, not people. This project wants contributors of every background and experience level, and harassment or disrespect of any kind is not accepted. The [Code of Conduct](proof:conduct) sets this out in full and says how to report a problem.',
    contactHeading: 'Where to go',
    links: {
      guide: 'The full contributing guide',
      issues: 'Issues on GitHub',
      goodFirst: 'Good first issues',
      discussions: 'Discussions',
      roadmap: 'The roadmap',
      email: 'Write to the author',
    },
  },
};
