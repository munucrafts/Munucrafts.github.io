// Projects
    const PROJECTS = [
      {
        id: 'kofu',
        title: 'Kofu Engine',
        thumbnailImage: '/images/kofu/thumbnail.png',
        images: [
          '/images/kofu/kofu.gif',
          '/images/kofu/kofu1.png',
          '/images/kofu/kofu2.png',
          '/images/kofu/kofu3.png'
        ],
        tag: 'Graphics Engine',
        tagClass: 'tag-graphics-engine',
        icon: 'fa-solid fa-cube',
        subtitle: 'OpenGL Powered Graphics Engine',
        desc: 'Kofu Engine is an OpenGL-powered real-time rendering graphics engine built in C++, focusing on low-level rendering systems and engine architecture.',
        features: [
          { icon: 'fa-solid fa-cube', text: 'OpenGL rendering pipeline' },
          { icon: 'fa-solid fa-window-maximize', text: 'GLFW windowing + GLAD (OpenGL 4.6)' },
          { icon: 'fa-solid fa-layer-group', text: 'VBO, VAO, EBO, FBO abstractions' },
          { icon: 'fa-solid fa-cubes', text: 'Static meshes, instancing, skybox, lights' },
          { icon: 'fa-solid fa-eye', text: 'LIT / UNLIT / DEPTH / NORMAL modes' },
          { icon: 'fa-solid fa-wand-magic-sparkles', text: 'MSAA anti-aliasing' },
          { icon: 'fa-solid fa-file-code', text: 'GLTF + stb_image asset pipeline' },
          { icon: 'fa-solid fa-lightbulb', text: 'Directional, point, spot lights + shadows' },
          { icon: 'fa-solid fa-camera', text: 'Perspective camera with WASDQE controls' },
          { icon: 'fa-solid fa-sliders', text: 'Dear ImGui editor panels + gizmos' },
          { icon: 'fa-solid fa-volume-high', text: 'OpenAL audio system' }
        ],
        chips: ['C++', 'OpenGL', 'Rendering', 'Graphics Programming', 'Engine Development'],
        link: 'https://github.com/munucrafts/Kofu-Engine'
      },
      {
        id: 'raster',
        title: 'Rocken Raster',
        thumbnailImage: '/images/rocken/thumbnail.png',
        images: [
          '/images/rocken/rocken.gif',
          '/images/rocken/rocken1.png',
          '/images/rocken/rocken2.png',
          '/images/rocken/rocken3.png',
          '/images/rocken/rocken4.png'
        ],
        tag: 'Software Rasterizer',
        tagClass: 'tag-rasterizer',
        icon: 'fa-solid fa-draw-polygon',
        subtitle: 'CPU Software Rasterizer Written in C++',
        desc: 'A CPU-based software rasterizer implementing the full graphics pipeline including rasterization, culling, projection, and baking etc.',
        features: [
          { icon: 'fa-solid fa-draw-polygon', text: 'Triangle rasterization' },
          { icon: 'fa-solid fa-scissors', text: 'Clip-space & backface culling' },
          { icon: 'fa-solid fa-camera', text: 'Full camera controls (move, pan, zoom)' },
          { icon: 'fa-solid fa-layer-group', text: 'Depth testing' },
          { icon: 'fa-solid fa-palette', text: 'Material system (texture + color)' },
          { icon: 'fa-solid fa-sun', text: 'Directional lighting' },
          { icon: 'fa-solid fa-cloud', text: 'Exponential fog' },
          { icon: 'fa-solid fa-code-branch', text: 'Transform + projection baking' },
          { icon: 'fa-solid fa-music', text: 'OpenAL audio system' }
        ],
        chips: ['C++', 'Software Rasterization', 'Rendering', 'Graphics Programming'],
        link: 'https://github.com/munucrafts/Rocken-Raster'
      },
      {
        id: 'rayzer',
        title: 'Rayzer',
        thumbnailImage: '/images/rayzer/thumbnail.png',
        images: [
          '/images/rayzer/rayzer1.png',
          '/images/rayzer/rayzer2.png',
          '/images/rayzer/rayzer3.png'
        ],
        tag: 'Ray Tracer',
        tagClass: 'tag-renderer',
        icon: 'fa-solid fa-lightbulb',
        subtitle: 'Ray Tracing Renderer Written in C++',
        desc: 'A CPU-based ray tracer exploring ray tracing fundamentals including intersections, reflections, materials, and recursive light transport.',
        features: [
          { icon: 'fa-solid fa-lightbulb', text: 'Ray tracing pipeline' },
          { icon: 'fa-solid fa-circle', text: 'Ray-object intersection' },
          { icon: 'fa-solid fa-arrows-spin', text: 'Recursive ray bouncing' },
          { icon: 'fa-solid fa-fill-drip', text: 'Material system (roughness, emission)' },
          { icon: 'fa-solid fa-layer-group', text: 'Accumulation buffer' },
          { icon: 'fa-solid fa-shuffle', text: 'Randomized scattering' }
        ],
        chips: ['C++', 'Ray Tracing', 'Path Tracing', 'Rendering', 'Graphics Programming'],
        link: 'https://github.com/munucrafts/Rayzer'
      },
      {
        id: 'thumbnails',
        title: 'UE Thumbnail Extractor',
        thumbnailImage: '/images/thumbnail-extractor/thumbnail.png',
        images: ['/images/thumbnail-extractor/thumbnail-extractor1.png'],
        tag: 'UE Tools',
        tagClass: 'tag-tools',
        icon: 'fa-solid fa-image',
        subtitle: 'Asset Thumbnail Extraction in Unreal Engine',
        desc: 'A plugin to extract Unreal Engine 5.3 and above asset thumbnails as PNGs and remove their background using Python and Rembg.',
        features: [
          { icon: 'fa-solid fa-image', text: 'Thumbnail extraction' },
          { icon: 'fa-solid fa-file-export', text: 'PNG export' },
          { icon: 'fa-solid fa-wand-magic-sparkles', text: 'Background removal pipeline' },
          { icon: 'fa-solid fa-toolbox', text: 'Editor integration' }
        ],
        chips: ['Unreal Engine', 'C++', 'Python', 'Tools', 'UE Blueprints'],
        link: 'https://github.com/munucrafts/CPP-UE-GetThumbnails'
      },
      {
        id: 'archviz',
        title: 'UE ArchViz Multiplayer',
        thumbnailImage: '/images/archviz-multi/thumbnail.png',
        images: [
          '/images/archviz-multi/archviz-multi1.png',
          '/images/archviz-multi/archviz-multi2.png',
          '/images/archviz-multi/archviz-multi3.png'
        ],
        tag: 'Unreal Engine',
        tagClass: 'tag-unreal',
        icon: 'fa-solid fa-building',
        subtitle: 'Session Based Multiplayer Architectural Visualization.',
        desc: 'A multiplayer architectural visualization project enabling collaborative walkthroughs with customizable environments for Unreal Engine 5.4 and above.',
        features: [
          { icon: 'fa-solid fa-users', text: 'Multiplayer sessions + lobby system' },
          { icon: 'fa-solid fa-user', text: 'First-person & orbital pawns' },
          { icon: 'fa-solid fa-sliders', text: 'UI control system' },
          { icon: 'fa-solid fa-palette', text: 'Material configurators' },
          { icon: 'fa-solid fa-layer-group', text: 'Streaming level modifiers' },
          { icon: 'fa-solid fa-car', text: 'Spline-based car system' },
          { icon: 'fa-solid fa-sun', text: 'Day-night cycle' },
          { icon: 'fa-solid fa-network-wired', text: 'Replicated movement + avatars' }
        ],
        chips: ['Unreal Engine', 'Multiplayer', 'C++', 'UE Blueprints'],
        link: 'https://github.com/munucrafts/UE-ArchViz-Multiplayer'
      },
      {
        id: 'hoverboard',
        title: 'UE Hoverboard System',
        thumbnailImage: '/images/hoverboard/thumbnail.png',
        images: ['/images/hoverboard/hoverboard.gif', '/images/hoverboard/hoverboard1.png'],
        tag: 'Gameplay',
        tagClass: 'tag-game-engine',
        icon: 'fa-solid fa-person-running',
        subtitle: 'Hoverboard Gameplay System in Unreal Engine',
        desc: 'A hoverboard gameplay system with custom hoverboard physics, movement, jump, boost, and more player controls for Unreal Engine 5.2 and above.',
        features: [
          { icon: 'fa-solid fa-person-running', text: 'Custom movement system' },
          { icon: 'fa-solid fa-wind', text: 'Tick based hoverboard physics' },
          { icon: 'fa-solid fa-gamepad', text: 'Player controls' },
          { icon: 'fa-solid fa-gears', text: 'Gameplay framework' }
        ],
        chips: ['Unreal Engine', 'Gameplay Programming', 'C++', 'Physics Programming', 'UE Blueprints'],
        link: 'https://github.com/munucrafts/CPP-UE-Hoverboard'
      }
    ];
