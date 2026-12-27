struct NoiseOptions {
    output_size: vec2<u32>,
    offset: vec2<f32>,
}

@group(0)
@binding(0)
var<uniform> options: NoiseOptions;

@group(0)
@binding(1)
var tex: texture_storage_2d<r32float, write>;

@compute
@workgroup_size(16, 16, 1)
fn generate_noise(
    @builtin(global_invocation_id) id : vec3u
)  {
    let pixel = id.xy;
    let p = vec2f(pixel) + options.offset;
    let color = vec4f(random(p), 0, 0, 1);
    textureStore(tex, pixel, color);
}

fn random(p: vec2<f32>) -> f32 {
    return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453123);
}
