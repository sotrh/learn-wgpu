use std::{
    collections::{HashMap, HashSet},
    path::Path,
    sync::Arc,
};

use framework::{CameraBinder, Display, resources::load_string, winit::keyboard::KeyCode};
use glam::{Vec2, vec2};

use noise::NoisePipeline;
use text::{
    TextBox, TextCamera, TextJson, default_text_color,
    font::{BitmapFont, FontBinder, TextAlignment, TextBuffer, TextPipeline},
};

const MODE_AND_SCALE_TEXT_LABEL: &str = "mode_and_scale_text";

#[derive(Debug, Clone, Copy, bytemuck::Pod, bytemuck::Zeroable)]
#[repr(C)]
struct Vertex {
    position: glam::Vec3,
    texcoord: glam::Vec2,
}

struct NoiseDemo {
    text_pipeline: TextPipeline,
    camera: TextCamera,
    camera_buffer: framework::CameraBuffer,
    camera_binding: framework::CameraBinding,
    ticks: usize,
    last_time: web_time::Instant,
    debug_mode: bool,
    text: TextJson,
    text_buffers: HashMap<String, TextBuffer>,
    noise_pipeline: NoisePipeline,
    noise_texture: noise::Noise,
    noise_bindgroup: wgpu::BindGroup,
    fullscreen_quad_pipeline: wgpu::RenderPipeline,
}

impl std::fmt::Debug for NoiseDemo {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.debug_struct("TextDemo").finish()
    }
}

