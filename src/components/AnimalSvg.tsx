import React from 'react';
import { AnimalDefinition } from '../types';

interface AnimalSvgProps {
  animal: AnimalDefinition;
  fills?: Record<string, string>;
  onPartClick?: (partId: string) => void;
  isPrintMode?: boolean;
  className?: string;
  strokeWidth?: number;
  highlightedPart?: string | null;
}

export const AnimalSvg: React.FC<AnimalSvgProps> = ({
  animal,
  fills = {},
  onPartClick,
  isPrintMode = false,
  className = 'w-full h-full max-h-[520px] select-none',
  strokeWidth = 5.5,
  highlightedPart = null,
}) => {
  return (
    <svg
      id={`svg-${animal.id}`}
      viewBox="0 0 600 680"
      className={className}
      style={{ shapeRendering: 'geometricPrecision' }}
    >
      <g
        stroke="#000000"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {animal.svgPaths.map((part) => {
          const isBlack = part.isBlackFill;
          const isDetail = part.isDetailLine;
          const userFill = fills[part.id];
          
          let fillVal = '#ffffff';
          if (isBlack) {
            fillVal = '#000000';
          } else if (userFill && !isPrintMode) {
            fillVal = userFill;
          } else if (part.defaultFill && !isPrintMode) {
            fillVal = part.defaultFill;
          } else if (isDetail) {
            fillVal = 'none';
          }

          const isClickable = !isDetail && !isBlack && Boolean(onPartClick) && !isPrintMode;
          const isHovered = highlightedPart === part.id;

          const commonProps = {
            id: `part-${animal.id}-${part.id}`,
            key: part.id,
            fill: fillVal,
            stroke: isBlack ? '#000000' : '#000000',
            strokeWidth: strokeWidth,
            className: isClickable
              ? `transition-colors duration-150 cursor-pointer ${
                  isHovered ? 'brightness-90' : 'hover:brightness-95'
                }`
              : '',
            onClick: isClickable ? () => onPartClick?.(part.id) : undefined,
          };

          if (part.type === 'circle') {
            return (
              <circle
                {...commonProps}
                cx={part.cx}
                cy={part.cy}
                r={part.r}
              />
            );
          }
          if (part.type === 'ellipse') {
            return (
              <ellipse
                {...commonProps}
                cx={part.cx}
                cy={part.cy}
                rx={part.rx}
                ry={part.ry}
              />
            );
          }
          if (part.type === 'rect') {
            return (
              <rect
                {...commonProps}
                x={part.x}
                y={part.y}
                width={part.width}
                height={part.height}
                rx={part.rx ?? 0}
              />
            );
          }
          if (part.type === 'polygon') {
            return (
              <polygon
                {...commonProps}
                points={part.points}
              />
            );
          }
          return (
            <path
              {...commonProps}
              d={part.d}
            />
          );
        })}
      </g>
    </svg>
  );
};
