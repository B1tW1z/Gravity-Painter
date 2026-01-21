# Gravity Painter

A unique interactive art tool where you paint with particles that fall, bounce, and interact with realistic physics. Create mesmerizing artwork by combining gravity, magnetism, and colorful particle effects.

## Features

### Core Physics
- **Realistic Gravity** - Particles fall and bounce with authentic physics simulation
- **Collision Detection** - Particles bounce off walls and the ground with energy loss
- **Smooth Animation** - 60 FPS rendering with particle trails and fade effects

### Painting Controls

#### Sliders
- **Gravity** (-1.0 to 1.0) - Control gravitational force. Go negative to make particles float upward!
- **Brush Size** (1-15) - Adjust the size of spawned particles
- **Particle Count** (1-20) - Set how many particles spawn per mouse movement
- **Trail Fade** - Control how quickly particle trails fade for different artistic effects

#### Color Options
- **Color Picker** - Choose any color you want
- **Rainbow Mode** - Automatically cycles through the full color spectrum as you draw

### Special Modes

#### Explosion Mode
Particles burst outward in a perfect radial pattern instead of random spray. Perfect for creating fireworks or star effects.

#### Rainbow Mode
Automatically cycles through vibrant rainbow colors as you paint. Each stroke creates smooth color transitions.

#### Magnet Mode
Particles are attracted to your mouse cursor position, even when you're not drawing. Creates swirling, orbital effects as particles are pulled toward your mouse.

### Actions
- **Clear Canvas** - Reset the canvas to start fresh
- **Save Image** - Download your artwork as a PNG file

## How to Use

1. **Basic Drawing**: Click and drag your mouse across the canvas to spawn particles
2. **Adjust Settings**: Use the sliders to customize gravity, brush size, and particle count
3. **Try Different Modes**: Enable explosion, rainbow, or magnet mode for unique effects
4. **Experiment**: Combine different settings to discover interesting patterns
5. **Save Your Art**: Click "Save Image" to download your creation

## Cool Combinations to Try

- **Fireworks**: Rainbow Mode + Explosion Mode + High Particle Count
- **Swirling Galaxy**: Magnet Mode + Rainbow Mode + Medium Gravity
- **Floating Bubbles**: Negative Gravity (-0.5) + Low Trail Fade + Small Brush
- **Orbital Effects**: Zero Gravity + Magnet Mode + High Particle Count
- **Waterfall**: High Gravity (1.0) + High Particle Count + Blue Color
- **Aurora**: Rainbow Mode + Low Gravity + High Trail Fade

## Technical Details

### Built With
- **React** - UI framework
- **HTML5 Canvas** - Rendering engine
- **Tailwind CSS** - Styling

### Physics Simulation
- Custom particle system with velocity and acceleration
- Energy loss on collision (70% restitution coefficient)
- Friction simulation (95% velocity retention on ground contact)
- Distance-based magnetic force calculation

### Performance
- Optimized particle filtering removes inactive particles
- Trail rendering with alpha transparency for smooth effects
- RequestAnimationFrame for consistent 60 FPS animation

## Tips for Best Results

- Start with low particle counts and gradually increase
- Experiment with negative gravity for unique effects
- Combine magnet mode with explosion mode for interesting dynamics
- Use low trail fade values for long-lasting artwork
- Try different gravity values - zero gravity creates space-like effects
- Rainbow mode looks best with medium to high particle counts