impl framework::Demo for NoiseDemo {
    async fn init(display: &Display, res_dir: &Path) -> anyhow::Result<Self> {
        let camera = TextCamera::new(display.width() as _, display.height() as _);
        let camera_binder = CameraBinder::new(&display.device);
        let (camera_buffer, camera_binding) = camera_binder.bind(&display.device, &camera, &camera);

        let dialog_dir = res_dir.join("dialog");
        let text_json = load_string(dbg!(dialog_dir.join("demo-template.json"))).await?;
        let mut text: TextJson = serde_json::from_str(&text_json)?;

        let char_set = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz\
            01234567891!@#$%^&*()_-+={[}],<>.?/:;'\"\\ \t\n\r";

        let fonts_dir = res_dir.join("fonts");
        let chars = HashSet::from_iter(char_set.chars());
        let padding = 4;

        let font_sampler = display.device.create_sampler(&wgpu::SamplerDescriptor {
            label: Some("font_sampler"),
            min_filter: wgpu::FilterMode::Linear,
            mag_filter: wgpu::FilterMode::Linear,
            ..Default::default()
        });
        let font_binder = FontBinder::new(&display.device);

        let text_pipeline = TextPipeline::new(
            &display.device,
            display.config.format,
            &font_binder,
            &camera_binder,
        );

        let mut fonts = HashMap::new();
        for (font_name, font_path) in &text.fonts {
            let font = Arc::new(
                BitmapFont::load(
                    &display.device,
                    &display.queue,
                    padding,
                    fonts_dir.join(font_path),
                    &chars,
                )
                .await?,
            );
            let binding = font_binder.bind_font(&display.device, font.as_ref(), &font_sampler);
            fonts.insert(font_name.clone(), (font, binding));
        }

        let noise_pipeline = NoisePipeline::new(&display.device);

        let noise_texture = noise_pipeline.generate(
            &display.device,
            &display.queue,
            noise::NoiseOptions {
                output_size: glam::uvec2(256, 256),
                position: glam::vec2(0.0, 0.0),
                pixel_scale: 5.0,
                mode: noise::NoiseMode::Value,
            },
        );

        let mut text_buffers = HashMap::new();
        for (group_name, group) in text.text_groups.iter_mut() {
            for (name, text_box) in group.iter() {
                let font = fonts[group_name].0.clone();
                let buffer = text_pipeline.buffer_text(
                    &display.device,
                    font,
                    &font_binder,
                    &font_sampler,
                    &text_box.text,
                    text_box.position,
                    text_box.color,
                );

                text_buffers.insert(name.clone(), buffer);
            }

            let metrics_name = format!("{group_name}_metrics");
            let metrics_text = TextBox {
                font: group_name.clone(),
                text: "xx.xx mspt".to_owned().clone(),
                position: Vec2::new(10.0, -10.0),
                vertical: TextAlignment::End,
                color: default_text_color(),
                horizontal: Default::default(),
            };

            let font = fonts[group_name].0.clone();
            let buffer = text_pipeline.buffer_text(
                &display.device,
                font.clone(),
                &font_binder,
                &font_sampler,
                &metrics_text.text,
                metrics_text.position,
                metrics_text.color,
            );

            text_buffers.insert(metrics_name.clone(), buffer);
            group.insert(metrics_name, metrics_text);

            let mode_and_scale_text = TextBox {
                font: group_name.clone(),
                text: format!("Mode: {:?}\nScale: {:?}", noise_texture.options.mode, noise_texture.options.pixel_scale),
                color: default_text_color(),
                position: vec2(10.0, -80.0),
                horizontal: Default::default(),
                vertical: TextAlignment::End,
            };

            let buffer = text_pipeline.buffer_text(
                &display.device,
                font,
                &font_binder,
                &font_sampler,
                &mode_and_scale_text.text,
                mode_and_scale_text.position,
                mode_and_scale_text.color,
            );

            text_buffers.insert(MODE_AND_SCALE_TEXT_LABEL.into(), buffer);
            group.insert(MODE_AND_SCALE_TEXT_LABEL.into(), mode_and_scale_text);
        }

        let fullscreen_shader = display
            .device
            .create_shader_module(wgpu::include_wgsl!("demo.wgsl"));

        let bg_layout = display
            .device
            .create_bind_group_layout(&wgpu::BindGroupLayoutDescriptor {
                label: None,
                entries: &[
                    wgpu::BindGroupLayoutEntry {
                        binding: 0,
                        visibility: wgpu::ShaderStages::FRAGMENT,
                        ty: wgpu::BindingType::Texture {
                            sample_type: wgpu::TextureSampleType::Float { filterable: false },
                            view_dimension: wgpu::TextureViewDimension::D2,
                            multisampled: false,
                        },
                        count: None,
                    },
                    wgpu::BindGroupLayoutEntry {
                        binding: 1,
                        visibility: wgpu::ShaderStages::FRAGMENT,
                        ty: wgpu::BindingType::Sampler(wgpu::SamplerBindingType::NonFiltering),
                        count: None,
                    },
                ],
            });

        let fullscreen_pipeline_layout =
            display
                .device
                .create_pipeline_layout(&wgpu::PipelineLayoutDescriptor {
                    label: None,
                    bind_group_layouts: &[Some(&bg_layout)],
                    immediate_size: 0,
                });

        let fullscreen_quad_pipeline =
            display
                .device
                .create_render_pipeline(&wgpu::RenderPipelineDescriptor {
                    label: None,
                    layout: Some(&fullscreen_pipeline_layout),
                    vertex: wgpu::VertexState {
                        module: &fullscreen_shader,
                        entry_point: None,
                        compilation_options: Default::default(),
                        buffers: &[],
                    },
                    primitive: Default::default(),
                    depth_stencil: None,
                    multisample: Default::default(),
                    fragment: Some(wgpu::FragmentState {
                        module: &fullscreen_shader,
                        entry_point: None,
                        compilation_options: Default::default(),
                        targets: &[Some(wgpu::ColorTargetState {
                            format: display.config.format,
                            blend: None,
                            write_mask: wgpu::ColorWrites::ALL,
                        })],
                    }),
                    multiview_mask: None,
                    cache: None,
                });

        let sampler = display.device.create_sampler(&wgpu::SamplerDescriptor {
            mag_filter: wgpu::FilterMode::Nearest,
            min_filter: wgpu::FilterMode::Nearest,
            mipmap_filter: wgpu::MipmapFilterMode::Nearest,
            ..Default::default()
        });

        let noise_bindgroup = display
            .device
            .create_bind_group(&wgpu::BindGroupDescriptor {
                label: None,
                layout: &fullscreen_quad_pipeline.get_bind_group_layout(0),
                entries: &[
                    wgpu::BindGroupEntry {
                        binding: 0,
                        resource: wgpu::BindingResource::TextureView(&noise_texture.texture_view),
                    },
                    wgpu::BindGroupEntry {
                        binding: 1,
                        resource: wgpu::BindingResource::Sampler(&sampler),
                    },
                ],
            });

        Ok(NoiseDemo {
            text_pipeline,
            text,
            text_buffers,
            camera,
            camera_buffer,
            camera_binding,
            ticks: 0,
            last_time: web_time::Instant::now(),
            debug_mode: false,
            noise_pipeline,
            noise_texture,
            noise_bindgroup,
            fullscreen_quad_pipeline,
        })
    }

