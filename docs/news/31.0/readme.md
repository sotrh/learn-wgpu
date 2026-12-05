# Update to 31.0

```rust
let desc = wgpu::TextureDescriptor {
    size,
    mip_level_count: 1,
    sample_count: 1,
    dimension: wgpu::TextureDimension::D2,
    format,
    usage: wgpu::TextureUsages::TEXTURE_BINDING | wgpu::TextureUsages::COPY_DST,
    label: None,
    view_formats: &[],
    // NEW
    texture_binding_view_dimension: None,
};
```

```rust
let surface_format = surface_caps
    .formats
    .iter()
    .copied()
    .find(|f| f.has_srgb_suffix())
    .unwrap_or(surface_caps.formats[0]);
```

```rust
let (device, queue) = adapter
    .request_device(&wgpu::DeviceDescriptor {
        label: None,
        required_features: wgpu::Features::empty(),
        experimental_features: wgpu::ExperimentalFeatures::disabled(),
        // WebGL doesn't support all of wgpu's features, so if
        // we're building for the web we'll have to disable some.
        required_limits: if cfg!(target_arch = "wasm32") {
            wgpu::Limits::downlevel_webgl2_defaults()
        } else {
            wgpu::Limits::default()
        },
        memory_hints: Default::default(),
        trace: wgpu::Trace::Off,
        default_queue: wgpu::QueueDescriptor::default(),
    })
```
