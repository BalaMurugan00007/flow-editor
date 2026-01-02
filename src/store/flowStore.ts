import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Node, Edge } from '@xyflow/react';

interface FlowState {
  nodes: Node[];
  edges: Edge[];
  selectedNode: Node | null;
  setNodes: (nodes: Node[]) => void;
  setEdges: (edges: Edge[]) => void;
  setSelectedNode: (node: Node | null) => void;
  addNode: (node: Node) => void;
  updateNode: (nodeId: string, updates: any) => void;
  deleteNode: (nodeId: string) => void;
  addEdge: (edge: Edge) => void;
  resetFlow: () => void;
}

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'formNode',
    position: { x: 250, y: 100 },
    data: { 
      label: 'Start Form',
      nodeType: 'start',
      config: { title: 'Start Form', description: 'Beginning of the form' }
    },
  },
];

export const useFlowStore = create<FlowState>()(
  persist(
    (set, _get) => ({
      nodes: initialNodes,
      edges: [],
      selectedNode: null,
      
      setNodes: (nodes) => set({ nodes }),
      setEdges: (edges) => set({ edges }),
      setSelectedNode: (selectedNode) => set({ selectedNode }),
      
      addNode: (node) => set((state) => ({ 
        nodes: [...state.nodes, node] 
      })),
      
      updateNode: (nodeId, updates) => set((state) => ({
        nodes: state.nodes.map((node) =>
          node.id === nodeId
            ? { ...node, data: { ...node.data, ...updates } }
            : node
        ),
        selectedNode: state.selectedNode?.id === nodeId 
          ? { ...state.selectedNode, data: { ...state.selectedNode.data, ...updates } }
          : state.selectedNode
      })),
      
      deleteNode: (nodeId) => set((state) => ({
        nodes: state.nodes.filter((node) => node.id !== nodeId),
        edges: state.edges.filter((edge) => edge.source !== nodeId && edge.target !== nodeId),
        selectedNode: state.selectedNode?.id === nodeId ? null : state.selectedNode
      })),
      
      addEdge: (edge) => set((state) => ({ 
        edges: [...state.edges, edge] 
      })),
      
      resetFlow: () => set({ 
        nodes: initialNodes, 
        edges: [], 
        selectedNode: null 
      }),
    }),
    {
      name: 'flow-builder-storage',
      partialize: (state) => ({ 
        nodes: state.nodes, 
        edges: state.edges 
      }),
    }
  )
);