// Batch render quanta before crossing the audio-thread boundary.
class LiveMicrophone extends AudioWorkletProcessor {
  buffer = new Float32Array(2048);
  index = 0;
  process(inputs) {
    const mono = inputs[0][0];
    if (!mono) return true;
    for (const sample of mono) {
      this.buffer[this.index++] = sample;
      if (this.index === this.buffer.length) {
        this.port.postMessage(this.buffer, [this.buffer.buffer]);
        this.buffer = new Float32Array(2048);
        this.index = 0;
      }
    }
    return true;
  }
}
registerProcessor("live-microphone", LiveMicrophone);
