// Web Audio API Context
let audioCtx: AudioContext | null = null;

// Buffers cache to avoid regenerating every click
const buffers: Record<string, AudioBuffer> = {};

const initAudio = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
};

/**
 * Creates a buffer representing a mechanical switch sound using additive synthesis and noise shaping.
 */
const createSwitchBuffer = (type: 'Linear' | 'Tactile' | 'Clicky', dir: 'down' | 'up'): AudioBuffer | null => {
  if (!audioCtx) return null;

  const sampleRate = audioCtx.sampleRate;
  const duration = dir === 'down' ? 0.3 : 0.15; // Upstroke is shorter
  const buffer = audioCtx.createBuffer(1, sampleRate * duration, sampleRate);
  const data = buffer.getChannelData(0);

  // Physics params
  const isDown = dir === 'down';
  
  // Base frequencies
  let freqBase = 200; // Hz
  let decay = 15;
  let noiseMix = 0.3;

  if (type === 'Linear') {
     // Thocky, deep sound
     freqBase = isDown ? 150 : 400;
     decay = isDown ? 20 : 40;
     noiseMix = isDown ? 0.2 : 0.1;
  } else if (type === 'Tactile') {
     // Bumpy, mid-range
     freqBase = isDown ? 250 : 500;
     decay = isDown ? 25 : 45;
     noiseMix = 0.25;
  } else if (type === 'Clicky') {
     // High pitched click + clack
     freqBase = isDown ? 400 : 600;
     decay = 40;
     noiseMix = 0.4;
  }

  for (let i = 0; i < buffer.length; i++) {
    const t = i / sampleRate;

    // 1. Tonal Component (The "Body" or "Ping")
    // Use a dampened sine wave with pitch drop for "thud" effect
    const pitchEnv = Math.exp(-t * 20); // Pitch drops quickly
    const osc = Math.sin(t * 2 * Math.PI * (freqBase * (1 + 0.5 * pitchEnv))) * Math.exp(-t * decay);

    // 2. Transient Component (The "Impact" or "Scratch")
    // Filtered noise
    const noise = (Math.random() * 2 - 1) * Math.exp(-t * (decay * 3));

    // 3. Click Mechanism (Specific for Blue switches)
    let click = 0;
    if (type === 'Clicky' && isDown) {
        // Sharp high frequency pip at the start
        const clickTime = 0.005; // 5ms delay
        if (t > clickTime && t < clickTime + 0.02) {
            click = Math.sin(t * 2 * Math.PI * 2500) * 0.5;
        }
    }

    // Mix
    data[i] = (osc * (1 - noiseMix) + noise * noiseMix + click) * 0.8;

    // Apply soft clipper to simulate bottom-out force
    data[i] = Math.tanh(data[i] * 1.5); 
  }

  return buffer;
};

const getBuffer = (type: 'Linear' | 'Tactile' | 'Clicky', dir: 'down' | 'up') => {
    const key = `${type}-${dir}`;
    if (!buffers[key]) {
        const buf = createSwitchBuffer(type, dir);
        if (buf) buffers[key] = buf;
    }
    return buffers[key];
}

export const playSwitchSound = (switchType: 'Linear' | 'Tactile' | 'Clicky', dir: 'down' | 'up' = 'down') => {
  try {
    initAudio();
    if (!audioCtx) return;

    const buffer = getBuffer(switchType, dir);
    if (!buffer) return;

    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    
    // Randomize pitch slightly for organic feel (no two keypresses sound exactly the same)
    // Upstrokes (release) usually have more variance
    const variance = dir === 'down' ? 0.02 : 0.05;
    source.playbackRate.value = 1.0 + (Math.random() * variance * 2 - variance);

    // Signal path: Source -> Gain -> Out
    const gainNode = audioCtx.createGain();
    
    // Velocity/Volume randomization
    const volume = dir === 'down' ? 1.0 : 0.6; // Upstroke is quieter
    gainNode.gain.value = volume + (Math.random() * 0.1 - 0.05);
    
    // Filter for extra "Thock" shaping on Linears
    if (switchType === 'Linear' && dir === 'down') {
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 1200; // Cut off high fizz
        source.connect(filter);
        filter.connect(gainNode);
    } else {
        source.connect(gainNode);
    }

    gainNode.connect(audioCtx.destination);
    source.start();

  } catch (e) {
    console.error("Audio playback failed", e);
  }
};