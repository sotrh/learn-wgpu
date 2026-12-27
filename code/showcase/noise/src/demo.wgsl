@group(0)
@binding(0)
var tex: texture_2d<f32>;

@group(0)
@binding(1)
var samp: sampler;

struct VsOut {
    @builtin(position)
    clip_position: vec4<f32>,
    @location(0)
    uv: vec2<f32>,
}

@vertex
fn fullscreen_quad(
    @builtin(vertex_index) vindex: u32,
) -> VsOut {
    let u = f32(((vindex + 2u) / 3u) % 2u);
    let v = f32(((vindex + 1u) / 3u) % 2u);
    let uv = vec2<f32>(u, v);

    let clip_position = vec4<f32>(-1.0 + uv * 2.0, 0.0, 1.0);

    return VsOut(clip_position, uv);
}

@fragment
fn texture_quad(vs: VsOut) -> @location(0) vec4<f32> {
    return textureSample(tex, samp, vs.uv);
}