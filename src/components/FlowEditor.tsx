import React, { useState, useEffect } from 'react';
import isEqual from 'lodash.isequal';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  Connection,
  Node, 
  ReactFlowProvider,
  useReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { ArrowLeft } from 'lucide-react';
import NodePalette from './NodePalette';
import PropertyPanel from './PropertyPanel';
import { FormNode } from './nodes/FormNode';
import { useFlowStore } from '../store/flowStore';

interface FlowEditorProps {
  questionId: string | null;
  onBack: () => void;
}

const nodeTypes = {
  formNode: FormNode,
};

function getDefaultConfig(nodeType: string) {
  const configs: Record<string, any> = {
    input: {
      label: 'Text Input',
      placeholder: 'Enter text...',
      required: false,
      defaultValue: '',
      minLength: 0,
      maxLength: 255,
      pattern: '',
      readOnly: false,
    },
    password: {
      label: 'Password',
      placeholder: 'Enter password...',
      required: false,
      defaultValue: '',
      minLength: 0,
      maxLength: 255,
      pattern: '',
      readOnly: false,
      showToggle: true,
    },
    email: {
      label: 'Email Address',
      placeholder: 'Enter email...',
      required: false,
      defaultValue: '',
      minLength: 0,
      maxLength: 255,
      pattern: '',
      readOnly: false,
    },
    number: {
      label: 'Number',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 0,
    },
    textarea: {
      label: 'Text Area',
      placeholder: 'Enter your message...',
      rows: 4,
      cols: 50,
      required: false,
      maxLength: 1000,
      defaultValue: '',
    },
    select: {
      label: 'Dropdown',
      options: [
        { label: 'Option 1', value: 'option1' },
        { label: 'Option 2', value: 'option2' },
        { label: 'Option 3', value: 'option3' },
      ],
      defaultValue: '',
      required: false,
      multiple: false,
    },
    radio: {
      label: 'Radio Group',
      options: [
        { label: 'Option 1', value: 'option1' },
        { label: 'Option 2', value: 'option2' },
      ],
      defaultValue: '',
      required: false,
    },
    checkbox: {
      label: 'Check this option',
      defaultChecked: false,
      required: false,
    },
    switch: {
      label: 'Toggle Switch',
      defaultChecked: false,
      disabled: false,
    },
    date: {
      label: 'Date',
      min: '',
      max: '',
      defaultValue: '',
    },
    time: {
      label: 'Time',
      min: '',
      max: '',
      defaultValue: '',
    },
    file: {
      label: 'File Upload',
      accept: '*',
      multiple: false,
      required: false,
    },
    hidden: {
      name: 'hiddenField',
      value: '',
    },
    button: {
      label: 'Button',
      type: 'button',
      variant: 'primary',
    },
    submit: {
      label: 'Submit',
      disabled: false,
    },
  };
  return configs[nodeType] || { label: nodeType };
}

