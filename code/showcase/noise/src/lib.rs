use wgpu::util::DeviceExt;

const WORK_GROUP_SIZE: u32 = 16;

#[derive(Debug, Clone, Copy, bytemuck::NoUninit)]
#[repr(C)]
pub struct NoiseOptions {
    pub output_size: glam::UVec2,
    pub position: glam::Vec2,
    pub pixel_scale: f32,
    pub mode: NoiseMode,
}

#[derive(Debug, Clone, Copy, bytemuck::NoUninit)]
#[repr(u32)]
pub enum NoiseMode {
    Value = 0,
    Gradient,
}

pub struct Noise {
    pub options: NoiseOptions,
    pub texture: wgpu::Texture,
    pub texture_view: wgpu::TextureView,
}

pub struct NoisePipeline {
    generate_noise: wgpu::ComputePipeline,
    bg_layout: wgpu::BindGroupLayout,
}

impl NoisePipeline {
    pub fn new(device: &wgpu::Device) -> Self {
        let copy_texture_format = wgpu::TextureFormat::R32Float;

        let shader = device.create_shader_module(wgpu::include_wgsl!("noise.wgsl"));

        let bg_layout = device.create_bind_group_layout(&wgpu::BindGroupLayoutDescriptor {
            label: Some("NoisePipeline"),
            entries: &[
                wgpu::BindGroupLayoutEntry {
                    binding: 0,
                    visibility: wgpu::ShaderStages::COMPUTE,
                    ty: wgpu::BindingType::Buffer {
                        ty: wgpu::BufferBindingType::Uniform,
                        has_dynamic_offset: false,
                        min_binding_size: None,
                    },
                    count: None,
                },
                wgpu::BindGroupLayoutEntry {
                    binding: 1,
                    visibility: wgpu::ShaderStages::COMPUTE,
                    ty: wgpu::BindingType::StorageTexture {
                        access: wgpu::StorageTextureAccess::WriteOnly,
                        format: copy_texture_format,
                        view_dimension: wgpu::TextureViewDimension::D2,
                    },
                    count: None,
                },
            ],
        });

        let pipeline_layout = device.create_pipeline_layout(&wgpu::PipelineLayoutDescriptor {
            label: Some("NoisePipeline"),
            bind_group_layouts: &[Some(&bg_layout)],
            immediate_size: 0,
        });

        let generate_noise = device.create_compute_pipeline(&wgpu::ComputePipelineDescriptor {
            label: Some("generate_noise"),
            layout: Some(&pipeline_layout),
            module: &shader,
            entry_point: Some("generate_noise"),
            compilation_options: Default::default(),
            cache: None,
        });

        Self {
            generate_noise,
            bg_layout,
        }
    }

    pub fn generate(
        &self,
        device: &wgpu::Device,
        queue: &wgpu::Queue,
        options: NoiseOptions,
    ) -> Noise {
        let format = wgpu::TextureFormat::R32Float;

        let texture = device.create_texture(&wgpu::TextureDescriptor {
            label: None,
            size: wgpu::Extent3d {
                width: options.output_size.x,
                height: options.output_size.y,
                depth_or_array_layers: 1,
            },
            mip_level_count: 1,
            sample_count: 1,
            dimension: wgpu::TextureDimension::D2,
            format,
            usage: wgpu::TextureUsages::TEXTURE_BINDING | wgpu::TextureUsages::STORAGE_BINDING,
            view_formats: &[],
            texture_binding_view_dimension: None,
        });

        let texture_view = texture.create_view(&Default::default());
        
        self.generate_impl(device, queue, &options, &texture_view);

        Noise { options, texture, texture_view }
    }

    fn generate_impl(&self, device: &wgpu::Device, queue: &wgpu::Queue, options: &NoiseOptions, texture_view: &wgpu::TextureView) {
        let options_buffer = device.create_buffer_init(&wgpu::util::BufferInitDescriptor {
            label: None,
            contents: bytemuck::bytes_of(options),
            usage: wgpu::BufferUsages::UNIFORM | wgpu::BufferUsages::COPY_DST,
        });
    
        let bind_group = device.create_bind_group(&wgpu::BindGroupDescriptor {
            label: None,
            layout: &self.bg_layout,
            entries: &[wgpu::BindGroupEntry {
                binding: 0,
                resource: wgpu::BindingResource::Buffer(wgpu::BufferBinding {
                    buffer: &options_buffer,
                    offset: 0,
                    size: None,
                }),
            }, wgpu::BindGroupEntry {
                binding: 1,
                resource: wgpu::BindingResource::TextureView(&texture_view),
            }],
        });
    
        let mut encoder = device.create_command_encoder(&Default::default());
    
        {
            let num_workgroups = options
                .output_size
                .saturating_div(glam::uvec2(WORK_GROUP_SIZE, WORK_GROUP_SIZE));
    
            let mut pass = encoder.begin_compute_pass(&Default::default());
    
            pass.set_pipeline(&self.generate_noise);
            pass.set_bind_group(0, &bind_group, &[]);
            pass.dispatch_workgroups(num_workgroups.x, num_workgroups.y, 1);
        }
    
        queue.submit([encoder.finish()]);
    }
    
    pub fn regenerate(
        &self,
        device: &wgpu::Device,
        queue: &wgpu::Queue,
        noise: &Noise
    ) {
        self.generate_impl(device, queue, &noise.options, &noise.texture_view);
    }
}
