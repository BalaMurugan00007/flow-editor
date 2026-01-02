import React from 'react';
import { Node } from '@xyflow/react';
import { Trash2 } from 'lucide-react';

interface PropertyPanelProps {
  selectedNode: Node | null;
  onUpdateNode: (nodeId: string, updates: any) => void;
  onDeleteNode: (nodeId: string) => void;
}

interface NodeConfig {
  defaultValue?: string | number | boolean;
  placeholder?: string;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  readOnly?: boolean;
  required?: boolean;
  showToggle?: boolean;
  min?: number | string;
  max?: number | string;
  step?: number;
  rows?: number;
  cols?: number;
  multiple?: boolean;
  options?: { label: string; value: string }[];
  defaultChecked?: boolean;
  disabled?: boolean;
  accept?: string;
  name?: string;
  value?: string;
  label?: string;
  type?: string;
  variant?: string;
}

const PropertyPanel: React.FC<PropertyPanelProps> = ({
  selectedNode,
  onUpdateNode,
  onDeleteNode,
}) => {
  // const { setSelectedNode } = useFlowStore();

  // Remove the null check since the component will only render when selectedNode exists
  if (!selectedNode) return null;

  const { data, id } = selectedNode;
  const config: NodeConfig = data.config || {};

  const handleConfigChange = (key: string, value: any) => {
    onUpdateNode(id, {
      config: { ...config, [key]: value },
    });
  };

  const handleLabelChange = (value: string) => {
    onUpdateNode(id, { label: value });
  };

  const handleDelete = () => {
    onDeleteNode(id);
    // No need to set selectedNode to null here since onDeleteNode handles it
  };

  const renderConfigFields = () => {
    const nodeType = data.nodeType;

    switch (nodeType) {
      case 'input':
      case 'password':
      case 'email':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Default Value
              </label>
              <input
                type="text"
                value={typeof config.defaultValue === 'string' || typeof config.defaultValue === 'number' ? config.defaultValue : ''}
                onChange={(e) => handleConfigChange('defaultValue', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Placeholder
              </label>
              <input
                type="text"
                value={config.placeholder || ''}
                onChange={(e) => handleConfigChange('placeholder', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Min Length
              </label>
              <input
                type="number"
                value={config.minLength || 0}
                onChange={(e) => handleConfigChange('minLength', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Length
              </label>
              <input
                type="number"
                value={config.maxLength || 255}
                onChange={(e) => handleConfigChange('maxLength', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="1"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pattern (Regex)
              </label>
              <input
                type="text"
                value={config.pattern || ''}
                onChange={(e) => handleConfigChange('pattern', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., [A-Za-z0-9]+"
              />
            </div>
            <div className="mb-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.readOnly || false}
                  onChange={(e) => handleConfigChange('readOnly', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Read Only</span>
              </label>
            </div>
            <div className="mb-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.required || false}
                  onChange={(e) => handleConfigChange('required', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Required</span>
              </label>
            </div>
            {nodeType === 'password' && (
              <div className="mb-4">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={config.showToggle || false}
                    onChange={(e) => handleConfigChange('showToggle', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Show/Hide Toggle</span>
                </label>
              </div>
            )}
          </>
        );

      case 'number':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Default Value
              </label>
              <input
                type="number"
                value={typeof config.defaultValue === 'string' || typeof config.defaultValue === 'number' ? config.defaultValue : 0}
                onChange={(e) => handleConfigChange('defaultValue', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Minimum Value
              </label>
              <input
                type="number"
                value={config.min || 0}
                onChange={(e) => handleConfigChange('min', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Maximum Value
              </label>
              <input
                type="number"
                value={config.max || 100}
                onChange={(e) => handleConfigChange('max', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Step
              </label>
              <input
                type="number"
                value={config.step || 1}
                onChange={(e) => handleConfigChange('step', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0.01"
                step="0.01"
              />
            </div>
          </>
        );

      case 'textarea':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Default Value
              </label>
              <textarea
                value={typeof config.defaultValue === 'string' || typeof config.defaultValue === 'number' ? config.defaultValue : ''}
                onChange={(e) => handleConfigChange('defaultValue', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Placeholder
              </label>
              <input
                type="text"
                value={config.placeholder || ''}
                onChange={(e) => handleConfigChange('placeholder', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rows
              </label>
              <input
                type="number"
                value={config.rows || 4}
                onChange={(e) => handleConfigChange('rows', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="2"
                max="10"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Columns
              </label>
              <input
                type="number"
                value={config.cols || 50}
                onChange={(e) => handleConfigChange('cols', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="10"
                max="100"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Length
              </label>
              <input
                type="number"
                value={config.maxLength || 1000}
                onChange={(e) => handleConfigChange('maxLength', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="1"
              />
            </div>
            <div className="mb-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.required || false}
                  onChange={(e) => handleConfigChange('required', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Required</span>
              </label>
            </div>
          </>
        );

      case 'select':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Default Value
              </label>
              <input
                type="text"
                value={typeof config.defaultValue === 'string' || typeof config.defaultValue === 'number' ? config.defaultValue : ''}
                onChange={(e) => handleConfigChange('defaultValue', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter option value"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Options (format: Label|Value, one per line)
              </label>
              <textarea
                value={(config.options || []).map((opt: any) => `${opt.label}|${opt.value}`).join('\n')}
                onChange={(e) => {
                  const options = e.target.value.split('\n').filter(Boolean).map(line => {
                    const [label, value] = line.split('|');
                    return { label: label || value, value: value || label };
                  });
                  handleConfigChange('options', options);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={4}
                placeholder="Option 1|value1&#10;Option 2|value2"
              />
            </div>
            <div className="mb-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.multiple || false}
                  onChange={(e) => handleConfigChange('multiple', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Multiple Selection</span>
              </label>
            </div>
            <div className="mb-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.required || false}
                  onChange={(e) => handleConfigChange('required', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Required</span>
              </label>
            </div>
          </>
        );

      case 'radio':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Default Value
              </label>
              <input
                type="text"
                value={typeof config.defaultValue === 'string' || typeof config.defaultValue === 'number' ? config.defaultValue : ''}
                onChange={(e) => handleConfigChange('defaultValue', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter option value"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Options (format: Label|Value, one per line)
              </label>
              <textarea
                value={(config.options || []).map((opt: any) => `${opt.label}|${opt.value}`).join('\n')}
                onChange={(e) => {
                  const options = e.target.value.split('\n').filter(Boolean).map(line => {
                    const [label, value] = line.split('|');
                    return { label: label || value, value: value || label };
                  });
                  handleConfigChange('options', options);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={4}
                placeholder="Option 1|value1&#10;Option 2|value2"
              />
            </div>
            <div className="mb-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.required || false}
                  onChange={(e) => handleConfigChange('required', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Required</span>
              </label>
            </div>
          </>
        );

      case 'checkbox':
        return (
          <>
            <div className="mb-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.defaultChecked || false}
                  onChange={(e) => handleConfigChange('defaultChecked', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Default Checked</span>
              </label>
            </div>
            <div className="mb-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.required || false}
                  onChange={(e) => handleConfigChange('required', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Required</span>
              </label>
            </div>
          </>
        );

      case 'switch':
        return (
          <>
            <div className="mb-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.defaultChecked || false}
                  onChange={(e) => handleConfigChange('defaultChecked', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Default Checked</span>
              </label>
            </div>
            <div className="mb-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.disabled || false}
                  onChange={(e) => handleConfigChange('disabled', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Disabled</span>
              </label>
            </div>
          </>
        );

      case 'date':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Default Value
              </label>
              <input
                type="date"
                value={typeof config.defaultValue === 'string' || typeof config.defaultValue === 'number' ? config.defaultValue : ''}
                onChange={(e) => handleConfigChange('defaultValue', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Minimum Date
              </label>
              <input
                type="date"
                value={config.min || ''}
                onChange={(e) => handleConfigChange('min', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Maximum Date
              </label>
              <input
                type="date"
                value={config.max || ''}
                onChange={(e) => handleConfigChange('max', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </>
        );

      case 'time':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Default Value
              </label>
              <input
                type="time"
                value={typeof config.defaultValue === 'string' || typeof config.defaultValue === 'number' ? config.defaultValue : ''}
                onChange={(e) => handleConfigChange('defaultValue', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Minimum Time
              </label>
              <input
                type="time"
                value={config.min || ''}
                onChange={(e) => handleConfigChange('min', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Maximum Time
              </label>
              <input
                type="time"
                value={config.max || ''}
                onChange={(e) => handleConfigChange('max', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </>
        );

      case 'file':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Accept File Types
              </label>
              <input
                type="text"
                value={config.accept || '*'}
                onChange={(e) => handleConfigChange('accept', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., image/*, .pdf, .doc"
              />
            </div>
            <div className="mb-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.multiple || false}
                  onChange={(e) => handleConfigChange('multiple', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Multiple Files</span>
              </label>
            </div>
            <div className="mb-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.required || false}
                  onChange={(e) => handleConfigChange('required', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Required</span>
              </label>
            </div>
          </>
        );

      case 'hidden':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Field Name
              </label>
              <input
                type="text"
                value={config.name || ''}
                onChange={(e) => handleConfigChange('name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Value
              </label>
              <input
                type="text"
                value={config.value || ''}
                onChange={(e) => handleConfigChange('value', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </>
        );

      case 'button':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Button Label
              </label>
              <input
                type="text"
                value={config.label || ''}
                onChange={(e) => handleConfigChange('label', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Button Type
              </label>
              <select
                value={config.type || 'button'}
                onChange={(e) => handleConfigChange('type', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="button">Button</option>
                <option value="submit">Submit</option>
                <option value="reset">Reset</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Variant
              </label>
              <select
                value={config.variant || 'primary'}
                onChange={(e) => handleConfigChange('variant', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="primary">Primary</option>
                <option value="secondary">Secondary</option>
                <option value="danger">Danger</option>
              </select>
            </div>
          </>
        );

      case 'submit':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Button Label
              </label>
              <input
                type="text"
                value={config.label || ''}
                onChange={(e) => handleConfigChange('label', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.disabled || false}
                  onChange={(e) => handleConfigChange('disabled', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Disabled</span>
              </label>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-80 h-[calc(100vh-4rem)] bg-white border-r border-gray-200 p-6 overflow-y-auto">

      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Properties</h3>
        <button
          onClick={handleDelete}
          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
          title="Delete Node"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Label
          </label>
          <input
            type="text"
            value={typeof data.label === 'string' || typeof data.label === 'number' ? data.label : ''}
            onChange={(e) => handleLabelChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {renderConfigFields()}

        <div className="pt-4 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Node Info</h4>
          <div className="text-sm text-gray-600 space-y-1">
            <p>ID: {id}</p>
            <p>Type: {String(data.nodeType ?? '')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyPanel;