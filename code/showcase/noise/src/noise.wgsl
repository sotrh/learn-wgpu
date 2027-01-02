const PI: f32 = 3.141592653589793;

const MODE_VALUE: u32 = 0;
const MODE_GRADIENT: u32 = 1;

struct NoiseOptions {
    output_size: vec2<u32>,
    position: vec2<f32>,
    pixel_scale__u_mode: vec2<f32>,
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
    @builtin(global_invocation_id) id: vec3u
)  {
    let pixel = id.xy;

    let size = vec2f(options.output_size);

    // let p = (vec2f(pixel) + options.position);
    var p = vec2f(pixel) / size * options.pixel_scale__u_mode.x;
    p -= options.position;

    let mode = bitcast<u32>(options.pixel_scale__u_mode.y);
    var noise = 0.0;

    if (mode == MODE_VALUE) {
        noise = value_noise(p);
    } else if (mode == MODE_GRADIENT) {
        noise = gradient_noise(p);
    }

    let color = vec4f(noise, 0, 0, 1);

    textureStore(tex, pixel, color);
}

// Adapted from https://thebookofshaders.com/11/
fn value_noise(p: vec2<f32>) -> f32 {
    let i = floor(p);
    let f = fract(p);

    let a = random(i);
    let b = random(i + vec2(1.0, 0.0));
    let c = random(i + vec2(0.0, 1.0));
    let d = random(i + vec2(1.0, 1.0));

    return bmix(a, b, c, d, f);
}


// Adapted from https://blog.pkh.me/p/42-sharing-everything-i-could-understand-about-gradient-noise.html
fn gradient_noise(p: vec2<f32>) -> f32 {
    let i = floor(p);
    let f = fract(p);

    let ga = random_gradient(i);
    let gb = random_gradient(i + vec2(1.0, 0.0));
    let gc = random_gradient(i + vec2(0.0, 1.0));
    let gd = random_gradient(i + vec2(1.0, 1.0));

    let a = dot(ga, f);
    let b = dot(gb, f - vec2(1.0, 0.0));
    let c = dot(gc, f - vec2(0.0, 1.0));
    let d = dot(gd, f - vec2(1.0, 1.0));

    // Shifts from [-1, 1] -> [0, 1]
    return bmix(a, b, c, d, f) * 0.5 + 0.5;
}

fn bmix(a: f32, b: f32, c: f32, d: f32, f: vec2<f32>) -> f32{
    let u = f * f * (3.0 - 2.0 * f);

    return mix(a, b, u.x)
        + (c - a) * u.y * (1.0 - u.x)
        + (d - b) * u.x * u.y;
}

fn random(p: vec2<f32>) -> f32 {
    return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453123);
}

fn random_gradient(p: vec2<f32>) -> vec2<f32> {
    let angle = random(p) * 2.0 * PI;
    return vec2(cos(angle), sin(angle));
}