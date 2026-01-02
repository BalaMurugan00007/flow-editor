import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { 
  Type, 
  FileText, 
  ChevronDown, 
  CheckSquare, 
  Circle, 
  MousePointer,
  Play,
  Lock,
  Mail,
  Hash,
  ToggleLeft,
  Calendar,
  Clock,
  Upload,
  EyeOff,
  Send
} from 'lucide-react';

export const FormNode: React.FC<NodeProps> = ({ data, selected }) => {
  const getIcon = () => {
    const iconProps = { size: 16, className: 'text-white' };
    
    switch (data.nodeType) {
      case 'start':
        return <Play {...iconProps} />;
      case 'input':
        return <Type {...iconProps} />;
      case 'password':
        return <Lock {...iconProps} />;
      case 'email':
        return <Mail {...iconProps} />;
      case 'number':
        return <Hash {...iconProps} />;
      case 'textarea':
        return <FileText {...iconProps} />;
      case 'select':
        return <ChevronDown {...iconProps} />;
      case 'checkbox':
        return <CheckSquare {...iconProps} />;
      case 'radio':
        return <Circle {...iconProps} />;
      case 'switch':
        return <ToggleLeft {...iconProps} />;
      case 'date':
        return <Calendar {...iconProps} />;
      case 'time':
        return <Clock {...iconProps} />;
      case 'file':
        return <Upload {...iconProps} />;
      case 'hidden':
        return <EyeOff {...iconProps} />;
      case 'button':
        return <MousePointer {...iconProps} />;
      case 'submit':
        return <Send {...iconProps} />;
      default:
        return <Type {...iconProps} />;
    }
  };

  const getColor = () => {
    switch (data.nodeType) {
      case 'start':
        return 'bg-gray-600';
      case 'input':
        return 'bg-blue-500';
      case 'password':
        return 'bg-gray-600';
      case 'email':
        return 'bg-blue-600';
      case 'number':
        return 'bg-indigo-500';
      case 'textarea':
        return 'bg-green-500';
      case 'select':
        return 'bg-purple-500';
      case 'checkbox':
        return 'bg-orange-500';
      case 'radio':
        return 'bg-pink-500';
      case 'switch':
        return 'bg-teal-500';
      case 'date':
        return 'bg-emerald-500';
      case 'time':
        return 'bg-cyan-500';
      case 'file':
        return 'bg-yellow-600';
      case 'hidden':
        return 'bg-gray-400';
      case 'button':
        return 'bg-red-500';
      case 'submit':
        return 'bg-green-600';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div
      className={`px-4 py-3 shadow-lg rounded-lg bg-white border-2 transition-all duration-200 min-w-[160px] ${
        selected ? 'border-blue-500 shadow-xl' : 'border-gray-200 hover:shadow-xl'
      }`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 !bg-gray-400 border-2 border-white"
      />
      
      <div className="flex items-center gap-3">
        <div className={`${getColor()} p-2 rounded-lg flex-shrink-0`}>
          {getIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-gray-900 truncate">
            {data.label}
          </div>
          {data.config?.description && (
            <div className="text-xs text-gray-500 truncate">
              {data.config.description}
            </div>
          )}
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 !bg-gray-400 border-2 border-white"
      />
    </div>
  );
};