const FlowEditorContent: React.FC<FlowEditorProps> = ({ questionId }) => {
  const {
    nodes,
    edges,
    selectedNode,
    setNodes,
    setEdges,
    setSelectedNode,
    addNode,
    updateNode,
    deleteNode,
    addEdge: addStoreEdge,
  } = useFlowStore();

  const { screenToFlowPosition } = useReactFlow();

  useEffect(() => {
    if (!questionId) return;
    fetch(`http://localhost:5000/flows/${questionId}`)
      .then((res) => res.json())
      .then((data) => {
        setNodes(data.nodes || []);
        setEdges(data.edges || []);
      })
      .catch(console.error);
  }, [questionId, setNodes, setEdges]);

  const onNodesChange = React.useCallback(
    (changes: any) => {
      setNodes(
        nodes.map((node) => {
          const change = changes.find((c: any) => c.id === node.id);
          if (change) {
            switch (change.type) {
              case 'position':
                return { ...node, position: change.position || node.position };
              case 'select':
                return { ...node, selected: change.selected };
              default:
                return node;
            }
          }
          return node;
        })
      );
    },
    [nodes, setNodes]
  );

  const onEdgesChange = React.useCallback(
    (changes: any) => {
      setEdges(
        edges.filter((edge) => {
          const change = changes.find((c: any) => c.id === edge.id);
          return !change || change.type !== 'remove';
        })
      );
    },
    [edges, setEdges]
  );

  const onConnect = React.useCallback(
    (params: Connection) => {
      const edge = addEdge(params, edges);
      if (edge.length > edges.length) {
        addStoreEdge(edge[edge.length - 1]);
      }
    },
    [edges, addStoreEdge]
  );

  const onNodeClick = React.useCallback(
    (_: React.MouseEvent, node: Node) => {
      if (selectedNode && selectedNode.id === node.id) {
        setSelectedNode(null);
      } else {
        setSelectedNode(node);
      }
    },
    [selectedNode, setSelectedNode]
  );

  const onPaneClick = React.useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  const onDrop = React.useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const nodeType = event.dataTransfer.getData('application/reactflow');
      if (!nodeType) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const id = `${nodeType}-${Date.now()}`;
      const newNode: Node = {
        id,
        type: 'formNode',
        position,
        data: {
          label: nodeType.charAt(0).toUpperCase() + nodeType.slice(1),
          nodeType,
          config: getDefaultConfig(nodeType),
        },
      };

      addNode(newNode);
    },
    [screenToFlowPosition, addNode]
  );

  const onDragOver = React.useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onAddNode = React.useCallback(
    (nodeType: string) => {
      const id = `${nodeType}-${Date.now()}`;
      const position = {
        x: Math.random() * 400 + 100,
        y: Math.random() * 400 + 100,
      };
      const newNode: Node = {
        id,
        type: 'formNode',
        position,
        data: {
          label: nodeType.charAt(0).toUpperCase() + nodeType.slice(1),
          nodeType,
          config: getDefaultConfig(nodeType),
        },
      };
      addNode(newNode);
    },
    [addNode]
  );

  const onDeleteNode = React.useCallback(
    (nodeId: string) => {
      deleteNode(nodeId);
      setSelectedNode(null);
    },
    [deleteNode, setSelectedNode]
  );

  const onUpdateNode = React.useCallback(
    (nodeId: string, updates: any) => {
      updateNode(nodeId, updates);
    },
    [updateNode]
  );

  return (
    <div className="flex-1 flex overflow-hidden">
      <div className="overflow-y-auto max-h-full">
        <NodePalette onAddNode={onAddNode} />
      </div>

      <div className="flex-1 relative overflow-auto">
        <div className="w-full h-[650px]">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            className="bg-gray-50"
            fitView
          >
            <Background />
            <Controls />
            <MiniMap />
          </ReactFlow>
        </div>
      </div>

      {selectedNode && (
        <div className="overflow-y-auto max-h-full w-[300px] border-l border-gray-200 bg-white">
          <PropertyPanel
            selectedNode={selectedNode}
            onUpdateNode={onUpdateNode}
            onDeleteNode={onDeleteNode}
          />
        </div>
      )}
    </div>
  );
};

const FlowEditor: React.FC<FlowEditorProps> = ({ questionId, onBack }) => {
  const { nodes, edges, setNodes, setEdges } = useFlowStore();

  // --- Unsaved Changes Tracking ---
  const [lastSaved, setLastSaved] = useState<{nodes: any[]; edges: any[]} | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Load flow data and set lastSaved when questionId changes
  useEffect(() => {
    if (!questionId) return;
    fetch(`http://localhost:5000/flows/${questionId}`)
      .then((res) => res.json())
      .then((data) => {
        setNodes(data.nodes || []);
        setEdges(data.edges || []);
        setLastSaved({
          nodes: data.nodes || [],
          edges: data.edges || [],
        });
        setHasUnsavedChanges(false); // loaded is always saved
      })
      .catch(console.error);
  }, [questionId, setNodes, setEdges]);

  // Compare current with lastSaved every time nodes/edges change
  useEffect(() => {
    if (!lastSaved) return;
    if (!isEqual(nodes, lastSaved.nodes) || !isEqual(edges, lastSaved.edges)) {
      setHasUnsavedChanges(true);
    } else {
      setHasUnsavedChanges(false);
    }
  }, [nodes, edges, lastSaved]);

  // Download flow as JSON
  const handleDownload = () => {
    const dataStr = JSON.stringify({ nodes, edges }, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `question-${questionId}-flow.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Save flow (and update lastSaved)
  const handleSave = () => {
    if (!questionId) return;
    fetch(`http://localhost:5000/flows/${questionId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nodes, edges }),
    })
      .then((res) => res.json())
      .then(() => {
        alert('Flow saved successfully!');
        setLastSaved({ nodes, edges }); // update lastSaved
        setHasUnsavedChanges(false);
      })
      .catch(console.error);
  };

  // Handle back with unsaved changes prompt
  const handleBack = () => {
    if (hasUnsavedChanges) {
      const confirmLeave = window.confirm(
        "You have unsaved changes. Are you sure you want to go back without saving?"
      );
      if (!confirmLeave) return;
    }
    onBack();
  };

  // --- Render ---
  return (
    <div className="h-screen flex flex-col bg-neutral-50">
      <div className="bg-white border-b border-gray-200 px-6 py-2 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={handleBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Form Editor</h1>
            <p className="text-sm text-gray-600">Question ID: {questionId}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleDownload}
            className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200"
          >
            Download JSON
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Save Form
          </button>
        </div>
      </div>

      <ReactFlowProvider>
        <div className="flex-1 overflow-hidden m-0 p-0">
          <FlowEditorContent questionId={questionId} onBack={onBack} />
        </div>
      </ReactFlowProvider>
    </div>
  );
};

export default FlowEditor;
