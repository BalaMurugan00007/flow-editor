import React from 'react';
import { 
  Type, 
  FileText, 
  ChevronDown, 
  CheckSquare, 
  Circle, 
  MousePointer,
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

interface NodePaletteProps {
  onAddNode: (nodeType: string) => void;
}

const NodePalette: React.FC<NodePaletteProps> = ({ onAddNode }) => {
  const nodeTypes = [
    { type: 'input', label: 'Text Input', icon: Type, color: 'bg-blue-500' },
    { type: 'password', label: 'Password Field', icon: Lock, color: 'bg-gray-600' },
    { type: 'email', label: 'Email Field', icon: Mail, color: 'bg-blue-600' },
    { type: 'number', label: 'Number Field', icon: Hash, color: 'bg-indigo-500' },
    { type: 'textarea', label: 'Text Area', icon: FileText, color: 'bg-green-500' },
    { type: 'select', label: 'Dropdown', icon: ChevronDown, color: 'bg-purple-500' },
    { type: 'radio', label: 'Radio Group', icon: Circle, color: 'bg-pink-500' },
    { type: 'checkbox', label: 'Checkbox', icon: CheckSquare, color: 'bg-orange-500' },
    { type: 'switch', label: 'Switch Toggle', icon: ToggleLeft, color: 'bg-teal-500' },
    { type: 'date', label: 'Date Picker', icon: Calendar, color: 'bg-emerald-500' },
    { type: 'time', label: 'Time Picker', icon: Clock, color: 'bg-cyan-500' },
    { type: 'file', label: 'File Upload', icon: Upload, color: 'bg-yellow-600' },
    { type: 'hidden', label: 'Hidden Field', icon: EyeOff, color: 'bg-gray-400' },
    { type: 'button', label: 'Button', icon: MousePointer, color: 'bg-red-500' },
    { type: 'submit', label: 'Submit Button', icon: Send, color: 'bg-green-600' },
  ];

  const handleDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const handleDoubleClick = (nodeType: string) => {
    onAddNode(nodeType);
  };

  return (
   <div className="w-80 h-[calc(100vh-4rem)] bg-white border-r border-gray-200 p-6 overflow-y-auto">

      <h3 className="text-lg font-semibold text-gray-900 mb-6">Form Elements</h3>
      
      <div className="space-y-3">
        {nodeTypes.map((nodeType) => {
          const Icon = nodeType.icon;
          return (
            <div
              key={nodeType.type}
              className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200 cursor-move hover:bg-gray-100 hover:shadow-sm transition-all duration-200"
              draggable
              onDragStart={(e) => handleDragStart(e, nodeType.type)}
              onDoubleClick={() => handleDoubleClick(nodeType.type)}
            >
              <div className={`${nodeType.color} p-2 rounded-lg`}>
                <Icon className="text-white" size={16} />
              </div>
              <div>
                <p className="font-medium text-gray-900">{nodeType.label}</p>
                <p className="text-sm text-gray-600">Drag to canvas or double-click</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8">
        <h4 className="text-md font-medium text-gray-900 mb-4">Instructions</h4>
        <div className="text-sm text-gray-600 space-y-2">
          <p>• Drag elements from this palette to the canvas</p>
          <p>• Double-click elements to add them randomly</p>
          <p>• Click on nodes to edit their properties</p>
          <p>• Connect nodes by dragging from connection points</p>
          <p>• Use property panel to delete nodes</p>
        </div>
      </div>
    </div>
  );
};

export default NodePalette;