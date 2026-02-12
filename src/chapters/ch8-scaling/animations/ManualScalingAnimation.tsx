import { useState } from 'react';
import { motion } from 'motion/react';

export function ManualScalingAnimation() {
  const [replicas, setReplicas] = useState(3);

  const pods = Array.from({ length: replicas }, (_, i) => i);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-8 p-8">
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-harbor-text">
          Manual Scaling
        </h3>
        <p className="text-sm text-harbor-muted">
          Adjust replica count with the slider
        </p>
      </div>

      <div className="w-full max-w-md space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-harbor-muted">Replicas:</span>
          <span className="text-2xl font-bold text-[#06B6D4]">{replicas}</span>
        </div>
        <input
          type="range"
          min="1"
          max="5"
          value={replicas}
          onChange={(e) => setReplicas(parseInt(e.target.value))}
          className="w-full h-2 bg-harbor-border rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#06B6D4] [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#06B6D4] [&::-moz-range-thumb]:border-0"
        />
        <div className="flex justify-between text-xs text-harbor-subtle">
          <span>1</span>
          <span>2</span>
          <span>3</span>
          <span>4</span>
          <span>5</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 justify-center items-center min-h-[200px]">
        {pods.map((i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#06B6D4] to-[#0891B2] flex items-center justify-center shadow-lg">
              <div className="text-2xl">📦</div>
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-harbor-bg border border-harbor-border flex items-center justify-center text-xs font-semibold text-harbor-text">
              {i + 1}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center space-y-1">
        <div className="text-xs text-harbor-muted">
          kubectl scale deployment web-app --replicas={replicas}
        </div>
        <div className="text-xs text-[#10B981]">
          Deployment scaled to {replicas} replica{replicas !== 1 ? 's' : ''}
        </div>
      </div>
    </div>
  );
}
