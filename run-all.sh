#!/bin/bash
set -e

cargo build;

./target/debug/tutorial1-window
./target/debug/tutorial2-surface
./target/debug/tutorial2-challenge
./target/debug/tutorial3-pipeline
./target/debug/tutorial3-challenge
./target/debug/tutorial4-buffer
./target/debug/tutorial4-challenge
./target/debug/tutorial5-textures
./target/debug/tutorial5-challenge
./target/debug/tutorial6-uniforms
./target/debug/tutorial6-challenge
./target/debug/tutorial7-instancing
./target/debug/tutorial7-challenge
./target/debug/tutorial8-depth
./target/debug/tutorial8-challenge
./target/debug/tutorial9-models
./target/debug/tutorial10-lighting
./target/debug/tutorial11-normals
./target/debug/tutorial12-camera
./target/debug/tutorial13-hdr
./target/debug/windowless
./target/debug/gifs
./target/debug/compute
./target/debug/stencil
./target/debug/mipmaps
./target/debug/text
# # ./target/debug/pong