    fn handle_keyboard(&mut self, key: KeyCode, pressed: bool) {
        match (key, pressed) {
            (KeyCode::Digit1, true) => self.debug_mode = !self.debug_mode,
            (KeyCode::Space, true) => {
                self.cycle_noise_mode();
            }
            _ => {}
        }
    }

    fn resize(&mut self, display: &Display) {
        self.camera
            .resize(display.width() as _, display.height() as _);

        for (_, group) in self.text.text_groups.iter() {
            for (name, text) in group.iter() {
                self.text_buffers.get_mut(name).unwrap().update_layout(
                    display,
                    text.position,
                    text.horizontal,
                    text.vertical,
                );
            }
        }
    }

    fn update(&mut self, _display: &Display, dt: std::time::Duration) {
        self.noise_texture.options.position += glam::vec2(1.0, 1.0).normalize() * dt.as_secs_f32();
    }

    fn render(&mut self, display: &mut Display) {
        let frame = match display.surface().get_current_texture() {
            wgpu::CurrentSurfaceTexture::Success(surface_texture) => surface_texture,
            wgpu::CurrentSurfaceTexture::Suboptimal(surface_texture) => surface_texture,
            wgpu::CurrentSurfaceTexture::Timeout
            | wgpu::CurrentSurfaceTexture::Occluded
            | wgpu::CurrentSurfaceTexture::Validation => return,
            wgpu::CurrentSurfaceTexture::Outdated => {
                display.configure();
                return;
            }
            wgpu::CurrentSurfaceTexture::Lost => panic!("Surface lost"),
        };

        // Regenerate noise texture
        self.noise_pipeline
            .regenerate(&display.device, &display.queue, &self.noise_texture);

        // Update the text
        let text = format!("Mode: {:?}\nScale: {:?}", self.noise_texture.options.mode, self.noise_texture.options.pixel_scale);

        self.text_buffers
            .get_mut(MODE_AND_SCALE_TEXT_LABEL)
            .unwrap()
            .update_text(&display.device, &display.queue, default_text_color(), &text);

        
        let dt = self.last_time.elapsed();
        if dt >= web_time::Duration::from_secs(1) {
            let dti = dt / self.ticks as u32;

            let millis = dti.as_micros() / 1000;
            let micros = dti.as_micros() % 1000;

            let sans_metrics_key = "sans_metrics";

            let mspt = format!("{millis}.{micros} mspt");

            self.text_buffers
                .get_mut(sans_metrics_key)
                .unwrap()
                .update_text(&display.device, &display.queue, default_text_color(), &mspt);

            self.last_time = web_time::Instant::now();
            self.ticks = 0;
        }

        self.ticks += 1;

        let view = frame.texture.create_view(&Default::default());

        let mut encoder = display.device.create_command_encoder(&Default::default());

        self.camera_buffer.update(&self.camera, &self.camera);
        self.camera_buffer.flush(&display.queue);

        {
            let mut pass = encoder.begin_render_pass(&wgpu::RenderPassDescriptor {
                label: Some("2D pass"),
                color_attachments: &[Some(wgpu::RenderPassColorAttachment {
                    view: &view,
                    depth_slice: None,
                    resolve_target: None,
                    ops: wgpu::Operations {
                        load: wgpu::LoadOp::Clear(wgpu::Color::BLACK),
                        store: wgpu::StoreOp::Store,
                    },
                })],
                depth_stencil_attachment: None,
                timestamp_writes: None,
                occlusion_query_set: None,
                multiview_mask: None,
            });

            // Draw noise
            pass.set_pipeline(&self.fullscreen_quad_pipeline);
            pass.set_bind_group(0, &self.noise_bindgroup, &[]);
            pass.draw(0..6, 0..1);

            // Draw text
            for name in self.text.text_groups["sans"].keys() {
                let buffer = &self.text_buffers[name];
                self.text_pipeline
                    .draw_text(buffer, &self.camera_binding, &mut pass);
            }
        }

        display.queue.submit([encoder.finish()]);
        display.queue.present(frame);
    }
}

impl NoiseDemo {
    fn cycle_noise_mode(&mut self) {
        self.noise_texture.options.mode = match self.noise_texture.options.mode {
            noise::NoiseMode::Value => noise::NoiseMode::Gradient,
            noise::NoiseMode::Gradient => noise::NoiseMode::Value,
        };
    }
}

fn main() {
    framework::run::<NoiseDemo>().unwrap()
}
