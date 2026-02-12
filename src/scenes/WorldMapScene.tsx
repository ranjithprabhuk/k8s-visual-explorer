import { Stage, Container, Graphics, Text } from '@pixi/react';
import { useCallback, useMemo, useState } from 'react';
import { TextStyle } from 'pixi.js';
import type { Graphics as PIXIGraphics } from 'pixi.js';

interface ZoneData {
  chapterId: number;
  label: string;
  subtitle: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: number;
}

interface WorldMapSceneProps {
  width: number;
  height: number;
  onZoneClick: (chapterId: number) => void;
}

const zones: ZoneData[] = [
  { chapterId: 1, label: 'City Overview', subtitle: 'Core', x: 40, y: 40, width: 170, height: 90, color: 0x3b82f6 },
  { chapterId: 2, label: 'City Hall', subtitle: 'Control Plane', x: 230, y: 40, width: 170, height: 90, color: 0x8b5cf6 },
  { chapterId: 3, label: 'The Docks', subtitle: 'Nodes', x: 420, y: 40, width: 170, height: 90, color: 0xf59e0b },
  { chapterId: 4, label: 'Shipping Ops', subtitle: 'Workloads', x: 610, y: 40, width: 170, height: 90, color: 0x10b981 },
  { chapterId: 5, label: 'Road Network', subtitle: 'Networking', x: 40, y: 155, width: 170, height: 90, color: 0xec4899 },
  { chapterId: 6, label: 'Warehouses', subtitle: 'Storage', x: 230, y: 155, width: 170, height: 90, color: 0xf97316 },
  { chapterId: 7, label: 'Security HQ', subtitle: 'Config & RBAC', x: 420, y: 155, width: 170, height: 90, color: 0xef4444 },
  { chapterId: 8, label: 'Scaling Center', subtitle: 'Scaling', x: 610, y: 155, width: 170, height: 90, color: 0x06b6d4 },
  { chapterId: 9, label: 'Assignment Office', subtitle: 'Scheduling', x: 40, y: 270, width: 170, height: 90, color: 0x84cc16 },
  { chapterId: 10, label: 'Observatory', subtitle: 'Observability', x: 230, y: 270, width: 170, height: 90, color: 0xa855f7 },
  { chapterId: 11, label: 'Workshops', subtitle: 'Extensions', x: 420, y: 270, width: 170, height: 90, color: 0x6366f1 },
  { chapterId: 12, label: 'Expansion', subtitle: 'Ecosystem', x: 610, y: 270, width: 170, height: 90, color: 0x14b8a6 },
  { chapterId: 13, label: 'Sister Cities', subtitle: 'Multi-Cluster', x: 230, y: 385, width: 360, height: 70, color: 0xd946ef },
];

function ZoneRect({
  zone,
  onClick,
  isHovered,
  onHover,
}: {
  zone: ZoneData;
  onClick: () => void;
  isHovered: boolean;
  onHover: (hovering: boolean) => void;
}) {
  const draw = useCallback(
    (g: PIXIGraphics) => {
      g.clear();
      g.beginFill(zone.color, isHovered ? 0.4 : 0.2);
      g.lineStyle(isHovered ? 3 : 2, zone.color, isHovered ? 1 : 0.6);
      g.drawRoundedRect(0, 0, zone.width, zone.height, 8);
      g.endFill();
    },
    [zone, isHovered]
  );

  const labelStyle = useMemo(
    () =>
      new TextStyle({
        fontSize: 13,
        fill: 0xf8fafc,
        fontFamily: 'Inter, sans-serif',
        fontWeight: '600',
      }),
    []
  );

  const subtitleStyle = useMemo(
    () =>
      new TextStyle({
        fontSize: 10,
        fill: 0x94a3b8,
        fontFamily: 'Inter, sans-serif',
      }),
    []
  );

  const numberStyle = useMemo(
    () =>
      new TextStyle({
        fontSize: 11,
        fill: zone.color,
        fontFamily: 'Inter, sans-serif',
        fontWeight: '700',
      }),
    [zone.color]
  );

  return (
    <Container
      x={zone.x}
      y={zone.y}
      eventMode="static"
      cursor="pointer"
      pointerdown={onClick}
      pointerover={() => onHover(true)}
      pointerout={() => onHover(false)}
    >
      <Graphics draw={draw} />
      <Text text={`Ch${zone.chapterId}`} style={numberStyle} x={10} y={8} />
      <Text text={zone.label} style={labelStyle} x={10} y={28} />
      <Text text={zone.subtitle} style={subtitleStyle} x={10} y={48} />
    </Container>
  );
}

export function WorldMapScene({
  width,
  height,
  onZoneClick,
}: WorldMapSceneProps) {
  const [hoveredZone, setHoveredZone] = useState<number | null>(null);

  const drawBackground = useCallback(
    (g: PIXIGraphics) => {
      g.clear();
      // Sky gradient (approximated with two fills)
      g.beginFill(0x0f172a);
      g.drawRect(0, 0, width, height * 0.7);
      g.endFill();
      // Water
      g.beginFill(0x1e3a5f);
      g.drawRect(0, height * 0.7, width, height * 0.3);
      g.endFill();
      // Water shimmer line
      g.lineStyle(1, 0x326ce5, 0.15);
      for (let i = 0; i < 8; i++) {
        const y = height * 0.72 + i * 12;
        g.moveTo(0, y);
        g.lineTo(width, y);
      }
    },
    [width, height]
  );

  // Title text
  const titleStyle = useMemo(
    () =>
      new TextStyle({
        fontSize: 18,
        fill: 0x326ce5,
        fontFamily: 'Inter, sans-serif',
        fontWeight: '700',
        letterSpacing: 1,
      }),
    []
  );

  return (
    <Stage
      width={width}
      height={height}
      options={{ backgroundAlpha: 0, antialias: true }}
    >
      <Graphics draw={drawBackground} />
      <Text
        text="K8S HARBOR CITY"
        style={titleStyle}
        x={width / 2 - 90}
        y={height - 40}
      />
      <Container>
        {zones.map((zone) => (
          <ZoneRect
            key={zone.chapterId}
            zone={zone}
            onClick={() => onZoneClick(zone.chapterId)}
            isHovered={hoveredZone === zone.chapterId}
            onHover={(h) =>
              setHoveredZone(h ? zone.chapterId : null)
            }
          />
        ))}
      </Container>
    </Stage>
  );
}
