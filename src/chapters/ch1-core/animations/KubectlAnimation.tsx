import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

interface Command {
  text: string;
  output: string[];
  visualEffect: string;
}

const commands: Command[] = [
  {
    text: 'kubectl get pods',
    output: [
      'NAME          READY   STATUS    AGE',
      'nginx-pod     1/1     Running   2m',
      'api-server    1/1     Running   5m',
      'worker-job    0/1     Pending   10s',
    ],
    visualEffect: 'pods-list',
  },
  {
    text: 'kubectl apply -f deployment.yaml',
    output: ['deployment.apps/web created'],
    visualEffect: 'create-pod',
  },
  {
    text: 'kubectl get nodes',
    output: [
      'NAME       STATUS   ROLES    AGE   VERSION',
      'worker-1   Ready    <none>   10d   v1.28.0',
      'worker-2   Ready    <none>   10d   v1.28.0',
    ],
    visualEffect: 'nodes-list',
  },
  {
    text: 'kubectl delete pod nginx-pod',
    output: ['pod "nginx-pod" deleted'],
    visualEffect: 'delete-pod',
  },
];

export function KubectlAnimation() {
  const [currentCmd, setCurrentCmd] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [showOutput, setShowOutput] = useState(false);
  const [isTyping, setIsTyping] = useState(true);

  const cmd = commands[currentCmd];

  useEffect(() => {
    setTypedText('');
    setShowOutput(false);
    setIsTyping(true);

    let charIndex = 0;
    const typeInterval = setInterval(() => {
      if (charIndex < cmd.text.length) {
        setTypedText(cmd.text.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setIsTyping(false);
        setTimeout(() => setShowOutput(true), 400);
        setTimeout(() => {
          setCurrentCmd((prev) => (prev + 1) % commands.length);
        }, 3000);
      }
    }, 60);

    return () => clearInterval(typeInterval);
  }, [currentCmd, cmd.text]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-4">
      {/* Terminal */}
      <motion.div
        className="w-full max-w-md rounded-xl overflow-hidden border border-harbor-border"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-3 py-2 bg-harbor-border/50">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          </div>
          <span className="text-[10px] text-harbor-muted ml-2">
            kubectl terminal
          </span>
        </div>

        {/* Terminal body */}
        <div className="bg-harbor-bg p-3 min-h-[140px] font-mono text-xs">
          <div className="flex items-center">
            <span className="text-state-running mr-2">$</span>
            <span className="text-harbor-text">{typedText}</span>
            {isTyping && (
              <motion.span
                className="inline-block w-2 h-4 bg-harbor-text ml-0.5"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              />
            )}
          </div>

          <AnimatePresence>
            {showOutput && (
              <motion.div
                className="mt-2 space-y-0.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {cmd.output.map((line, i) => (
                  <motion.div
                    key={i}
                    className={`text-[11px] ${
                      i === 0 ? 'text-harbor-muted' : 'text-harbor-text/80'
                    }`}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    {line}
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Visual effect area */}
      <motion.div
        className="flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={cmd.visualEffect}
            className="flex items-center gap-2 text-xs text-harbor-muted bg-harbor-surface/50 px-3 py-1.5 rounded-full"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            {cmd.visualEffect === 'pods-list' && '📋 Listing pods...'}
            {cmd.visualEffect === 'create-pod' && '✨ Creating deployment...'}
            {cmd.visualEffect === 'nodes-list' && '🖥️ Listing nodes...'}
            {cmd.visualEffect === 'delete-pod' && '🗑️ Deleting pod...'}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Command counter */}
      <div className="flex gap-1.5">
        {commands.map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              i === currentCmd ? 'bg-k8s-blue' : 'bg-harbor-border'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
